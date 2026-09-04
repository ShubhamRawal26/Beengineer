/**
 * BEngineer — Main Application Coordinator & Router
 * Connects all 17 screens into a seamless single-page application with deep linking and reactive updates.
 */

class BEngineerApp {
  constructor() {
    this.currentRoute = '';
    this.queryParams = {};
    this.init();
  }

  init() {
    // Sync state theme
    window.appState.applyTheme();

    // Setup hash router
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('DOMContentLoaded', () => {
      this.bindGlobalEvents();
      this.handleRoute();
    });

    // Subscribe to state changes to update header and badges
    window.appState.subscribe(state => this.updateGlobalUI(state));
  }

  bindGlobalEvents() {
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    const openBtn = document.getElementById('mobile-menu-open-btn');
    const closeBtn = document.getElementById('sidebar-close-btn');

    const openSidebar = () => {
      if (sidebar) sidebar.classList.remove('-translate-x-full');
      if (backdrop) backdrop.classList.remove('hidden');
    };

    const closeSidebar = () => {
      if (sidebar) sidebar.classList.add('-translate-x-full');
      if (backdrop) backdrop.classList.add('hidden');
    };

    if (openBtn) openBtn.addEventListener('click', openSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    if (backdrop) backdrop.addEventListener('click', closeSidebar);

    // Auto-close sidebar on mobile when navigating
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          closeSidebar();
        }
      });
    });

    // Global search inputs
    const searchInputs = document.querySelectorAll('.global-search-input');
    searchInputs.forEach(input => {
      input.addEventListener('input', (e) => this.handleGlobalSearch(e.target.value));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const q = e.target.value.trim();
          if (q) {
            window.location.hash = `#doubt-solver?q=${encodeURIComponent(q)}`;
            const dd = document.getElementById('global-search-dropdown');
            if (dd) dd.classList.add('hidden');
          }
        }
      });
    });

    // Close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
      const searchBox = document.getElementById('global-search-dropdown');
      if (searchBox && !e.target.closest('#global-search-container') && !e.target.closest('#global-search-dropdown')) {
        searchBox.classList.add('hidden');
      }
    });
  }

  parseHash() {
    const hash = window.location.hash.slice(1) || '';
    const [route, queryString] = hash.split('?');
    const queryParams = {};
    if (queryString) {
      const pairs = queryString.split('&');
      for (const pair of pairs) {
        const [k, v] = pair.split('=');
        queryParams[decodeURIComponent(k)] = decodeURIComponent(v || '');
      }
    }
    return { route: route || 'home', queryParams };
  }

  handleRoute() {
    const { route, queryParams } = this.parseHash();
    this.currentRoute = route;
    this.queryParams = queryParams;

    const state = window.appState.getState();

    // If new user and no explicit hash visited, go to splash / onboarding
    if (!state.onboarded && route !== 'splash' && route !== 'onboarding') {
      window.location.hash = '#splash';
      return;
    }

    // Handle Splash Screen View
    if (route === 'splash') {
      this.showStandaloneView('splash-screen-view');
      this.initSplashScreen();
      return;
    }

    // Handle Onboarding Wizard View
    if (route === 'onboarding') {
      this.showStandaloneView('onboarding-wizard-view');
      this.initOnboardingWizard();
      return;
    }

    // Main App Shell Views
    this.showAppShellView(route);
    this.updateNavHighlight(route);
    this.updateGlobalUI(state);

    // Route-specific rendering
    switch (route) {
      case 'home':
        this.renderHomeDashboard();
        break;
      case 'syllabus':
        this.renderSyllabusCatalog();
        break;
      case 'units':
        this.renderSubjectUnits(queryParams.subject || 'cs101');
        break;
      case 'chapters':
        this.renderUnitChapters(queryParams.subject || 'cs101', parseInt(queryParams.unit || '1', 10));
        break;
      case 'notes':
        this.renderTopicNotes(
          queryParams.subject || 'cs101',
          parseInt(queryParams.unit || '1', 10),
          parseInt(queryParams.chapter || '3', 10)
        );
        break;
      case 'doubt-solver':
        this.renderDoubtSolver(queryParams.q);
        break;
      case 'profile':
        this.renderStudentProfile();
        break;
      case 'settings':
        this.renderSettings();
        break;
      default:
        this.renderHomeDashboard();
        break;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  showStandaloneView(viewId) {
    document.getElementById('app-shell').classList.add('hidden');
    document.querySelectorAll('.standalone-view').forEach(v => v.classList.add('hidden'));
    const target = document.getElementById(viewId);
    if (target) {
      target.classList.remove('hidden');
    }
  }

  showAppShellView(viewId) {
    document.querySelectorAll('.standalone-view').forEach(v => v.classList.add('hidden'));
    document.getElementById('app-shell').classList.remove('hidden');
    
    document.querySelectorAll('.app-view').forEach(v => {
      v.classList.remove('active-view');
      v.style.display = 'none';
    });

    const targetView = document.getElementById(`view-${viewId}`) || document.getElementById('view-home');
    if (targetView) {
      targetView.style.display = 'block';
      setTimeout(() => targetView.classList.add('active-view'), 10);
    }
  }

  updateNavHighlight(route) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const path = link.getAttribute('data-path');
      if (path === route || (route === 'units' && path === 'syllabus') || (route === 'chapters' && path === 'syllabus') || (route === 'notes' && path === 'syllabus')) {
        link.classList.add('nav-item-active');
        link.classList.remove('text-on-surface-variant');
      } else {
        link.classList.remove('nav-item-active');
        link.classList.add('text-on-surface-variant');
      }
    });
  }

  updateGlobalUI(state) {
    const user = state.user || {};
    const name = user.name || 'Engineer';
    const branch = user.branch || 'CSE';
    const year = user.year || 1;
    const sem = user.semester || 1;

    // Update avatar initials
    const initials = (user.name ? user.name.split(' ').map(n => n[0]).join('') : 'BE').toUpperCase().slice(0, 2);
    document.querySelectorAll('.user-avatar-initials').forEach(el => el.textContent = initials);

    // Update Track badges
    document.querySelectorAll('.user-track-text').forEach(el => {
      el.textContent = `${branch} • Year ${year} • Sem ${sem}`;
    });

    // Update Sidebar footer
    const sidebarFooter = document.getElementById('sidebar-academic-tag');
    if (sidebarFooter) {
      sidebarFooter.textContent = `${branch} • Sem ${this.romanize(sem)}`;
    }
  }

  romanize(num) {
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    return roman[num - 1] || num;
  }

  /* -------------------------------------------------------------
     1. Splash Screen
  ------------------------------------------------------------- */
  initSplashScreen() {
    const statusLabel = document.getElementById('splash-status-label');
    setTimeout(() => {
      if (statusLabel) {
        statusLabel.textContent = 'Welcome, Engineer';
      }
    }, 1600);

    setTimeout(() => {
      const state = window.appState.getState();
      if (!state.onboarded) {
        window.location.hash = '#onboarding';
      } else {
        window.location.hash = '#home';
      }
    }, 2400);
  }

  /* -------------------------------------------------------------
     2. Onboarding 4-Step Wizard
  ------------------------------------------------------------- */
  initOnboardingWizard() {
    let currentStep = 1;
    const wizardData = {
      name: '',
      branch: 'CSE',
      branchName: 'Computer Science & IT',
      year: 1,
      semester: 1
    };

    const updateWizardUI = () => {
      document.querySelectorAll('.onboarding-step-container').forEach(el => el.classList.add('hidden'));
      const activeContainer = document.getElementById(`onboarding-step-${currentStep}`);
      if (activeContainer) activeContainer.classList.remove('hidden');

      const indicatorText = document.getElementById('onboarding-step-indicator');
      const stepPct = document.getElementById('onboarding-step-pct');
      const progressBar = document.getElementById('onboarding-progress-bar');

      const pcts = ['25%', '50%', '75%', '100%'];
      if (indicatorText) indicatorText.textContent = `Step ${currentStep} of 4`;
      if (stepPct) stepPct.textContent = pcts[currentStep - 1];
      if (progressBar) progressBar.style.width = pcts[currentStep - 1];

      // Update semester choices based on selected Year
      if (currentStep === 4) {
        const sem1 = (wizardData.year - 1) * 2 + 1;
        const sem2 = (wizardData.year - 1) * 2 + 2;
        const semChoiceA = document.getElementById('sem-choice-a');
        const semChoiceB = document.getElementById('sem-choice-b');
        if (semChoiceA && semChoiceB) {
          semChoiceA.innerHTML = `
            <div class="flex items-center gap-3">
              <span class="material-symbols-outlined text-blue-600 text-2xl">school</span>
              <div>
                <div class="text-sm font-semibold text-slate-900">Semester ${sem1}</div>
                <div class="text-[11px] sm:text-xs text-slate-500">Odd Semester Curriculum & Labs</div>
              </div>
            </div>
            <input type="radio" name="onboarding-sem" value="${sem1}" checked class="w-4 h-4 text-blue-600">
          `;
          semChoiceB.innerHTML = `
            <div class="flex items-center gap-3">
              <span class="material-symbols-outlined text-indigo-600 text-2xl">menu_book</span>
              <div>
                <div class="text-sm font-semibold text-slate-900">Semester ${sem2}</div>
                <div class="text-[11px] sm:text-xs text-slate-500">Even Semester Curriculum & Projects</div>
              </div>
            </div>
            <input type="radio" name="onboarding-sem" value="${sem2}" class="w-4 h-4 text-blue-600">
          `;
        }
      }
    };

    // Name input validation
    const nameInput = document.getElementById('onboarding-name-input');
    const nameCheck = document.getElementById('onboarding-name-check');
    const nameError = document.getElementById('onboarding-name-error');

    if (nameInput) {
      nameInput.value = window.appState.getState().user.name || '';
      nameInput.addEventListener('input', () => {
        if (nameInput.value.trim().length > 0) {
          if (nameCheck) nameCheck.classList.remove('hidden');
          if (nameError) nameError.classList.add('hidden');
        } else {
          if (nameCheck) nameCheck.classList.add('hidden');
        }
      });
    }

    // Step 1 Continue
    const step1Form = document.getElementById('onboarding-step-1-form');
    if (step1Form) {
      step1Form.onsubmit = (e) => {
        e.preventDefault();
        const val = nameInput ? nameInput.value.trim() : '';
        if (!val) {
          if (nameError) nameError.classList.remove('hidden');
          if (nameInput) nameInput.focus();
          return;
        }
        wizardData.name = val;
        currentStep = 2;
        updateWizardUI();
      };
    }

    // Step 2 Branch Continue
    const step2Btn = document.getElementById('onboarding-step-2-btn');
    if (step2Btn) {
      step2Btn.onclick = () => {
        const selectedBranch = document.querySelector('input[name="onboarding-branch"]:checked');
        if (selectedBranch) {
          wizardData.branch = selectedBranch.value;
          wizardData.branchName = selectedBranch.getAttribute('data-name') || 'Engineering';
        }
        currentStep = 3;
        updateWizardUI();
      };
    }

    // Step 3 Year Continue
    const step3Btn = document.getElementById('onboarding-step-3-btn');
    if (step3Btn) {
      step3Btn.onclick = () => {
        const selectedYear = document.querySelector('input[name="onboarding-year"]:checked');
        if (selectedYear) {
          wizardData.year = parseInt(selectedYear.value, 10);
        }
        currentStep = 4;
        updateWizardUI();
      };
    }

    // Step 4 Finish
    const step4Btn = document.getElementById('onboarding-step-4-btn');
    if (step4Btn) {
      step4Btn.onclick = () => {
        const selectedSem = document.querySelector('input[name="onboarding-sem"]:checked');
        if (selectedSem) {
          wizardData.semester = parseInt(selectedSem.value, 10);
        }
        window.appState.updateUser(wizardData);
        window.appState.setOnboarded(true);
        window.location.hash = '#home';
      };
    }

    // Back buttons
    document.querySelectorAll('.onboarding-back-btn').forEach(btn => {
      btn.onclick = () => {
        if (currentStep > 1) {
          currentStep--;
          updateWizardUI();
        }
      };
    });

    updateWizardUI();
  }

  /* -------------------------------------------------------------
     3. Home Dashboard (Screens 09 & 10)
  ------------------------------------------------------------- */
  renderHomeDashboard() {
    const state = window.appState.getState();
    const user = state.user;
    const isNewUser = state.isNewUserState;

    const greetingEl = document.getElementById('home-greeting');
    const heroTitle = document.getElementById('home-hero-title');
    const heroDesc = document.getElementById('home-hero-desc');
    const heroBadge = document.getElementById('home-hero-badge');
    const heroBtn = document.getElementById('home-hero-btn');
    const heroProgressText = document.getElementById('home-hero-progress-text');
    const heroProgressBar = document.getElementById('home-hero-progress-bar');
    const homeSubjectsGrid = document.getElementById('home-subjects-grid');
    const stateToggleBtn = document.getElementById('home-state-toggle-btn');

    if (greetingEl) {
      greetingEl.textContent = isNewUser ? `Welcome to BEngineer, ${user.name}!` : `Hey, ${user.name}.`;
    }

    if (stateToggleBtn) {
      stateToggleBtn.textContent = isNewUser ? 'Switch to Active Learning State' : 'Preview New User Onboarding State';
      stateToggleBtn.onclick = () => {
        window.appState.setNewUserState(!isNewUser);
        this.renderHomeDashboard();
      };
    }

    if (isNewUser) {
      if (heroBadge) heroBadge.textContent = 'QUICK START GUIDE • Orientation';
      if (heroTitle) heroTitle.textContent = 'Start Your First Subject: Data Structures';
      if (heroDesc) heroDesc.textContent = 'Begin with Module 01: Introduction to Arrays & Memory Allocation. 15 mins to master your first engineering concept.';
      if (heroBtn) {
        heroBtn.innerHTML = '<span>Start Learning</span><span class="material-symbols-outlined text-[18px]">arrow_forward</span>';
        heroBtn.href = '#notes?subject=cs101&unit=1&chapter=3';
      }
      if (heroProgressText) heroProgressText.textContent = '0 of 4 Subjects Started';
      if (heroProgressBar) heroProgressBar.style.width = '0%';
    } else {
      if (heroBadge) heroBadge.textContent = 'CONTINUE LEARNING • Module 01';
      if (heroTitle) heroTitle.textContent = 'Data Structures — Arrays';
      if (heroDesc) heroDesc.textContent = 'Pick up where you left off: Memory contiguous allocations, index mechanics, and pointer arithmetic in C.';
      if (heroBtn) {
        heroBtn.innerHTML = '<span>Continue</span><span class="material-symbols-outlined text-[18px]">arrow_forward</span>';
        heroBtn.href = '#notes?subject=cs101&unit=1&chapter=3';
      }
      if (heroProgressText) heroProgressText.textContent = 'Subtopic 4 of 6: Dynamic Resizing (66%)';
      if (heroProgressBar) heroProgressBar.style.width = '66%';
    }

    // Render subjects grid
    if (homeSubjectsGrid) {
      const subjects = window.SYLLABUS_DATA.subjects;
      homeSubjectsGrid.innerHTML = subjects.map(sub => {
        const isCs = sub.color === 'primary';
        const colorClass = isCs ? 'text-primary bg-blue-50 border-blue-100' : 'text-secondary bg-purple-50 border-purple-100';
        const hoverClass = isCs ? 'group-hover:bg-primary-container group-hover:text-white' : 'group-hover:bg-secondary-container group-hover:text-white';
        return `
          <a href="#units?subject=${sub.id}" class="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-surface-lowest shadow-sm hover:shadow-lg transition-all duration-200 border border-outline-variant/40 hover:border-primary-container/50 hover:-translate-y-1 min-h-[270px]">
            <div class="flex flex-col">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-2xl border ${colorClass} ${hoverClass} flex items-center justify-center transition-all shrink-0 shadow-xs">
                  <span class="material-symbols-outlined text-[24px]">${sub.icon}</span>
                </div>
                <span class="text-[11px] text-outline font-semibold px-2.5 py-1 rounded-full bg-surface-low border border-outline-variant/30">${isNewUser ? 'Not started' : 'In Progress'}</span>
              </div>
              <div class="mb-2">
                <span class="text-xs font-extrabold ${isCs ? 'text-primary' : 'text-secondary'} uppercase tracking-wider">${sub.code}</span>
                <h3 class="font-display text-base sm:text-lg font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors mt-1 leading-snug line-clamp-1">${sub.name}</h3>
              </div>
              <p class="text-xs text-outline line-clamp-2 leading-relaxed mb-6">${sub.description}</p>
            </div>
            <div class="pt-4 mt-auto border-t border-outline-variant/20 flex items-center justify-between text-outline group-hover:text-primary transition-colors text-xs font-semibold">
              <span class="text-tertiary flex items-center gap-1.5 font-medium">
                <span class="w-1.5 h-1.5 rounded-full ${isCs ? 'bg-primary' : 'bg-secondary'}"></span>
                <span>${sub.totalModules} Modules</span>
              </span>
              <span class="inline-flex items-center gap-1 text-primary group-hover:translate-x-1 transition-transform">
                <span>Explore</span>
                <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  /* -------------------------------------------------------------
     4. Syllabus Subject Catalog (Screen 11)
  ------------------------------------------------------------- */
  renderSyllabusCatalog() {
    const container = document.getElementById('syllabus-subjects-list');
    if (!container) return;

    const subjects = window.SYLLABUS_DATA.subjects;
    container.innerHTML = subjects.map(sub => `
      <div class="rounded-2xl bg-surface-lowest p-4 sm:p-6 shadow-sm border border-outline-variant/30 hover:border-primary-container/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group">
        <div class="flex items-start gap-3 sm:gap-4">
          <div class="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[24px] sm:text-[26px]">${sub.icon}</span>
          </div>
          <div>
            <div class="flex items-center gap-2 mb-1 flex-wrap">
              <span class="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-bold">${sub.code}</span>
              <span class="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">${sub.units.length} Units • ${sub.credits} Credits</span>
              <span class="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold">University Core</span>
            </div>
            <h2 class="font-display text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">${sub.name}</h2>
            <p class="text-xs sm:text-sm text-outline mt-0.5 max-w-2xl leading-relaxed">${sub.description}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0 self-start md:self-auto">
          <a href="#units?subject=${sub.id}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-container text-white hover:bg-primary transition-colors text-xs sm:text-sm font-semibold shadow-sm">
            <span>Explore Units</span>
            <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>
      </div>
    `).join('');
  }

  /* -------------------------------------------------------------
     5. Subject Units List (Screen 12)
  ------------------------------------------------------------- */
  renderSubjectUnits(subjectId) {
    const sub = window.SYLLABUS_DATA.subjects.find(s => s.id === subjectId) || window.SYLLABUS_DATA.subjects[0];
    const headerTitle = document.getElementById('units-subject-title');
    const headerCode = document.getElementById('units-subject-code');
    const headerDesc = document.getElementById('units-subject-desc');
    const listContainer = document.getElementById('units-list-container');

    if (headerTitle) headerTitle.textContent = sub.name;
    if (headerCode) headerCode.textContent = sub.code;
    if (headerDesc) headerDesc.textContent = sub.description;

    if (listContainer) {
      listContainer.innerHTML = sub.units.map(unit => `
        <div class="rounded-2xl bg-surface-lowest p-4 sm:p-6 shadow-sm border border-outline-variant/30 hover:border-primary-container/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group">
          <div class="flex items-start gap-3 sm:gap-4">
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary font-display text-base sm:text-lg font-bold shrink-0">
              ${unit.unitNum}
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <span class="text-[11px] uppercase font-bold tracking-wider text-primary">Unit ${unit.unitNum}</span>
                <span class="text-outline-variant text-[11px]">•</span>
                <span class="text-xs text-outline">${unit.chaptersCount} Chapters • ${unit.marksWeightage}</span>
              </div>
              <h2 class="font-display text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">${unit.name}</h2>
              <p class="text-xs sm:text-sm text-outline mt-0.5 leading-relaxed">${unit.description}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0 self-start md:self-auto flex-wrap">
            <a href="#chapters?subject=${sub.id}&unit=${unit.id}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-low text-on-surface hover:bg-surface-container transition-colors text-xs font-semibold">
              <span class="material-symbols-outlined text-[16px]">list</span>
              <span>View Chapters</span>
            </a>
            <a href="#notes?subject=${sub.id}&unit=${unit.id}&chapter=${unit.chapters[0] ? unit.chapters[0].id : 1}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-container text-white hover:bg-primary transition-colors text-xs font-semibold shadow-sm">
              <span>Study Now</span>
              <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
        </div>
      `).join('');
    }
  }

  /* -------------------------------------------------------------
     6. Unit Chapters List (Screen 13)
  ------------------------------------------------------------- */
  renderUnitChapters(subjectId, unitId) {
    const sub = window.SYLLABUS_DATA.subjects.find(s => s.id === subjectId) || window.SYLLABUS_DATA.subjects[0];
    const unit = sub.units.find(u => u.id === unitId) || sub.units[0];

    const breadcrumbSub = document.getElementById('chapters-breadcrumb-subject');
    const breadcrumbUnit = document.getElementById('chapters-breadcrumb-unit');
    const headerTitle = document.getElementById('chapters-unit-title');
    const headerDesc = document.getElementById('chapters-unit-desc');
    const chaptersContainer = document.getElementById('chapters-list-container');

    if (breadcrumbSub) breadcrumbSub.textContent = sub.name;
    if (breadcrumbUnit) breadcrumbUnit.textContent = `Unit ${unit.unitNum}`;
    if (headerTitle) headerTitle.textContent = `Unit ${unit.unitNum}: ${unit.name}`;
    if (headerDesc) headerDesc.textContent = unit.description;

    if (chaptersContainer) {
      chaptersContainer.innerHTML = unit.chapters.map(ch => `
        <div class="rounded-2xl bg-surface-lowest p-4 sm:p-6 shadow-sm border border-outline-variant/30 hover:border-primary-container/40 transition-all flex flex-col gap-3 group">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-bold">${ch.code}</span>
              <span class="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">${ch.duration}</span>
              <span class="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold">${ch.weightage}</span>
            </div>
            <a href="#notes?subject=${sub.id}&unit=${unit.id}&chapter=${ch.id}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary-container text-white hover:bg-primary transition-colors text-xs font-semibold self-start sm:self-auto">
              <span>Study Chapter</span>
              <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
          <h3 class="font-display text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">${ch.title}</h3>
          <p class="text-xs sm:text-sm text-on-surface-variant leading-relaxed">${ch.summary}</p>
          <div class="pt-1 flex flex-wrap gap-1.5 sm:gap-2">
            ${ch.topics.map(t => `<span class="px-2.5 py-0.5 rounded-full bg-surface-low text-outline text-[11px] font-medium">• ${t}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }
  }

  /* -------------------------------------------------------------
     7. Topic-wise Notes & Formula Reader (Screen 14)
  ------------------------------------------------------------- */
  renderTopicNotes(subjectId, unitId, chapterId) {
    const sub = window.SYLLABUS_DATA.subjects.find(s => s.id === subjectId) || window.SYLLABUS_DATA.subjects[0];
    const unit = sub.units.find(u => u.id === unitId) || sub.units[0];
    const chapter = unit.chapters.find(c => c.id === chapterId) || unit.chapters[0];

    const content = chapter.content || {
      heroSubtitle: chapter.summary,
      formula: {
        title: 'Core Concept & Governing Formulation',
        code: 'Complexity: T(n) = O(log n)  |  Space: O(1)',
        variables: [
          { name: 'n', desc: 'Number of discrete input elements' }
        ]
      },
      codeExample: {
        language: 'C',
        code: '// Reference implementation\n#include <stdio.h>\n\nint main() {\n    printf("Engineering derivation validated\\n");\n    return 0;\n}'
      },
      examQuestions: [
        {
          q: 'Q1. Explain the primary engineering rationale for this topic.',
          ans: 'This algorithm guarantees deterministic execution time and satisfies strict memory boundary constraints for high-throughput computing.'
        }
      ]
    };

    // Breadcrumb updates
    const bcSubject = document.getElementById('notes-bc-subject');
    const bcUnit = document.getElementById('notes-bc-unit');
    const bcChapter = document.getElementById('notes-bc-chapter');
    const backBtn = document.getElementById('notes-back-to-chapters');

    if (bcSubject) bcSubject.textContent = sub.code;
    if (bcUnit) bcUnit.textContent = `Unit ${unit.unitNum}`;
    if (bcChapter) bcChapter.textContent = chapter.code;
    if (backBtn) backBtn.href = `#chapters?subject=${sub.id}&unit=${unit.id}`;

    // Header updates
    const titleEl = document.getElementById('notes-chapter-title');
    const subtitleEl = document.getElementById('notes-chapter-subtitle');
    const weightageEl = document.getElementById('notes-chapter-weightage');

    if (titleEl) titleEl.textContent = `${chapter.code}: ${chapter.title}`;
    if (subtitleEl) subtitleEl.textContent = content.heroSubtitle;
    if (weightageEl) weightageEl.textContent = `Weightage: ${chapter.weightage}`;

    // Doubt solver button prefill
    const askDoubtBtn = document.getElementById('notes-ask-doubt-btn');
    if (askDoubtBtn) {
      askDoubtBtn.href = `#doubt-solver?q=${encodeURIComponent('How do I calculate ' + chapter.title + '?')}`;
    }

    // Topics list
    const topicsListEl = document.getElementById('notes-topics-list');
    if (topicsListEl) {
      topicsListEl.innerHTML = chapter.topics.map((t, idx) => {
        const topicId = `${sub.id}_u${unit.id}_c${chapter.id}_t${idx}`;
        const isDone = window.appState.isTopicCompleted(topicId);
        return `
          <label class="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-surface-lowest border border-outline-variant/30 hover:bg-surface-low cursor-pointer transition-all">
            <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <input type="checkbox" ${isDone ? 'checked' : ''} class="w-4 h-4 text-primary rounded focus:ring-primary topic-checkbox shrink-0" data-topic-id="${topicId}">
              <span class="text-xs sm:text-sm font-medium ${isDone ? 'line-through text-outline' : 'text-on-surface'} truncate">${t}</span>
            </div>
            <span class="material-symbols-outlined text-[18px] text-outline shrink-0">verified</span>
          </label>
        `;
      }).join('');

      // Bind topic checkboxes
      topicsListEl.querySelectorAll('.topic-checkbox').forEach(cb => {
        cb.addEventListener('change', (e) => {
          const tid = e.target.getAttribute('data-topic-id');
          window.appState.toggleTopicComplete(tid);
          this.renderTopicNotes(subjectId, unitId, chapterId);
        });
      });
    }

    // Formula rendering
    const formulaContainer = document.getElementById('notes-formula-container');
    if (formulaContainer && content.formula) {
      formulaContainer.innerHTML = `
        <div class="bg-surface-lowest rounded-2xl p-5 sm:p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-sm sm:text-base font-bold text-on-surface flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-[18px]">functions</span>
              <span>${content.formula.title}</span>
            </h3>
            <button class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-low hover:bg-surface-container text-on-surface-variant text-xs font-semibold copy-btn" data-copy="${content.formula.code}">
              <span class="material-symbols-outlined text-[14px]">content_copy</span>
              <span>Copy</span>
            </button>
          </div>
          <div class="formula-block font-mono font-bold text-xs sm:text-sm">
            ${content.formula.code}
          </div>
          <div class="pt-1 flex flex-col gap-1 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            ${content.formula.variables.map(v => `<p><strong class="text-on-surface">${v.name}:</strong> ${v.desc}</p>`).join('')}
          </div>
        </div>
      `;
    }

    // Code example rendering
    const codeContainer = document.getElementById('notes-code-container');
    if (codeContainer && content.codeExample) {
      codeContainer.innerHTML = `
        <div class="bg-surface-lowest rounded-2xl p-5 sm:p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display text-xs sm:text-sm text-on-surface font-bold flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-[18px]">terminal</span>
              <span>${content.codeExample.language} Implementation Blueprint</span>
            </span>
            <button class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-low hover:bg-surface-container text-on-surface-variant text-xs font-semibold copy-btn" data-copy="${encodeURIComponent(content.codeExample.code)}">
              <span class="material-symbols-outlined text-[14px]">content_copy</span>
              <span>Copy Code</span>
            </button>
          </div>
          <pre class="bg-slate-900 text-slate-100 p-3.5 sm:p-4 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto"><code>${content.codeExample.code}</code></pre>
        </div>
      `;
    }

    // Exam Questions rendering
    const examContainer = document.getElementById('notes-exam-container');
    if (examContainer && content.examQuestions) {
      examContainer.innerHTML = content.examQuestions.map((eq, i) => `
        <div class="bg-surface-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
          <h4 class="font-display text-xs sm:text-sm text-on-surface font-bold">${eq.q}</h4>
          <div class="bg-surface-low p-3 rounded-xl text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            <strong class="text-primary font-semibold">Verified Solution:</strong> ${eq.ans}
          </div>
        </div>
      `).join('');
    }

    // Bind copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.onclick = () => {
        const raw = btn.getAttribute('data-copy');
        const text = raw.startsWith('%') ? decodeURIComponent(raw) : raw;
        navigator.clipboard.writeText(text).then(() => {
          const original = btn.innerHTML;
          btn.innerHTML = '<span class="material-symbols-outlined text-[14px] text-green-600">check</span><span>Copied!</span>';
          setTimeout(() => btn.innerHTML = original, 2000);
        });
      };
    });
  }

  /* -------------------------------------------------------------
     8. AI Doubt Solver Chatbot (Screen 15)
  ------------------------------------------------------------- */
  renderDoubtSolver(prefilledQuery) {
    const messagesContainer = document.getElementById('doubt-solver-messages');
    const inputField = document.getElementById('doubt-solver-input');
    const sendBtn = document.getElementById('doubt-solver-send-btn');
    const clearBtn = document.getElementById('doubt-solver-clear-btn');
    const suggestedChipsContainer = document.getElementById('doubt-solver-suggested-chips');

    // Render suggested query pills
    if (suggestedChipsContainer) {
      suggestedChipsContainer.innerHTML = window.DOUBT_SOLVER.suggestedQueries.map(sq => `
        <button class="px-3 py-1 rounded-full bg-surface-lowest hover:bg-surface-container border border-outline-variant/30 text-xs font-semibold text-primary transition-all whitespace-nowrap suggested-prompt-btn shrink-0">
          ⚡ ${sq}
        </button>
      `).join('');

      suggestedChipsContainer.querySelectorAll('.suggested-prompt-btn').forEach(b => {
        b.onclick = () => {
          const q = b.getAttribute('data-query');
          if (inputField) {
            inputField.value = q;
            this.sendDoubtSolverMessage(q);
          }
        };
      });
    }

    // Function to render chat messages from state
    const renderMessages = () => {
      if (!messagesContainer) return;
      const history = window.appState.getState().chatHistory || [];
      messagesContainer.innerHTML = history.map(msg => {
        if (msg.sender === 'user') {
          return `
            <div class="flex justify-end w-full">
              <div class="max-w-[85%] sm:max-w-xl bg-primary text-on-primary rounded-2xl rounded-tr-none px-4 py-2.5 sm:py-3 shadow-sm">
                <p class="text-xs sm:text-sm leading-relaxed">${msg.text}</p>
                <span class="text-[10px] opacity-75 float-right mt-1">${msg.timestamp || 'Now'}</span>
              </div>
            </div>
          `;
        } else {
          return `
            <div class="flex justify-start w-full">
              <div class="max-w-full sm:max-w-3xl w-full bg-surface-lowest rounded-2xl rounded-tl-none p-4 sm:p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 rounded-md bg-primary-container text-white flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-[16px]">verified</span>
                  </div>
                  <span class="font-display text-xs sm:text-sm text-on-surface font-bold">${msg.title || 'BEngineer Doubt Solver'}</span>
                  <span class="text-outline text-[11px] hidden sm:inline">• Verified Solution</span>
                </div>
                <div class="text-xs sm:text-sm text-on-surface-variant leading-relaxed flex flex-col gap-2">
                  <p>${msg.text}</p>
                  ${msg.formula ? `<div class="formula-block font-mono font-bold text-xs sm:text-sm my-0.5">${msg.formula}</div>` : ''}
                  ${msg.details ? `
                    <ul class="list-none flex flex-col gap-1 text-xs text-on-surface-variant my-0.5">
                      ${msg.details.map(d => `<li class="flex items-center gap-2"><span class="text-outline">•</span><span>${d}</span></li>`).join('')}
                    </ul>
                  ` : ''}
                  ${msg.example ? `
                    <div class="bg-surface-low p-3 sm:p-3.5 rounded-xl flex flex-col gap-1 my-0.5">
                      <span class="text-[11px] uppercase font-bold text-outline tracking-wider">${msg.example.title || 'Step-by-Step Analysis'}</span>
                      <div class="font-mono text-xs text-on-surface flex flex-col gap-1">
                        ${(msg.example.steps || []).map(s => `<p>• ${s}</p>`).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-xs">
                  <button class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-semibold transition-colors chat-copy-btn" data-content="${encodeURIComponent(msg.text + (msg.formula ? '\n' + msg.formula : ''))}">
                    <span class="material-symbols-outlined text-[14px]">content_copy</span><span>Copy</span>
                  </button>
                  <div class="flex items-center gap-1">
                    <button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary transition-colors" title="Helpful"><span class="material-symbols-outlined text-[16px]">thumb_up</span></button>
                    <button class="p-1 rounded hover:bg-surface-container text-outline hover:text-error transition-colors" title="Not helpful"><span class="material-symbols-outlined text-[16px]">thumb_down</span></button>
                  </div>
                </div>
              </div>
            </div>
          `;
        }
      }).join('');

      // Bind copy buttons in chat
      messagesContainer.querySelectorAll('.chat-copy-btn').forEach(btn => {
        btn.onclick = () => {
          const text = decodeURIComponent(btn.getAttribute('data-content'));
          navigator.clipboard.writeText(text).then(() => {
            const original = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined text-[14px] text-green-600">check</span>Copied!';
            setTimeout(() => btn.innerHTML = original, 2000);
          });
        };
      });

      // Scroll to bottom
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    renderMessages();

    // Bind Send Button
    if (sendBtn && inputField) {
      sendBtn.onclick = () => {
        const q = inputField.value.trim();
        if (q) {
          this.sendDoubtSolverMessage(q);
          inputField.value = '';
        }
      };

      inputField.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          const q = inputField.value.trim();
          if (q) {
            this.sendDoubtSolverMessage(q);
            inputField.value = '';
          }
        }
      };
    }

    // Bind Clear Button
    if (clearBtn) {
      clearBtn.onclick = () => {
        window.appState.clearChat();
        renderMessages();
      };
    }

    // Handle prefilled query from URL
    if (prefilledQuery) {
      inputField.value = prefilledQuery;
      this.sendDoubtSolverMessage(prefilledQuery);
    }
  }

  sendDoubtSolverMessage(queryText) {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    window.appState.addChatMessage({
      sender: 'user',
      text: queryText,
      timestamp: timeStr
    });

    // Simulate AI thinking and solve
    setTimeout(() => {
      const solution = window.DOUBT_SOLVER.solve(queryText);
      window.appState.addChatMessage({
        sender: 'ai',
        title: solution.title,
        text: solution.text,
        formula: solution.formula,
        details: solution.details,
        example: solution.example,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      this.renderDoubtSolver();
    }, 400);
  }

  /* -------------------------------------------------------------
     9. Student Profile (Screen 16)
  ------------------------------------------------------------- */
  renderStudentProfile() {
    const state = window.appState.getState();
    const user = state.user;

    const nameInput = document.getElementById('profile-name-input');
    const branchSelect = document.getElementById('profile-branch-select');
    const universityInput = document.getElementById('profile-university-input');
    const targetCgpaInput = document.getElementById('profile-target-cgpa');
    const saveBtn = document.getElementById('profile-save-btn');
    const completedCount = document.getElementById('profile-completed-count');

    if (nameInput) nameInput.value = user.fullName || user.name || '';
    if (universityInput) universityInput.value = user.university || 'Technical University';
    if (targetCgpaInput) targetCgpaInput.value = user.targetCgpa || 9.5;
    if (completedCount) completedCount.textContent = `${state.completedTopics.length} Topics Mastered`;

    if (branchSelect) {
      branchSelect.value = user.branch || 'CSE';
    }

    // Year buttons
    document.querySelectorAll('.profile-year-btn').forEach(btn => {
      const y = parseInt(btn.getAttribute('data-year'), 10);
      if (y === user.year) {
        btn.className = 'profile-year-btn h-10 rounded-xl bg-primary-container text-white font-bold text-xs sm:text-sm shadow-sm text-center';
      } else {
        btn.className = 'profile-year-btn h-10 rounded-xl bg-surface-low border border-outline-variant/30 text-on-surface font-semibold text-xs sm:text-sm hover:bg-surface-container transition-all text-center';
      }
      btn.onclick = () => {
        window.appState.updateUser({ year: y });
        this.renderStudentProfile();
      };
    });

    // Semester buttons
    const semContainer = document.getElementById('profile-sem-buttons');
    if (semContainer) {
      const sem1 = (user.year - 1) * 2 + 1;
      const sem2 = (user.year - 1) * 2 + 2;
      semContainer.innerHTML = `
        <button type="button" class="h-10 rounded-xl ${user.semester === sem1 ? 'bg-primary-container text-white font-bold shadow-sm' : 'bg-surface-low border border-outline-variant/30 text-on-surface hover:bg-surface-container font-semibold'} text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all profile-sem-toggle" data-sem="${sem1}">
          ${user.semester === sem1 ? '<span class="material-symbols-outlined text-[16px]">check</span>' : ''}
          <span>Semester ${sem1}</span>
        </button>
        <button type="button" class="h-10 rounded-xl ${user.semester === sem2 ? 'bg-primary-container text-white font-bold shadow-sm' : 'bg-surface-low border border-outline-variant/30 text-on-surface hover:bg-surface-container font-semibold'} text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all profile-sem-toggle" data-sem="${sem2}">
          ${user.semester === sem2 ? '<span class="material-symbols-outlined text-[16px]">check</span>' : ''}
          <span>Semester ${sem2}</span>
        </button>
      `;

      semContainer.querySelectorAll('.profile-sem-toggle').forEach(b => {
        b.onclick = () => {
          const s = parseInt(b.getAttribute('data-sem'), 10);
          window.appState.updateUser({ semester: s });
          this.renderStudentProfile();
        };
      });
    }

    if (saveBtn) {
      saveBtn.onclick = () => {
        const newName = nameInput ? nameInput.value.trim() : user.name;
        const newBranch = branchSelect ? branchSelect.value : user.branch;
        const newUniv = universityInput ? universityInput.value.trim() : user.university;
        const newCgpa = targetCgpaInput ? parseFloat(targetCgpaInput.value) : user.targetCgpa;

        window.appState.updateUser({
          name: newName.split(' ')[0] || newName,
          fullName: newName,
          branch: newBranch,
          university: newUniv,
          targetCgpa: newCgpa
        });

        const original = saveBtn.innerHTML;
        saveBtn.innerHTML = '<span class="material-symbols-outlined text-[18px]">check</span><span>Saved Successfully!</span>';
        setTimeout(() => saveBtn.innerHTML = original, 2000);
      };
    }
  }

  /* -------------------------------------------------------------
     10. Settings (Screen 17)
  ------------------------------------------------------------- */
  renderSettings() {
    const state = window.appState.getState();

    // Theme selector
    document.querySelectorAll('.theme-option-btn').forEach(btn => {
      const theme = btn.getAttribute('data-theme');
      if (theme === state.theme) {
        btn.classList.add('ring-2', 'ring-primary-container', 'border-primary-container');
      } else {
        btn.classList.remove('ring-2', 'ring-primary-container', 'border-primary-container');
      }
      btn.onclick = () => {
        window.appState.setTheme(theme);
        this.renderSettings();
      };
    });

    // Reset onboarding demo button
    const resetBtn = document.getElementById('settings-reset-demo-btn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm('Reset your profile and restart the onboarding wizard?')) {
          window.appState.resetDemo();
          window.location.hash = '#onboarding';
        }
      };
    }
  }

  /* -------------------------------------------------------------
     11. Global Search Handler
  ------------------------------------------------------------- */
  handleGlobalSearch(query) {
    const dropdown = document.getElementById('global-search-dropdown');
    if (!dropdown) return;

    const q = query.toLowerCase().trim();
    if (!q) {
      dropdown.classList.add('hidden');
      return;
    }

    const results = [];
    for (const sub of window.SYLLABUS_DATA.subjects) {
      if (sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q) || sub.description.toLowerCase().includes(q)) {
        results.push({ type: 'Subject', title: `${sub.code} ${sub.name}`, link: `#units?subject=${sub.id}`, icon: 'menu_book' });
      }
      for (const unit of sub.units) {
        if (unit.name.toLowerCase().includes(q) || unit.description.toLowerCase().includes(q)) {
          results.push({ type: 'Unit', title: `Unit ${unit.unitNum}: ${unit.name} (${sub.code})`, link: `#chapters?subject=${sub.id}&unit=${unit.id}`, icon: 'folder' });
        }
        for (const ch of unit.chapters) {
          if (ch.title.toLowerCase().includes(q) || ch.summary.toLowerCase().includes(q)) {
            results.push({ type: 'Chapter & Notes', title: `${ch.code}: ${ch.title}`, link: `#notes?subject=${sub.id}&unit=${unit.id}&chapter=${ch.id}`, icon: 'article' });
          }
        }
      }
    }

    // Also check doubt solver formulas
    for (const item of window.DOUBT_SOLVER.knowledgeBase) {
      if (item.title.toLowerCase().includes(q) || item.keywords.some(k => k.includes(q))) {
        results.push({ type: 'AI Formula Solution', title: item.title, link: `#doubt-solver?q=${encodeURIComponent(item.title)}`, icon: 'functions' });
      }
    }

    if (results.length === 0) {
      dropdown.innerHTML = `
        <div class="p-4 text-center text-xs sm:text-sm text-outline">
          No direct curriculum match found.
          <a href="#doubt-solver?q=${encodeURIComponent(query)}" class="text-primary font-semibold block mt-1 hover:underline">
            Ask BEngineer Doubt Solver for "${query}" →
          </a>
        </div>
      `;
    } else {
      dropdown.innerHTML = results.slice(0, 6).map(r => `
        <a href="${r.link}" class="flex items-center gap-3 p-3 hover:bg-surface-low transition-colors border-b border-outline-variant/20 last:border-0">
          <div class="w-7 h-7 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[16px]">${r.icon}</span>
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-[10px] text-primary font-bold uppercase tracking-wider">${r.type}</span>
            <span class="text-xs sm:text-sm font-semibold text-on-surface truncate">${r.title}</span>
          </div>
        </a>
      `).join('');
    }

    dropdown.classList.remove('hidden');
  }
}

// Instantiate global app coordinator
window.bEngineerApp = new BEngineerApp();
