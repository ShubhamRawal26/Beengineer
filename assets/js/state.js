/**
 * Beengineer — State Management & User LocalStorage System
 * Manages user profile, onboarding state, academic tracks, topic progress, bookmarks, theme, language, and persistence.
 */

const APP_STORAGE_KEY = 'beengineer_state_v1';
const USER_STORAGE_KEY = 'bengineer_user';

const DEFAULT_USER = {
  name: 'Shubham',
  fullName: 'Shubham Rawal',
  branch: 'CSE',
  branchName: 'Computer Science & Engineering',
  year: 1,
  semester: 1,
  university: 'Technical University',
  targetCgpa: 9.5
};

const DEFAULT_STATE = {
  user: { ...DEFAULT_USER },
  onboarded: false,
  isNewUserState: false,
  completedTopics: ['cs101_u1_c1', 'cs101_u1_c2'],
  bookmarkedTopics: ['cs101_u1_c3'],
  theme: 'light', // 'light' | 'dark' | 'system'
  language: 'en', // 'en' | 'hi'
  notificationsEnabled: true,
  chatHistory: [
    {
      sender: 'user',
      text: 'How do I calculate the memory address of an element in a 2D Row-Major array?',
      timestamp: '10:42 AM'
    },
    {
      sender: 'ai',
      text: 'In row-major ordering, 2D arrays are stored sequentially row by row in contiguous memory.',
      formula: 'Addr(A[i][j]) = Base_Address + w × [(i - Lr) × N + (j - Lc)]',
      details: [
        'w: Size of each element in bytes',
        'Lr, Lc: Lower bounds of row and column indices',
        'N: Total columns = (Upper_Bound - Lower_Bound + 1)'
      ],
      example: {
        title: 'Example Trace (A[1..10][1..15], BA=2000, w=4 bytes, find A[6][8]):',
        steps: [
          'Preceding Elements = (6 - 1) × 15 + (8 - 1) = 5 × 15 + 7 = 82 elements',
          'Byte Offset = 82 × 4 bytes = 328 bytes',
          'Final Address: Addr(A[6][8]) = 2000 + 328 = 2328'
        ]
      },
      timestamp: '10:42 AM'
    }
  ]
};

class StateManager {
  constructor() {
    this.userStorageKey = USER_STORAGE_KEY;
    this.appStorageKey = APP_STORAGE_KEY;
    this.listeners = [];
    this.state = this.loadState();
    this.initSystemThemeListener();
  }

  /**
   * Get parsed user profile object from 'bengineer_user'
   * @returns {{ name: string, branch: string, year: string, sem: string, onboardedAt: string } | null}
   */
  getUser() {
    try {
      const raw = localStorage.getItem(this.userStorageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.name && parsed.branch) {
        return parsed;
      }
    } catch (e) {
      console.warn('Could not read user profile from localStorage:', e);
    }
    return null;
  }

  /**
   * Save user profile according to standard schema to 'bengineer_user'
   * @param {{ name: string, branch: string, year: string|number, sem: string|number, onboardedAt?: string }} userData
   * @returns {Object} Saved user payload
   */
  saveUser(userData) {
    if (!userData) return null;

    const rawBranch = (userData.branch || 'cse').toString().toLowerCase();
    let rawYear = (userData.year !== undefined ? userData.year : '1').toString().toLowerCase();
    if (!rawYear.startsWith('year-')) {
      rawYear = `year-${rawYear.replace(/\D/g, '') || '1'}`;
    }

    let rawSem = (userData.sem !== undefined ? userData.sem : (userData.semester !== undefined ? userData.semester : '1')).toString().toLowerCase();
    if (!rawSem.startsWith('sem-')) {
      rawSem = `sem-${rawSem.replace(/\D/g, '') || '1'}`;
    }

    const payload = {
      name: (userData.name || 'Engineer').trim(),
      branch: rawBranch,
      year: rawYear,
      sem: rawSem,
      onboardedAt: userData.onboardedAt || new Date().toISOString()
    };

    try {
      localStorage.setItem(this.userStorageKey, JSON.stringify(payload));
    } catch (e) {
      console.warn('Could not persist bengineer_user to localStorage:', e);
    }

    const yearNum = parseInt(rawYear.replace('year-', ''), 10) || 1;
    const semNum = parseInt(rawSem.replace('sem-', ''), 10) || 1;
    const branchUpper = rawBranch.toUpperCase();

    this.state.onboarded = true;
    this.state.isNewUserState = false;
    this.state.user = {
      ...this.state.user,
      name: payload.name,
      fullName: payload.name,
      branch: branchUpper,
      year: yearNum,
      semester: semNum
    };

    this.saveState();
    return payload;
  }

  /**
   * Clear user profile and reset onboarding state
   */
  clearUser() {
    try {
      localStorage.removeItem(this.userStorageKey);
    } catch (e) {
      console.warn('Could not remove bengineer_user from localStorage:', e);
    }
    this.state.onboarded = false;
    this.state.isNewUserState = true;
    this.saveState();
  }

  loadState() {
    let baseState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    try {
      const stored = localStorage.getItem(this.appStorageKey);
      if (stored) {
        baseState = { ...baseState, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Could not read state from localStorage', e);
    }

    // Check bengineer_user schema key
    const userProfile = this.getUser();
    if (userProfile) {
      baseState.onboarded = true;
      const yearNum = parseInt((userProfile.year || 'year-1').replace('year-', ''), 10) || 1;
      const semNum = parseInt((userProfile.sem || 'sem-1').replace('sem-', ''), 10) || 1;
      baseState.user = {
        ...baseState.user,
        name: userProfile.name || baseState.user.name,
        fullName: userProfile.name || baseState.user.fullName,
        branch: (userProfile.branch || 'cse').toUpperCase(),
        year: yearNum,
        semester: semNum
      };
    } else {
      baseState.onboarded = false;
    }

    return baseState;
  }

  saveState() {
    try {
      localStorage.setItem(this.appStorageKey, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Could not save state to localStorage', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    for (const listener of this.listeners) {
      try {
        listener(this.state);
      } catch (e) {
        console.error('State listener error', e);
      }
    }
  }

  getState() {
    return this.state;
  }

  updateUser(userData) {
    this.saveUser(userData);
  }

  setOnboarded(value) {
    this.state.onboarded = !!value;
    this.saveState();
  }

  setNewUserState(value) {
    this.state.isNewUserState = !!value;
    this.saveState();
  }

  toggleTopicComplete(topicId) {
    const idx = this.state.completedTopics.indexOf(topicId);
    if (idx > -1) {
      this.state.completedTopics.splice(idx, 1);
    } else {
      this.state.completedTopics.push(topicId);
    }
    this.saveState();
    return this.isTopicCompleted(topicId);
  }

  isTopicCompleted(topicId) {
    return this.state.completedTopics.includes(topicId);
  }

  toggleBookmark(topicId) {
    const idx = this.state.bookmarkedTopics.indexOf(topicId);
    if (idx > -1) {
      this.state.bookmarkedTopics.splice(idx, 1);
    } else {
      this.state.bookmarkedTopics.push(topicId);
    }
    this.saveState();
    return this.isTopicBookmarked(topicId);
  }

  isTopicBookmarked(topicId) {
    return this.state.bookmarkedTopics.includes(topicId);
  }

  addChatMessage(message) {
    this.state.chatHistory.push(message);
    this.saveState();
  }

  clearChat() {
    this.state.chatHistory = [];
    this.saveState();
  }

  setTheme(theme) {
    this.state.theme = theme;
    this.saveState();
    this.applyTheme();
  }

  initSystemThemeListener() {
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (this.state.theme === 'system') {
          this.applyTheme();
        }
      });
    }
  }

  applyTheme() {
    const theme = this.state.theme || 'light';
    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setLanguage(lang) {
    this.state.language = lang === 'hi' ? 'hi' : 'en';
    this.saveState();
  }

  toggleLanguage() {
    const nextLang = this.state.language === 'hi' ? 'en' : 'hi';
    this.setLanguage(nextLang);
  }

  resetDemo() {
    this.clearUser();
  }
}

window.appState = new StateManager();
