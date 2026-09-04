/**
 * Beengineer — Internationalization & Dual-Language (English / हिन्दी) Engine
 * Instant full-site translation designed specifically for Hindi-medium and bilingual engineering students.
 */

window.I18N = {
  currentLang: 'en',

  translations: {
    en: {
      appName: 'Beengineer',
      tagline: 'Learn smarter. Build stronger. Eliminate backlogs with structured engineering notes.',
      semesterActive: 'Academic Semester Active',
      track: 'Academic Track',
      previewOnboarding: 'Preview New User Onboarding State',
      switchToActive: 'Switch to Active Learning State',
      
      // Navigation
      navHome: 'Home',
      navSyllabus: 'Syllabus',
      navDoubtSolver: 'Doubt Solver',
      navProfile: 'Profile',
      navSettings: 'Settings',
      
      // Search
      searchPlaceholder: 'Search subjects, units, chapters, formulas...',
      noResults: 'No direct curriculum match found.',
      askAiSearch: 'Ask Beengineer Doubt Solver for',
      
      // Home Dashboard
      welcomeNew: 'Welcome to Beengineer,',
      greeting: 'Hey,',
      continueLearningBadge: 'CONTINUE LEARNING • MODULE 01',
      quickStartBadge: 'QUICK START GUIDE • ORIENTATION',
      continueHeroTitle: 'Data Structures — Arrays',
      continueHeroDesc: 'Pick up where you left off: Memory contiguous allocations, index mechanics, and pointer arithmetic in C.',
      newHeroTitle: 'Start Your First Subject: Data Structures',
      newHeroDesc: 'Begin with Module 01: Introduction to Arrays & Memory Allocation. 15 mins to master your first engineering concept.',
      subtopicProgress: 'Subtopic 4 of 6: Dynamic Resizing',
      newProgressText: '0 of 4 Subjects Started',
      completedPct: '66% Completed',
      continueBtn: 'Continue',
      startLearningBtn: 'Start Learning',
      
      yourSubjects: 'Your Subjects',
      coreCourses: 'Core Courses',
      viewAllSubjects: 'View all subjects',
      inProgress: 'In Progress',
      notStarted: 'Not started',
      modules: 'Modules',
      explore: 'Explore',
      credits: 'Credits',
      
      doubtBannerTitle: 'Got an academic question or formula doubt?',
      doubtBannerDesc: 'Ask your doubt anytime and get clear, step-by-step engineering derivations with LaTeX formulas.',
      tryDoubtSolver: 'Try Doubt Solver',
      aiPowered: 'AI Powered',
      
      recommendedSteps: 'Recommended Study Steps',
      highPriority: 'High Priority',
      quickReference: 'Quick Reference',
      curatedTools: 'Curated Tools',
      step1Title: 'Review your Semester Syllabus',
      step1Desc: 'Complete unit & topic breakdown across all core subjects',
      step2Title: '2D Row-Major Memory Formula Card',
      step2Desc: 'Exam derivations & C pointer arithmetic',
      step3Title: 'Practice AVL Tree Rotations',
      step3Desc: 'Step-by-step balance factor calculations',
      formulaSheets: 'Formula Sheets',
      formulaSheetsDesc: 'Quick identities & proofs',
      doubtSolverCardDesc: 'Instant AI derivations',
      
      // Syllabus & Units
      syllabusTitle: 'Engineering Curriculum & Syllabus',
      syllabusDesc: 'Select any course below to explore unit-wise chapters, university exam notes, and formulas.',
      unitsWeightage: 'University Standard',
      allUnitsDesc: '5 Units • Complete Syllabus',
      downloadPdf: 'Download PDF',
      exploreUnits: 'Explore Units',
      viewChapters: 'View Chapters',
      studyNow: 'Study Now',
      backToSubjects: 'All Subjects',
      chaptersTitle: 'Unit Chapters & Topics',
      studyChapter: 'Study Chapter',
      
      // Notes & Formula Reader
      backToChapters: 'Back to Chapters',
      askInDoubtSolver: 'Ask in Doubt Solver',
      universityDerivation: 'University Derivation',
      topicChecklistTitle: 'Chapter Syllabus Topics (Click to Mark Mastered)',
      copy: 'Copy',
      copied: 'Copied!',
      blueprintTitle: 'Implementation Blueprint',
      copyCode: 'Copy Code',
      examQuestionsTitle: 'University Examination Problems & Verified Solutions',
      verifiedSolution: 'Verified Solution:',
      
      // Doubt Solver
      doubtSolverTitle: 'Beengineer Doubt Solver',
      doubtSolverSubtitle: 'Verified Academic AI • Mathematical Formulas & Derivations',
      clearChat: 'Clear Chat',
      askDoubtPlaceholder: 'Ask your doubt, numerical problem, or formula derivation... (e.g. 2D Row-Major address calculation)',
      solve: 'Solve',
      
      // Profile
      profileTitle: 'Student Profile',
      profileSubtitle: 'Update your engineering discipline, active academic term, and study goals.',
      fullName: 'Full Name',
      branch: 'Branch / Discipline',
      academicYear: 'Academic Year',
      activeSemester: 'Active Semester',
      university: 'University / College',
      targetCgpa: 'Target CGPA Goal',
      topicsMastered: 'Topics Mastered',
      progressTracking: 'Continuous Progress Tracking Active',
      onTrackBadge: 'On Track (0 Backlogs)',
      saveChanges: 'Save Changes',
      
      // Settings
      settingsTitle: 'Preferences & Settings',
      settingsSubtitle: 'Customize your appearance theme, language preference, and study alerts.',
      appearanceTheme: 'Appearance & Theme',
      themeLight: 'Modern Academic (Light)',
      themeLightDesc: 'High-clarity technical canvas',
      themeDark: 'Dark Navy',
      themeDarkDesc: 'Reduced eye strain for night study',
      themeSystem: 'System Default',
      themeSystemDesc: 'Sync with OS appearance',
      languagePref: 'Language Preference / भाषा चयन',
      langEnglish: 'English (US/UK)',
      langEnglishDesc: 'Standard technical engineering curriculum',
      langHindi: 'हिन्दी (Hindi)',
      langHindiDesc: 'हिन्दी माध्यम के विद्यार्थियों के लिए सरल व स्पष्ट व्याख्या',
      resetOnboardingTitle: 'Reset Onboarding Data',
      resetOnboardingDesc: 'Reset your saved profile and replay the 4-step onboarding wizard from the splash screen.',
      resetOnboardingBtn: 'Reset Onboarding',
      
      // Onboarding Wizard
      onboardingStep1Title: "What's your name?",
      onboardingStep1Desc: "Let's personalize your engineering learning experience.",
      onboardingStep2Title: 'Choose Your Branch',
      onboardingStep2Desc: 'Select your discipline to calibrate your curriculum.',
      onboardingStep3Title: 'Choose Your Year',
      onboardingStep3Desc: 'Which academic year are you currently studying?',
      onboardingStep4Title: 'Choose Your Semester',
      onboardingStep4Desc: 'Pick your active term to finalize your syllabus.',
      enterDashboard: 'Enter Dashboard',
      back: 'Back',
      continue: 'Continue',
      year1: '1st Year (Freshman)',
      year2: '2nd Year (Sophomore)',
      year3: '3rd Year (Junior)',
      year4: '4th Year (Senior)',
    },

    hi: {
      appName: 'Beengineer',
      tagline: 'स्मार्ट तरीके से पढ़ें। मजबूत नींव बनाएं। संरचित इंजीनियरिंग नोट्स से बैकलॉग खत्म करें।',
      semesterActive: 'शैक्षणिक सत्र सक्रिय',
      track: 'अकादमिक ट्रैक',
      previewOnboarding: 'नए विद्यार्थी का ऑनबोर्डिंग दृश्य देखें',
      switchToActive: 'सक्रिय अध्ययन स्थिति पर स्विच करें',
      
      // Navigation
      navHome: 'होम',
      navSyllabus: 'सिलेबस',
      navDoubtSolver: 'डाउट सॉल्वर',
      navProfile: 'प्रोफाइल',
      navSettings: 'सेटिंग्स',
      
      // Search
      searchPlaceholder: 'सब्जेक्ट, यूनिट, चैप्टर, फॉर्मूला खोजें...',
      noResults: 'सिलेबस में कोई सीधा परिणाम नहीं मिला।',
      askAiSearch: 'Beengineer डाउट सॉल्वर से पूछें:',
      
      // Home Dashboard
      welcomeNew: 'Beengineer में आपका स्वागत है,',
      greeting: 'नमस्ते,',
      continueLearningBadge: 'अध्ययन जारी रखें • मॉड्यूल 01',
      quickStartBadge: 'त्वरित शुरुआत गाइड • ओरिएंटेशन',
      continueHeroTitle: 'डेटा स्ट्रक्चर्स — ऐरे (Arrays)',
      continueHeroDesc: 'जहां आपने छोड़ा था वहीं से शुरू करें: मेमोरी कंटीगुअस एलोकेशन, इंडेक्स मैकेनिक्स और C में पॉइंटर अरिथमेटिक।',
      newHeroTitle: 'अपना पहला विषय शुरू करें: डेटा स्ट्रक्चर्स',
      newHeroDesc: 'मॉड्यूल 01 से शुरू करें: ऐरे और मेमोरी एलोकेशन का परिचय। 15 मिनट में अपना पहला इंजीनियरिंग कॉन्सेप्ट समझें।',
      subtopicProgress: 'उपविषय 4 का 6: डायनामिक रीसाइज़िंग',
      newProgressText: '0/4 विषय शुरू हुए',
      completedPct: '66% पूर्ण',
      continueBtn: 'आगे बढ़ें',
      startLearningBtn: 'पढ़ना शुरू करें',
      
      yourSubjects: 'आपके विषय (Subjects)',
      coreCourses: 'कोर इंजीनियरिंग पाठ्यक्रम',
      viewAllSubjects: 'सभी विषय देखें',
      inProgress: 'प्रगति पर है',
      notStarted: 'शुरू नहीं हुआ',
      modules: 'मॉड्यूल',
      explore: 'देखें',
      credits: 'क्रेडिट्स',
      
      doubtBannerTitle: 'क्या कोई अकादमिक प्रश्न या फॉर्मूला डाउट है?',
      doubtBannerDesc: 'कभी भी अपना डाउट पूछें और LaTeX फॉर्मूलों के साथ स्पष्ट, चरण-दर-चरण इंजीनियरिंग समाधान पाएं।',
      tryDoubtSolver: 'डाउट सॉल्वर आज़माएं',
      aiPowered: 'AI संचालित',
      
      recommendedSteps: 'अनुशंसित अध्ययन चरण',
      highPriority: 'उच्च प्राथमिकता',
      quickReference: 'त्वरित संदर्भ (Quick Reference)',
      curatedTools: 'उपयोगी टूल्स',
      step1Title: 'अपने सेमेस्टर सिलेबस की समीक्षा करें',
      step1Desc: 'सभी मुख्य विषयों का संपूर्ण यूनिट व टॉपिक विवरण देखें',
      step2Title: '2D रो-मेजर मेमोरी फॉर्मूला कार्ड',
      step2Desc: 'यूनिवर्सिटी परीक्षा डेरिवेशन और C पॉइंटर अरिथमेटिक',
      step3Title: 'AVL ट्री रोटेशन का अभ्यास करें',
      step3Desc: 'स्टेप-बाय-स्टेप बैलेंस फैक्टर और 4 रोटेशन तकनीक',
      formulaSheets: 'फॉर्मूला शीट्स',
      formulaSheetsDesc: 'त्वरित पहचान और डेरिवेशन',
      doubtSolverCardDesc: 'तुरंत AI गणना और व्याख्या',
      
      // Syllabus & Units
      syllabusTitle: 'इंजीनियरिंग पाठ्यक्रम और सिलेबस',
      syllabusDesc: 'यूनिट-वार चैप्टर, विश्वविद्यालय परीक्षा नोट्स और फॉर्मूलों का अध्ययन करने के लिए विषय चुनें।',
      unitsWeightage: 'यूनिवर्सिटी मानक',
      allUnitsDesc: '5 यूनिट्स • संपूर्ण सिलेबस',
      downloadPdf: 'सिलेबस PDF डाउनलोड करें',
      exploreUnits: 'यूनिट्स देखें',
      viewChapters: 'चैप्टर देखें',
      studyNow: 'अभी पढ़ें',
      backToSubjects: 'सभी विषय',
      chaptersTitle: 'यूनिट चैप्टर्स व टॉपिक्स',
      studyChapter: 'चैप्टर पढ़ें',
      
      // Notes & Formula Reader
      backToChapters: 'चैप्टर्स पर वापस जाएं',
      askInDoubtSolver: 'डाउट सॉल्वर में पूछें',
      universityDerivation: 'विश्वविद्यालय डेरिवेशन',
      topicChecklistTitle: 'चैप्टर सिलेबस टॉपिक्स (पूरा होने पर टिक करें)',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया!',
      blueprintTitle: 'कोड इम्प्लीमेंटेशन ब्लूप्रिंट',
      copyCode: 'कोड कॉपी करें',
      examQuestionsTitle: 'विश्वविद्यालय परीक्षा प्रश्न और सत्यापित उत्तर',
      verifiedSolution: 'सत्यापित समाधान:',
      
      // Doubt Solver
      doubtSolverTitle: 'Beengineer डाउट सॉल्वर',
      doubtSolverSubtitle: 'सत्यापित अकादमिक AI • गणितीय फॉर्मूले और स्टेप-बाय-स्टेप व्याख्या',
      clearChat: 'चैट साफ़ करें',
      askDoubtPlaceholder: 'अपना डाउट, न्यूमेरिकल प्रश्न या फॉर्मूला डेरिवेशन पूछें... (उदा. 2D Row-Major address calculation)',
      solve: 'हल करें',
      
      // Profile
      profileTitle: 'विद्यार्थी प्रोफाइल',
      profileSubtitle: 'अपनी इंजीनियरिंग ब्रांच, सक्रिय शैक्षणिक सत्र और अध्ययन लक्ष्य अपडेट करें।',
      fullName: 'पूरा नाम',
      branch: 'इंजीनियरिंग ब्रांच / शाखा',
      academicYear: 'अकादमिक वर्ष',
      activeSemester: 'सक्रिय सेमेस्टर',
      university: 'कॉलेज / विश्वविद्यालय',
      targetCgpa: 'टारगेट CGPA लक्ष्य',
      topicsMastered: 'टॉपिक्स पूरे किए',
      progressTracking: 'निरंतर प्रगति ट्रैकिंग सक्रिय',
      onTrackBadge: 'सही दिशा में (0 बैकलॉग)',
      saveChanges: 'परिवर्तन सहेजें',
      
      // Settings
      settingsTitle: 'प्राथमिकताएं और सेटिंग्स',
      settingsSubtitle: 'अपनी थीम, भाषा प्राथमिकता और अध्ययन अलर्ट कस्टमाइज़ करें।',
      appearanceTheme: 'दिखावट और थीम',
      themeLight: 'मॉडर्न अकादमिक (लाइट)',
      themeLightDesc: 'स्पष्ट, साफ-सुथरा तकनीकी कैनवास',
      themeDark: 'डार्क नेवी (Dark Navy)',
      themeDarkDesc: 'रात में पढ़ाई के लिए आंखों पर कम तनाव',
      themeSystem: 'सिस्टम डिफॉल्ट',
      themeSystemDesc: 'डिवाइस की सेटिंग्स के अनुसार',
      languagePref: 'भाषा चुनें / Language Preference',
      langEnglish: 'English (अंग्रेज़ी)',
      langEnglishDesc: 'Standard technical engineering curriculum',
      langHindi: 'हिन्दी (Hindi)',
      langHindiDesc: 'हिन्दी माध्यम के विद्यार्थियों के लिए सरल व स्पष्ट व्याख्या',
      resetOnboardingTitle: 'ऑनबोर्डिंग डेटा रीसेट करें',
      resetOnboardingDesc: 'अपनी प्रोफाइल रीसेट करें और स्प्लैश स्क्रीन से 4-स्टेप ऑनबोर्डिंग दोबारा चलाएं।',
      resetOnboardingBtn: 'ऑनबोर्डिंग रीसेट करें',
      
      // Onboarding Wizard
      onboardingStep1Title: 'आपका नाम क्या है?',
      onboardingStep1Desc: 'आइए आपके इंजीनियरिंग अध्ययन को व्यक्तिगत बनाएं।',
      onboardingStep2Title: 'अपनी ब्रांच चुनें',
      onboardingStep2Desc: 'अपने सिलेबस के अनुसार अपना अनुशासन चुनें।',
      onboardingStep3Title: 'अपना वर्ष चुनें',
      onboardingStep3Desc: 'आप वर्तमान में किस शैक्षणिक वर्ष में पढ़ रहे हैं?',
      onboardingStep4Title: 'अपना सेमेस्टर चुनें',
      onboardingStep4Desc: 'अपना पाठ्यक्रम अंतिम रूप देने के लिए अपना सक्रिय सेमेस्टर चुनें।',
      enterDashboard: 'डैशबोर्ड में प्रवेश करें',
      back: 'पीछे जाएं',
      continue: 'आगे बढ़ें',
      year1: 'प्रथम वर्ष (1st Year)',
      year2: 'द्वितीय वर्ष (2nd Year)',
      year3: 'तृतीय वर्ष (3rd Year)',
      year4: 'अंतिम वर्ष (4th Year)',
    }
  },

  // Subject & Unit Hindi Translations
  subjects: {
    cs101: {
      name_hi: 'डेटा स्ट्रक्चर्स एवं एल्गोरिदम',
      desc_hi: 'एब्स्ट्रैक्ट डेटा टाइप्स (ADT), कॉम्प्लेक्सिटी, ऐरे, स्टैक, क्यू, लिंक्ड लिस्ट, ट्री, ग्राफ एवं हैशिंग तकनीक।'
    },
    ma102: {
      name_hi: 'इंजीनियरिंग मैथमेटिक्स I',
      desc_hi: 'कैलकुलस, टेलर श्रेणी, लीनियर अल्जेब्रा, मैट्रिक्स आइगेन वैल्यूज, मल्टीपल इंटीग्रल्स एवं वेक्टर कैलकुलस।'
    },
    cs103: {
      name_hi: 'C भाषा में प्रोग्रामिंग',
      desc_hi: 'C सिंटैक्स, कंट्रोल फ्लो, फंक्शन्स, पॉइंटर्स, डायनामिक मेमोरी एलोकेशन (malloc/free) एवं फाइल हैंडलिंग।'
    },
    ec104: {
      name_hi: 'डिजिटल इलेक्ट्रॉनिक्स',
      desc_hi: 'नंबर सिस्टम, बूलियन अल्जेब्रा, K-मैप्स, कॉम्बिनेशनल लॉजिक, मल्टीप्लेक्सर एवं फ्लिप-फ्लॉप्स।'
    }
  },

  units: {
    'cs101_1': {
      name_hi: 'यूनिट 01: डेटा स्ट्रक्चर्स एवं ऐरे का परिचय',
      desc_hi: 'एब्स्ट्रैक्ट डेटा टाइप्स (ADT), बिग-O कॉम्प्लेक्सिटी, 1D/2D रो-कॉलम एड्रेसिंग, पॉइंटर्स एवं स्पार्स मैट्रिक्स।'
    },
    'cs101_2': {
      name_hi: 'यूनिट 02: स्टैक्स एवं क्यूज़ (Stacks & Queues)',
      desc_hi: 'स्टैक ADT, इनफिक्स-प्रीफिक्स-पोस्टफिक्स मूल्यांकन, लीनियर एवं सर्कुलर क्यू, प्रायोरिटी क्यू एवं डीक्यू संरचना।'
    },
    'cs101_3': {
      name_hi: 'यूनिट 03: लिंक्ड लिस्ट्स (Linked Lists)',
      desc_hi: 'सिंगली, डबली एवं सर्कुलर लिंक्ड लिस्ट, पॉलीनोमियल अरिथमेटिक एवं डायनामिक पॉइंटर एलोकेशन।'
    },
    'cs101_4': {
      name_hi: 'यूनिट 04: ट्री एवं बाइनरी सर्च ट्री (Trees & BST)',
      desc_hi: 'बाइनरी ट्री, ट्री ट्रैवर्सल (In/Pre/Post), बाइनरी सर्च ट्री एवं AVL ट्री बैलेंसिंग रोटेशन।'
    },
    'cs101_5': {
      name_hi: 'यूनिट 05: ग्राफ्स, सॉर्टिंग एवं हैशिंग',
      desc_hi: 'एडजेसेंसी ग्राफ, BFS/DFS एल्गोरिदम, क्विक सॉर्ट एवं मर्ज सॉर्ट कॉम्प्लेक्सिटी, हैश टेबल टकराव समाधान।'
    },
    'ma102_1': {
      name_hi: 'यूनिट 01: डिफरेंशियल कैलकुलस एवं अनंत श्रेणी',
      desc_hi: 'रोल की प्रमेय, मध्यमान प्रमेय (MVT), टेलर व मैक्लॉरिन विस्तार, अनिर्धार्य रूप।'
    },
    'ma102_2': {
      name_hi: 'यूनिट 02: लीनियर अल्जेब्रा एवं मैट्रिसेस',
      desc_hi: 'मैट्रिक्स की रैंक, रैखिक समीकरण निकाय, आइगेन वैल्यूज व आइगेन वेक्टर्स, केली-हैमिल्टन प्रमेय।'
    },
    'cs103_1': {
      name_hi: 'यूनिट 01: C फंडामेंटल्स एवं मेमोरी मॉडल',
      desc_hi: 'डेटा प्रकार, ऑपरेटर्स, पॉइंटर्स, मेमोरी आवंटन एवं स्ट्रक्चर परिभाषाएं।'
    },
    'ec104_1': {
      name_hi: 'यूनिट 01: बूलियन अल्जेब्रा एवं लॉजिक सरलीकरण',
      desc_hi: 'लॉजिक गेट्स, डि मॉर्गन नियम, सम ऑफ प्रोडक्ट्स (SOP), प्रोडक्ट ऑफ सम्स (POS), एवं 4-चर K-मैप्स।'
    }
  },

  chapters: {
    'cs101_1_3': {
      title_hi: 'चैप्टर 03: ऐरे — मेमोरी एलोकेशन, रो/कॉलम ऑर्डरिंग एवं ऑपरेशन्स',
      subtitle_hi: 'गणितीय डेरिवेशन, 1D/2D/3D मेमोरी लेआउट आर्किटेक्चर और यूनिवर्सिटी परीक्षा पॉइंट्स के साथ संपूर्ण इंजीनियरिंग नोट्स।'
    }
  },

  t(key) {
    const lang = this.getLang();
    const dict = this.translations[lang] || this.translations.en;
    return dict[key] || this.translations.en[key] || key;
  },

  getLang() {
    return window.appState ? (window.appState.getState().language || 'en') : 'en';
  },

  getSubjectName(sub) {
    const lang = this.getLang();
    if (lang === 'hi' && this.subjects[sub.id]) {
      return this.subjects[sub.id].name_hi;
    }
    return sub.name;
  },

  getSubjectDesc(sub) {
    const lang = this.getLang();
    if (lang === 'hi' && this.subjects[sub.id]) {
      return this.subjects[sub.id].desc_hi;
    }
    return sub.description;
  },

  getUnitName(subId, unit) {
    const lang = this.getLang();
    const key = `${subId}_${unit.id}`;
    if (lang === 'hi' && this.units[key]) {
      return this.units[key].name_hi;
    }
    return `Unit ${unit.unitNum}: ${unit.name}`;
  },

  getUnitDesc(subId, unit) {
    const lang = this.getLang();
    const key = `${subId}_${unit.id}`;
    if (lang === 'hi' && this.units[key]) {
      return this.units[key].desc_hi;
    }
    return unit.description;
  },

  getChapterTitle(subId, unitId, ch) {
    const lang = this.getLang();
    const key = `${subId}_${unitId}_${ch.id}`;
    if (lang === 'hi' && this.chapters[key]) {
      return this.chapters[key].title_hi;
    }
    return ch.title;
  },

  getChapterSubtitle(subId, unitId, ch) {
    const lang = this.getLang();
    const key = `${subId}_${unitId}_${ch.id}`;
    if (lang === 'hi' && this.chapters[key]) {
      return this.chapters[key].subtitle_hi;
    }
    return ch.summary;
  }
};
