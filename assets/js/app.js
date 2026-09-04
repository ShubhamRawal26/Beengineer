/**
 * Beengineer — Main Application Coordinator & Router
 * Connects all 17 screens into a seamless single-page application with deep linking, dark mode, and real-time dual-language (EN / हिन्दी) rendering.
 */

class BeengineerApp {
  constructor() {
    this.currentRoute = '';
    this.queryParams = {};
    this.splashTimer = null;
    this.init();
  }

  init() {
    // Sync theme and language from state
    window.appState.applyTheme();

    // Setup hash router
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('DOMContentLoaded', () => {
      this.bindGlobalEvents();
      this.applyLanguage();
      this.handleInitialLanding();
    });

    // Subscribe to state changes to update header, badges, theme, and language
    window.appState.subscribe(state => {
      this.updateGlobalUI(state);
      this.applyLanguage();
    });
  }

  handleInitialLanding() {
    const hash = window.location.hash;
    const state = window.appState.getState();

    // If opening without hash or on splash, or user is not onboarded, show splash loader
    if (!hash || hash === '#' || hash === '#splash' || !state.onboarded) {
      window.location.hash = '#splash';
    }
    this.handleRoute();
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

    // Quick Language Switcher in Header
    const headerLangBtn = document.getElementById('header-lang-toggle-btn');
    if (headerLangBtn) {
      headerLangBtn.addEventListener('click', () => {
        window.appState.toggleLanguage();
      });
    }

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

  /* -------------------------------------------------------------
     Bilingual i18n DOM Updater & Language Sync
  ------------------------------------------------------------- */
  applyLanguage() {
    if (!window.I18N) return;
    const currentLang = window.appState.getState().language || 'en';
    document.documentElement.lang = currentLang;

    // Update all static elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = window.I18N.t(key);
      }
    });

    // Update placeholders with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.placeholder = window.I18N.t(key);
      }
    });

    // Update titles with data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.title = window.I18N.t(key);
      }
    });

    // Update Header Language Button Text
    const headerLangLabel = document.getElementById('header-lang-label');
    if (headerLangLabel) {
      headerLangLabel.textContent = currentLang === 'hi' ? 'English' : 'हिन्दी';
    }

    // Refresh currently visible route view if in app shell
    const shell = document.getElementById('app-shell');
    if (shell && !shell.classList.contains('hidden')) {
      this.reRenderCurrentView();
    }
  }

  reRenderCurrentView() {
    const route = this.currentRoute || 'home';
    const queryParams = this.queryParams || {};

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

    // If not onboarded and not currently on splash or onboarding, route to splash first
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
    this.reRenderCurrentView();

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
      v.classList.add('hidden');
    });

    const targetView = document.getElementById(`view-${viewId}`) || document.getElementById('view-home');
    if (targetView) {
      targetView.classList.remove('hidden');
      targetView.classList.add('active-view');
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
     1. Splash Screen with Real-Time Progress Bar
  ------------------------------------------------------------- */
  initSplashScreen() {
    if (this.splashTimer) clearInterval(this.splashTimer);

    const statusLabel = document.getElementById('splash-status-label');
    const subtextLabel = document.getElementById('splash-subtext-label');
    const pctLabel = document.getElementById('splash-pct-label');
    const progressBar = document.getElementById('splash-progress-bar');
    const isHindi = (window.appState.getState().language || 'en') === 'hi';

    if (progressBar) progressBar.style.width = '0%';
    if (pctLabel) pctLabel.textContent = '0%';
    if (statusLabel) statusLabel.textContent = isHindi ? 'Beengineer अकादमिक OS लोड हो रहा है...' : 'Initializing Beengineer Academic OS...';
    if (subtextLabel) subtextLabel.textContent = isHindi ? 'वर्कस्पेस तैयार किया जा रहा है...' : 'Preparing workspace...';

    let progress = 0;
    this.splashTimer = setInterval(() => {
      progress += 4;
      if (progress > 100) progress = 100;

      if (progressBar) progressBar.style.width = `${progress}%`;
      if (pctLabel) pctLabel.textContent = `${progress}%`;

      if (progress === 28) {
        if (statusLabel) statusLabel.textContent = isHindi ? 'इंजीनियरिंग ट्रैक कैलिब्रेट हो रहा है...' : 'Calibrating Engineering Track...';
        if (subtextLabel) subtextLabel.textContent = isHindi ? 'करिकुलम डेटाबेस से जुड़ रहा है...' : 'Connecting curriculum database...';
      } else if (progress === 64) {
        if (statusLabel) statusLabel.textContent = isHindi ? 'फॉर्मूला शीट्स और नोट्स लोड हो रहे हैं...' : 'Loading Formula Sheets & Notes...';
        if (subtextLabel) subtextLabel.textContent = isHindi ? 'AI सॉल्वर डेरिवेशन कॉन्फ़िगर हो रहा है...' : 'Configuring AI solver derivations...';
      } else if (progress === 92) {
        if (statusLabel) statusLabel.textContent = isHindi ? 'Beengineer में आपका स्वागत है!' : 'Welcome to Beengineer!';
        if (subtextLabel) subtextLabel.textContent = isHindi ? 'वर्कस्पेस तैयार है।' : 'Workspace loaded.';
      }

      if (progress >= 100) {
        clearInterval(this.splashTimer);
        this.splashTimer = null;
        setTimeout(() => {
          const state = window.appState.getState();
          if (!state.onboarded) {
            window.location.hash = '#onboarding';
          } else {
            window.location.hash = '#home';
          }
        }, 350);
      }
    }, 45); // Completes smoothly in ~1.4s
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
      const isHindi = (window.appState.getState().language || 'en') === 'hi';

      const pcts = ['25%', '50%', '75%', '100%'];
      if (indicatorText) indicatorText.textContent = isHindi ? `चरण ${currentStep} का 4` : `Step ${currentStep} of 4`;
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
                <div class="text-sm font-semibold text-on-surface">${isHindi ? `सेमेस्टर ${sem1}` : `Semester ${sem1}`}</div>
                <div class="text-[11px] sm:text-xs text-outline">${isHindi ? 'विषम सेमेस्टर पाठ्यक्रम एवं लैब्स' : 'Odd Semester Curriculum & Labs'}</div>
              </div>
            </div>
            <input type="radio" name="onboarding-sem" value="${sem1}" checked class="w-4 h-4 text-blue-600">
          `;
          semChoiceB.innerHTML = `
            <div class="flex items-center gap-3">
              <span class="material-symbols-outlined text-indigo-600 text-2xl">menu_book</span>
              <div>
                <div class="text-sm font-semibold text-on-surface">${isHindi ? `सेमेस्टर ${sem2}` : `Semester ${sem2}`}</div>
                <div class="text-[11px] sm:text-xs text-outline">${isHindi ? 'सम सेमेस्टर पाठ्यक्रम एवं प्रोजेक्ट्स' : 'Even Semester Curriculum & Projects'}</div>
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
    const isHindi = (state.language || 'en') === 'hi';

    const greetingEl = document.getElementById('home-greeting');
    const heroTitle = document.getElementById('home-hero-title');
    const heroDesc = document.getElementById('home-hero-desc');
    const heroBadge = document.getElementById('home-hero-badge');
    const heroBtn = document.getElementById('home-hero-btn');
    const heroBtnText = document.getElementById('home-hero-btn-text');
    const heroProgressText = document.getElementById('home-hero-progress-text');
    const heroProgressPct = document.getElementById('home-hero-progress-pct');
    const heroProgressBar = document.getElementById('home-hero-progress-bar');
    const homeSubjectsGrid = document.getElementById('home-subjects-grid');
    const stateToggleBtn = document.getElementById('home-state-toggle-btn');
    const stateToggleText = document.getElementById('home-state-toggle-text');

    if (greetingEl) {
      if (isHindi) {
        greetingEl.textContent = isNewUser ? `Beengineer में स्वागत है, ${user.name}!` : `नमस्ते, ${user.name}!`;
      } else {
        greetingEl.textContent = isNewUser ? `Welcome to Beengineer, ${user.name}!` : `Hey, ${user.name}.`;
      }
    }

    if (stateToggleText) {
      stateToggleText.textContent = isNewUser 
        ? (isHindi ? 'सक्रिय अध्ययन स्थिति पर स्विच करें' : 'Switch to Active Learning State')
        : (isHindi ? 'नए विद्यार्थी का ऑनबोर्डिंग दृश्य देखें' : 'Preview New User Onboarding State');
    }

    if (stateToggleBtn) {
      stateToggleBtn.onclick = () => {
        window.appState.setNewUserState(!isNewUser);
        this.renderHomeDashboard();
      };
    }

    if (isNewUser) {
      if (heroBadge) heroBadge.textContent = isHindi ? 'त्वरित शुरुआत गाइड • ओरिएंटेशन' : 'QUICK START GUIDE • Orientation';
      if (heroTitle) heroTitle.textContent = isHindi ? 'अपना पहला विषय शुरू करें: डेटा स्ट्रक्चर्स' : 'Start Your First Subject: Data Structures';
      if (heroDesc) heroDesc.textContent = isHindi 
        ? 'मॉड्यूल 01 से शुरू करें: ऐरे और मेमोरी एलोकेशन का परिचय। 15 मिनट में अपना पहला इंजीनियरिंग कॉन्सेप्ट समझें।'
        : 'Begin with Module 01: Introduction to Arrays & Memory Allocation. 15 mins to master your first engineering concept.';
      if (heroBtnText) heroBtnText.textContent = isHindi ? 'पढ़ना शुरू करें' : 'Start Learning';
      if (heroBtn) heroBtn.href = '#notes?subject=cs101&unit=1&chapter=3';
      if (heroProgressText) heroProgressText.textContent = isHindi ? '0/4 विषय शुरू हुए' : '0 of 4 Subjects Started';
      if (heroProgressPct) heroProgressPct.textContent = '0%';
      if (heroProgressBar) heroProgressBar.style.width = '0%';
    } else {
      if (heroBadge) heroBadge.textContent = isHindi ? 'अध्ययन जारी रखें • मॉड्यूल 01' : 'CONTINUE LEARNING • Module 01';
      if (heroTitle) heroTitle.textContent = isHindi ? 'डेटा स्ट्रक्चर्स — ऐरे (Arrays)' : 'Data Structures — Arrays';
      if (heroDesc) heroDesc.textContent = isHindi 
        ? 'जहां आपने छोड़ा था वहीं से शुरू करें: मेमोरी कंटीगुअस एलोकेशन, इंडेक्स मैकेनिक्स और C में पॉइंटर अरिथमेटिक।'
        : 'Pick up where you left off: Memory contiguous allocations, index mechanics, and pointer arithmetic in C.';
      if (heroBtnText) heroBtnText.textContent = isHindi ? 'आगे बढ़ें' : 'Continue';
      if (heroBtn) heroBtn.href = '#notes?subject=cs101&unit=1&chapter=3';
      if (heroProgressText) heroProgressText.textContent = isHindi ? 'उपविषय 4 का 6: डायनामिक रीसाइज़िंग' : 'Subtopic 4 of 6: Dynamic Resizing';
      if (heroProgressPct) heroProgressPct.textContent = isHindi ? '66% पूर्ण' : '66% Completed';
      if (heroProgressBar) heroProgressBar.style.width = '66%';
    }

    // Render subjects grid
    if (homeSubjectsGrid) {
      const subjects = window.SYLLABUS_DATA.subjects;
      homeSubjectsGrid.innerHTML = subjects.map(sub => {
        const isCs = sub.color === 'primary';
        const colorClass = isCs ? 'text-primary bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-900' : 'text-secondary bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900';
        const hoverClass = isCs ? 'group-hover:bg-primary-container group-hover:text-white' : 'group-hover:bg-secondary-container group-hover:text-white';
        const subName = window.I18N ? window.I18N.getSubjectName(sub) : sub.name;
        const subDesc = window.I18N ? window.I18N.getSubjectDesc(sub) : sub.description;
        const statusText = isNewUser 
          ? (isHindi ? 'शुरू नहीं हुआ' : 'Not started')
          : (isHindi ? 'प्रगति पर है' : 'In Progress');
        const modulesText = isHindi ? 'मॉड्यूल' : 'Modules';
        const exploreText = isHindi ? 'देखें' : 'Explore';

        return `
          <a href="#units?subject=${sub.id}" class="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-surface-lowest shadow-sm hover:shadow-lg transition-all duration-200 border border-outline-variant/40 hover:border-primary-container/50 hover:-translate-y-1 min-h-[270px]">
            <div class="flex flex-col">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-2xl border ${colorClass} ${hoverClass} flex items-center justify-center transition-all shrink-0 shadow-xs">
                  <span class="material-symbols-outlined text-[24px]">${sub.icon}</span>
                </div>
                <span class="text-[11px] text-outline font-semibold px-2.5 py-1 rounded-full bg-surface-low border border-outline-variant/30">${statusText}</span>
              </div>
              <div class="mb-2">
                <span class="text-xs font-extrabold ${isCs ? 'text-primary dark:text-blue-400' : 'text-secondary dark:text-purple-400'} uppercase tracking-wider">${sub.code}</span>
                <h3 class="font-display text-base sm:text-lg font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors mt-1 leading-snug line-clamp-1">${subName}</h3>
              </div>
              <p class="text-xs text-outline line-clamp-2 leading-relaxed mb-6">${subDesc}</p>
            </div>
            <div class="pt-4 mt-auto border-t border-outline-variant/20 flex items-center justify-between text-outline group-hover:text-primary transition-colors text-xs font-semibold">
              <span class="text-tertiary flex items-center gap-1.5 font-medium">
                <span class="w-1.5 h-1.5 rounded-full ${isCs ? 'bg-primary' : 'bg-secondary'}"></span>
                <span>${sub.totalModules} ${modulesText}</span>
              </span>
              <span class="inline-flex items-center gap-1 text-primary dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                <span>${exploreText}</span>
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

    const isHindi = (window.appState.getState().language || 'en') === 'hi';
    const subjects = window.SYLLABUS_DATA.subjects;
    const unitsText = isHindi ? 'यूनिट्स' : 'Units';
    const creditsText = isHindi ? 'क्रेडिट्स' : 'Credits';
    const coreText = isHindi ? 'यूनिवर्सिटी कोर' : 'University Core';
    const exploreBtnText = isHindi ? 'यूनिट्स देखें' : 'Explore Units';

    container.innerHTML = subjects.map(sub => {
      const subName = window.I18N ? window.I18N.getSubjectName(sub) : sub.name;
      const subDesc = window.I18N ? window.I18N.getSubjectDesc(sub) : sub.description;

      return `
        <div class="rounded-2xl bg-surface-lowest p-4 sm:p-6 shadow-sm border border-outline-variant/30 hover:border-primary-container/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group">
          <div class="flex items-start gap-3 sm:gap-4">
            <div class="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[24px] sm:text-[26px]">${sub.icon}</span>
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <span class="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-bold">${sub.code}</span>
                <span class="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">${sub.units.length} ${unitsText} • ${sub.credits} ${creditsText}</span>
                <span class="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold">${coreText}</span>
              </div>
              <h2 class="font-display text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">${subName}</h2>
              <p class="text-xs sm:text-sm text-outline mt-0.5 max-w-2xl leading-relaxed">${subDesc}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0 self-start md:self-auto">
            <a href="#units?subject=${sub.id}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-container text-white hover:bg-primary transition-colors text-xs sm:text-sm font-semibold shadow-sm">
              <span>${exploreBtnText}</span>
              <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
        </div>
      `;
    }).join('');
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
    const isHindi = (window.appState.getState().language || 'en') === 'hi';

    const subName = window.I18N ? window.I18N.getSubjectName(sub) : sub.name;
    const subDesc = window.I18N ? window.I18N.getSubjectDesc(sub) : sub.description;

    if (headerTitle) headerTitle.textContent = subName;
    if (headerCode) headerCode.textContent = sub.code;
    if (headerDesc) headerDesc.textContent = subDesc;

    if (listContainer) {
      const chaptersWord = isHindi ? 'चैप्टर्स' : 'Chapters';
      const viewChaptersText = isHindi ? 'चैप्टर देखें' : 'View Chapters';
      const studyNowText = isHindi ? 'अभी पढ़ें' : 'Study Now';

      listContainer.innerHTML = sub.units.map(unit => {
        const uName = window.I18N ? window.I18N.getUnitName(sub.id, unit) : `Unit ${unit.unitNum}: ${unit.name}`;
        const uDesc = window.I18N ? window.I18N.getUnitDesc(sub.id, unit) : unit.description;

        return `
          <div class="rounded-2xl bg-surface-lowest p-4 sm:p-6 shadow-sm border border-outline-variant/30 hover:border-primary-container/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary font-display text-base sm:text-lg font-bold shrink-0">
                ${unit.unitNum}
              </div>
              <div>
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                  <span class="text-[11px] uppercase font-bold tracking-wider text-primary">${isHindi ? `यूनिट ${unit.unitNum}` : `Unit ${unit.unitNum}`}</span>
                  <span class="text-outline-variant text-[11px]">•</span>
                  <span class="text-xs text-outline">${unit.chaptersCount} ${chaptersWord} • ${unit.marksWeightage}</span>
                </div>
                <h2 class="font-display text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">${uName}</h2>
                <p class="text-xs sm:text-sm text-outline mt-0.5 leading-relaxed">${uDesc}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 self-start md:self-auto flex-wrap">
              <a href="#chapters?subject=${sub.id}&unit=${unit.id}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-low text-on-surface hover:bg-surface-container transition-colors text-xs font-semibold">
                <span class="material-symbols-outlined text-[16px]">list</span>
                <span>${viewChaptersText}</span>
              </a>
              <a href="#notes?subject=${sub.id}&unit=${unit.id}&chapter=${unit.chapters[0] ? unit.chapters[0].id : 1}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-container text-white hover:bg-primary transition-colors text-xs font-semibold shadow-sm">
                <span>${studyNowText}</span>
                <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  /* -------------------------------------------------------------
     6. Unit Chapters List (Screen 13)
  ------------------------------------------------------------- */
  renderUnitChapters(subjectId, unitId) {
    const sub = window.SYLLABUS_DATA.subjects.find(s => s.id === subjectId) || window.SYLLABUS_DATA.subjects[0];
    const unit = sub.units.find(u => u.id === unitId) || sub.units[0];
    const isHindi = (window.appState.getState().language || 'en') === 'hi';

    const breadcrumbSub = document.getElementById('chapters-breadcrumb-subject');
    const breadcrumbUnit = document.getElementById('chapters-breadcrumb-unit');
    const headerTitle = document.getElementById('chapters-unit-title');
    const headerDesc = document.getElementById('chapters-unit-desc');
    const chaptersContainer = document.getElementById('chapters-list-container');

    const subName = window.I18N ? window.I18N.getSubjectName(sub) : sub.name;
    const uName = window.I18N ? window.I18N.getUnitName(sub.id, unit) : `Unit ${unit.unitNum}: ${unit.name}`;
    const uDesc = window.I18N ? window.I18N.getUnitDesc(sub.id, unit) : unit.description;

    if (breadcrumbSub) breadcrumbSub.textContent = subName;
    if (breadcrumbUnit) breadcrumbUnit.textContent = isHindi ? `यूनिट ${unit.unitNum}` : `Unit ${unit.unitNum}`;
    if (headerTitle) headerTitle.textContent = uName;
    if (headerDesc) headerDesc.textContent = uDesc;

    if (chaptersContainer) {
      const studyBtnText = isHindi ? 'चैप्टर पढ़ें' : 'Study Chapter';

      chaptersContainer.innerHTML = unit.chapters.map(ch => {
        const chTitle = window.I18N ? window.I18N.getChapterTitle(sub.id, unit.id, ch) : ch.title;
        const chSubtitle = window.I18N ? window.I18N.getChapterSubtitle(sub.id, unit.id, ch) : ch.summary;

        return `
          <div class="rounded-2xl bg-surface-lowest p-4 sm:p-6 shadow-sm border border-outline-variant/30 hover:border-primary-container/40 transition-all flex flex-col gap-3 group">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-bold">${ch.code}</span>
                <span class="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">${ch.duration}</span>
                <span class="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold">${ch.weightage}</span>
              </div>
              <a href="#notes?subject=${sub.id}&unit=${unit.id}&chapter=${ch.id}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary-container text-white hover:bg-primary transition-colors text-xs font-semibold self-start sm:self-auto">
                <span>${studyBtnText}</span>
                <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
            <h3 class="font-display text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">${chTitle}</h3>
            <p class="text-xs sm:text-sm text-on-surface-variant leading-relaxed">${chSubtitle}</p>
            <div class="pt-1 flex flex-wrap gap-1.5 sm:gap-2">
              ${ch.topics.map(t => `<span class="px-2.5 py-0.5 rounded-full bg-surface-low text-outline text-[11px] font-medium">• ${t}</span>`).join('')}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  /* -------------------------------------------------------------
     7. Topic-wise Notes & Formula Reader (Screen 14)
  ------------------------------------------------------------- */
  renderTopicNotes(subjectId, unitId, chapterId) {
    const sub = window.SYLLABUS_DATA.subjects.find(s => s.id === subjectId) || window.SYLLABUS_DATA.subjects[0];
    const unit = sub.units.find(u => u.id === unitId) || sub.units[0];
    const chapter = unit.chapters.find(c => c.id === chapterId) || unit.chapters[0];
    const isHindi = (window.appState.getState().language || 'en') === 'hi';

    const chTitle = window.I18N ? window.I18N.getChapterTitle(sub.id, unit.id, chapter) : chapter.title;
    const chSubtitle = window.I18N ? window.I18N.getChapterSubtitle(sub.id, unit.id, chapter) : chapter.summary;

    const content = chapter.content || {
      heroSubtitle: chSubtitle,
      formula: {
        title: isHindi ? 'मुख्य कॉन्सेप्ट और फॉर्मूला' : 'Core Concept & Governing Formulation',
        code: 'Complexity: T(n) = O(log n)  |  Space: O(1)',
        variables: [
          { name: 'n', desc: isHindi ? 'इनपुट तत्वों की संख्या' : 'Number of discrete input elements' }
        ]
      },
      codeExample: {
        language: 'C',
        code: '// Reference implementation\n#include <stdio.h>\n\nint main() {\n    printf("Engineering derivation validated\\n");\n    return 0;\n}'
      },
      examQuestions: [
        {
          q: isHindi ? 'Q1. इस टॉपिक का मुख्य इंजीनियरिंग औचित्य समझाइए।' : 'Q1. Explain the primary engineering rationale for this topic.',
          ans: isHindi ? 'यह एल्गोरिदम निश्चित निष्पादन समय (execution time) सुनिश्चित करता है और मेमोरी सीमाओं को संतुष्ट करता है।' : 'This algorithm guarantees deterministic execution time and satisfies strict memory boundary constraints for high-throughput computing.'
        }
      ]
    };

    // Breadcrumb updates
    const bcSubject = document.getElementById('notes-bc-subject');
    const bcUnit = document.getElementById('notes-bc-unit');
    const bcChapter = document.getElementById('notes-bc-chapter');
    const backBtn = document.getElementById('notes-back-to-chapters');

    if (bcSubject) bcSubject.textContent = sub.code;
    if (bcUnit) bcUnit.textContent = isHindi ? `यूनिट ${unit.unitNum}` : `Unit ${unit.unitNum}`;
    if (bcChapter) bcChapter.textContent = chapter.code;
    if (backBtn) backBtn.href = `#chapters?subject=${sub.id}&unit=${unit.id}`;

    // Header updates
    const titleEl = document.getElementById('notes-chapter-title');
    const subtitleEl = document.getElementById('notes-chapter-subtitle');
    const weightageEl = document.getElementById('notes-chapter-weightage');

    if (titleEl) titleEl.textContent = `${chapter.code}: ${chTitle}`;
    if (subtitleEl) subtitleEl.textContent = content.heroSubtitle || chSubtitle;
    if (weightageEl) weightageEl.textContent = `${isHindi ? 'अंक भार' : 'Weightage'}: ${chapter.weightage}`;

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
      const copyText = isHindi ? 'कॉपी करें' : 'Copy';
      formulaContainer.innerHTML = `
        <div class="bg-surface-lowest rounded-2xl p-5 sm:p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-sm sm:text-base font-bold text-on-surface flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-[18px]">functions</span>
              <span>${content.formula.title}</span>
            </h3>
            <button class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-low hover:bg-surface-container text-on-surface-variant text-xs font-semibold copy-btn" data-copy="${content.formula.code}">
              <span class="material-symbols-outlined text-[14px]">content_copy</span>
              <span>${copyText}</span>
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
      const copyCodeText = isHindi ? 'कोड कॉपी करें' : 'Copy Code';
      const blueprintWord = isHindi ? 'इम्प्लीमेंटेशन ब्लूप्रिंट' : 'Implementation Blueprint';

      codeContainer.innerHTML = `
        <div class="bg-surface-lowest rounded-2xl p-5 sm:p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display text-xs sm:text-sm text-on-surface font-bold flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-[18px]">terminal</span>
              <span>${content.codeExample.language} ${blueprintWord}</span>
            </span>
            <button class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-low hover:bg-surface-container text-on-surface-variant text-xs font-semibold copy-btn" data-copy="${encodeURIComponent(content.codeExample.code)}">
              <span class="material-symbols-outlined text-[14px]">content_copy</span>
              <span>${copyCodeText}</span>
            </button>
          </div>
          <pre class="bg-slate-900 text-slate-100 p-3.5 sm:p-4 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto"><code>${content.codeExample.code}</code></pre>
        </div>
      `;
    }

    // Exam Questions rendering
    const examContainer = document.getElementById('notes-exam-container');
    if (examContainer && content.examQuestions) {
      const verifiedSolutionText = isHindi ? 'सत्यापित समाधान:' : 'Verified Solution:';

      examContainer.innerHTML = content.examQuestions.map((eq, i) => `
        <div class="bg-surface-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
          <h4 class="font-display text-xs sm:text-sm text-on-surface font-bold">${eq.q}</h4>
          <div class="bg-surface-low p-3 rounded-xl text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            <strong class="text-primary font-semibold">${verifiedSolutionText}</strong> ${eq.ans}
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
    const isHindi = (window.appState.getState().language || 'en') === 'hi';

    // Render suggested query pills with SVG icons (no emojis)
    if (suggestedChipsContainer) {
      const queries = isHindi ? [
        '2D Row-Major Array मेमोरी एड्रेस कैसे निकालें?',
        'AVL ट्री के 4 रोटेशन कौन से हैं?',
        'Infix से Postfix रूपांतरण Stack से समझाएं',
        'QuickSort का समय जटिलता (Time Complexity) विश्लेषण',
        'Cayley-Hamilton प्रमेय क्या है?'
      ] : window.DOUBT_SOLVER.suggestedQueries;

      suggestedChipsContainer.innerHTML = queries.map(sq => `
        <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-lowest hover:bg-surface-container border border-outline-variant/30 text-xs font-semibold text-primary transition-all whitespace-nowrap suggested-prompt-btn shrink-0" data-query="${sq}">
          <span class="material-symbols-outlined text-[15px] text-primary">bolt</span>
          <span>${sq}</span>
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
      const verifiedText = isHindi ? '• सत्यापित उत्तर' : '• Verified Solution';
      const copyText = isHindi ? 'कॉपी करें' : 'Copy';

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
                  <span class="font-display text-xs sm:text-sm text-on-surface font-bold">${msg.title || 'Beengineer Doubt Solver'}</span>
                  <span class="text-outline text-[11px] hidden sm:inline">${verifiedText}</span>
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
                    <span class="material-symbols-outlined text-[14px]">content_copy</span><span>${copyText}</span>
                  </button>
                  <div class="flex items-center gap-1 text-outline">
                    <button class="p-1 rounded hover:bg-surface-container hover:text-primary transition-colors" title="Helpful"><span class="material-symbols-outlined text-[16px]">thumb_up</span></button>
                    <button class="p-1 rounded hover:bg-surface-container hover:text-error transition-colors" title="Not helpful"><span class="material-symbols-outlined text-[16px]">thumb_down</span></button>
                  </div>
                </div>
              </div>
            </div>
          `;
        }
      }).join('');

      // Bind chat copy buttons
      messagesContainer.querySelectorAll('.chat-copy-btn').forEach(btn => {
        btn.onclick = () => {
          const content = decodeURIComponent(btn.getAttribute('data-content'));
          navigator.clipboard.writeText(content).then(() => {
            const original = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined text-[14px] text-green-600">check</span><span>Copied!</span>';
            setTimeout(() => btn.innerHTML = original, 2000);
          });
        };
      });

      // Scroll messages to bottom
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    renderMessages();

    // Prefill query if provided in URL
    if (prefilledQuery && inputField) {
      inputField.value = decodeURIComponent(prefilledQuery);
      this.sendDoubtSolverMessage(inputField.value);
    }

    // Send button event
    if (sendBtn && inputField) {
      sendBtn.onclick = () => {
        const val = inputField.value.trim();
        if (val) {
          this.sendDoubtSolverMessage(val);
          inputField.value = '';
        }
      };

      inputField.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendBtn.click();
        }
      };
    }

    // Clear chat button
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (confirm(isHindi ? 'क्या आप इस बातचीत को साफ़ करना चाहते हैं?' : 'Clear your current Doubt Solver conversation?')) {
          window.appState.clearChat();
          renderMessages();
        }
      };
    }
  }

  sendDoubtSolverMessage(queryText) {
    if (!queryText) return;

    // Add user message to state
    window.appState.addChatMessage({
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    // Re-render
    this.renderDoubtSolver();

    // Generate AI response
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
     9. Student Profile View (Screen 16)
  ------------------------------------------------------------- */
  renderStudentProfile() {
    const user = window.appState.getState().user;
    const isHindi = (window.appState.getState().language || 'en') === 'hi';
    const nameInput = document.getElementById('profile-name-input');
    const branchSelect = document.getElementById('profile-branch-select');
    const uniInput = document.getElementById('profile-university-input');
    const cgpaInput = document.getElementById('profile-target-cgpa');
    const semContainer = document.getElementById('profile-sem-buttons');
    const saveBtn = document.getElementById('profile-save-btn');
    const completedCountEl = document.getElementById('profile-completed-count');

    if (nameInput) nameInput.value = user.name || '';
    if (branchSelect) branchSelect.value = user.branch || 'CSE';
    if (uniInput) uniInput.value = user.university || 'State Technical University';
    if (cgpaInput) cgpaInput.value = user.targetCgpa || 8.5;

    const completedTopics = window.appState.getState().completedTopics || [];
    if (completedCountEl) {
      completedCountEl.textContent = isHindi 
        ? `${completedTopics.length} टॉपिक्स पूरे किए` 
        : `${completedTopics.length} Topics Mastered`;
    }

    let selectedYear = user.year || 1;
    let selectedSem = user.semester || 1;

    // Year buttons
    const updateYearButtons = () => {
      document.querySelectorAll('.profile-year-btn').forEach(btn => {
        const y = parseInt(btn.getAttribute('data-year'), 10);
        if (y === selectedYear) {
          btn.className = 'profile-year-btn h-11 rounded-xl text-sm font-semibold bg-primary-container text-white shadow-sm';
        } else {
          btn.className = 'profile-year-btn h-11 rounded-xl text-sm font-semibold bg-surface-low border border-outline-variant/30 text-on-surface hover:bg-surface-container transition-all';
        }
      });

      // Update Sem options for the selected year
      if (semContainer) {
        const semA = (selectedYear - 1) * 2 + 1;
        const semB = (selectedYear - 1) * 2 + 2;
        const semWord = isHindi ? 'सेमेस्टर' : 'Semester';

        semContainer.innerHTML = `
          <button type="button" class="profile-sem-btn h-11 rounded-xl text-sm font-semibold transition-all ${selectedSem === semA ? 'bg-primary-container text-white shadow-sm' : 'bg-surface-low border border-outline-variant/30 text-on-surface hover:bg-surface-container'}" data-sem="${semA}">
            ${semWord} ${semA}
          </button>
          <button type="button" class="profile-sem-btn h-11 rounded-xl text-sm font-semibold transition-all ${selectedSem === semB ? 'bg-primary-container text-white shadow-sm' : 'bg-surface-low border border-outline-variant/30 text-on-surface hover:bg-surface-container'}" data-sem="${semB}">
            ${semWord} ${semB}
          </button>
        `;

        semContainer.querySelectorAll('.profile-sem-btn').forEach(b => {
          b.onclick = () => {
            selectedSem = parseInt(b.getAttribute('data-sem'), 10);
            updateYearButtons();
          };
        });
      }
    };

    document.querySelectorAll('.profile-year-btn').forEach(btn => {
      btn.onclick = () => {
        selectedYear = parseInt(btn.getAttribute('data-year'), 10);
        selectedSem = (selectedYear - 1) * 2 + 1;
        updateYearButtons();
      };
    });

    updateYearButtons();

    // Save profile changes
    if (saveBtn) {
      saveBtn.onclick = () => {
        const updated = {
          name: nameInput ? nameInput.value.trim() : user.name,
          branch: branchSelect ? branchSelect.value : user.branch,
          year: selectedYear,
          semester: selectedSem,
          university: uniInput ? uniInput.value.trim() : user.university,
          targetCgpa: cgpaInput ? parseFloat(cgpaInput.value) : user.targetCgpa
        };
        window.appState.updateUser(updated);
        alert(isHindi ? 'विद्यार्थी प्रोफाइल सफलतापूर्वक अपडेट हो गई!' : 'Student profile successfully updated!');
      };
    }
  }

  /* -------------------------------------------------------------
     10. Preferences & Settings View (Screen 17)
  ------------------------------------------------------------- */
  renderSettings() {
    const currentTheme = window.appState.getState().theme || 'light';
    const currentLang = window.appState.getState().language || 'en';

    // 1. Theme Option Highlights
    document.querySelectorAll('.theme-option-btn').forEach(btn => {
      const t = btn.getAttribute('data-theme');
      if (t === currentTheme) {
        btn.classList.add('border-primary-container', 'bg-blue-50/50', 'dark:bg-blue-950/40', 'ring-2', 'ring-primary-container/20');
      } else {
        btn.classList.remove('border-primary-container', 'bg-blue-50/50', 'dark:bg-blue-950/40', 'ring-2', 'ring-primary-container/20');
      }

      btn.onclick = () => {
        window.appState.setTheme(t);
        this.renderSettings();
      };
    });

    // 2. Language Option Highlights (English vs हिन्दी)
    document.querySelectorAll('.language-option-btn').forEach(btn => {
      const lang = btn.getAttribute('data-lang');
      const checkIcon = btn.querySelector(`.lang-check-${lang}`);

      if (lang === currentLang) {
        btn.classList.add('border-primary-container', 'bg-blue-50/50', 'dark:bg-blue-950/40', 'ring-2', 'ring-primary-container/20');
        if (checkIcon) checkIcon.classList.remove('hidden');
      } else {
        btn.classList.remove('border-primary-container', 'bg-blue-50/50', 'dark:bg-blue-950/40', 'ring-2', 'ring-primary-container/20');
        if (checkIcon) checkIcon.classList.add('hidden');
      }

      btn.onclick = () => {
        window.appState.setLanguage(lang);
      };
    });

    // 3. Reset onboarding demo button
    const resetBtn = document.getElementById('settings-reset-demo-btn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        const isHindi = currentLang === 'hi';
        if (confirm(isHindi ? 'अपनी प्रोफाइल रीसेट करें और ऑनबोर्डिंग दोबारा चलाएं?' : 'Reset your profile and replay the onboarding wizard?')) {
          window.appState.setOnboarded(false);
          window.location.hash = '#splash';
        }
      };
    }
  }

  /* -------------------------------------------------------------
     11. Global Search Engine
  ------------------------------------------------------------- */
  handleGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const dropdown = document.getElementById('global-search-dropdown');
    if (!dropdown) return;

    if (!q) {
      dropdown.classList.add('hidden');
      dropdown.innerHTML = '';
      return;
    }

    const results = [];
    const isHindi = (window.appState.getState().language || 'en') === 'hi';

    // Search subjects, units, chapters
    for (const sub of window.SYLLABUS_DATA.subjects) {
      const subName = window.I18N ? window.I18N.getSubjectName(sub) : sub.name;
      if (sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q) || subName.toLowerCase().includes(q)) {
        results.push({ 
          type: isHindi ? 'विषय (Subject)' : 'Subject', 
          title: `${sub.code} — ${subName}`, 
          link: `#units?subject=${sub.id}`, 
          icon: 'menu_book' 
        });
      }
      for (const unit of sub.units) {
        const uName = window.I18N ? window.I18N.getUnitName(sub.id, unit) : `Unit ${unit.unitNum}: ${unit.name}`;
        if (unit.name.toLowerCase().includes(q) || unit.description.toLowerCase().includes(q) || uName.toLowerCase().includes(q)) {
          results.push({ 
            type: isHindi ? 'यूनिट (Unit)' : 'Unit', 
            title: uName, 
            link: `#chapters?subject=${sub.id}&unit=${unit.id}`, 
            icon: 'folder' 
          });
        }
        for (const ch of unit.chapters) {
          const chTitle = window.I18N ? window.I18N.getChapterTitle(sub.id, unit.id, ch) : ch.title;
          if (ch.title.toLowerCase().includes(q) || ch.summary.toLowerCase().includes(q) || chTitle.toLowerCase().includes(q)) {
            results.push({ 
              type: isHindi ? 'चैप्टर एवं नोट्स' : 'Chapter & Notes', 
              title: `${ch.code}: ${chTitle}`, 
              link: `#notes?subject=${sub.id}&unit=${unit.id}&chapter=${ch.id}`, 
              icon: 'article' 
            });
          }
        }
      }
    }

    // Also check doubt solver formulas
    for (const item of window.DOUBT_SOLVER.knowledgeBase) {
      if (item.title.toLowerCase().includes(q) || item.keywords.some(k => k.includes(q))) {
        results.push({ 
          type: isHindi ? 'AI फॉर्मूला समाधान' : 'AI Formula Solution', 
          title: item.title, 
          link: `#doubt-solver?q=${encodeURIComponent(item.title)}`, 
          icon: 'functions' 
        });
      }
    }

    if (results.length === 0) {
      const noResults = window.I18N ? window.I18N.t('noResults') : 'No direct curriculum match found.';
      const askAi = window.I18N ? window.I18N.t('askAiSearch') : 'Ask Beengineer Doubt Solver for';
      dropdown.innerHTML = `
        <div class="p-4 text-center text-xs sm:text-sm text-outline">
          ${noResults}
          <a href="#doubt-solver?q=${encodeURIComponent(query)}" class="text-primary dark:text-blue-400 font-semibold block mt-1 hover:underline">
            ${askAi} "${query}" →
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
            <span class="text-[10px] text-primary dark:text-blue-400 font-bold uppercase tracking-wider">${r.type}</span>
            <span class="text-xs sm:text-sm font-semibold text-on-surface truncate">${r.title}</span>
          </div>
        </a>
      `).join('');
    }

    dropdown.classList.remove('hidden');
  }
}

// Instantiate global app coordinator
window.beengineerApp = new BeengineerApp();
