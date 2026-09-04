/**
 * Beengineer — State Management Module
 * Manages user profile, onboarding state, topic progress, bookmarks, theme, language, and local persistence.
 */

const STORAGE_KEY = 'beengineer_state_v1';

const DEFAULT_STATE = {
  user: {
    name: 'Shubham',
    fullName: 'Shubham Rawal',
    branch: 'CSE',
    branchName: 'Computer Science & Engineering',
    year: 1,
    semester: 1,
    university: 'Technical University',
    targetCgpa: 9.5
  },
  onboarded: true,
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
    this.state = this.loadState();
    this.listeners = [];
    this.initSystemThemeListener();
  }

  loadState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_STATE, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Could not read state from localStorage', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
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
        console.error('Listener error', e);
      }
    }
  }

  getState() {
    return this.state;
  }

  updateUser(userData) {
    this.state.user = { ...this.state.user, ...userData };
    if (userData.name && !userData.fullName) {
      this.state.user.fullName = userData.name;
    }
    this.saveState();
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
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.state.onboarded = false;
    this.saveState();
  }
}

window.appState = new StateManager();
