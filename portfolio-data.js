(function (global) {
  'use strict';

  const STORAGE_KEY = 'tonyetaylor_portfolio_v1';
  const AUTH_KEY = 'tonyetaylor_admin_auth_v1';
  const PASSCODE_KEY = 'tonyetaylor_admin_passcode_v1';
  const DEFAULT_PASSCODE = 'tonye2026';

  const DEFAULT_DATA = {
    meta: {
      updatedAt: '2026-12-18T11:56:00Z',
    },
    identity: {
      handle: '@tonyetaylor',
      domain: 'tonyetaylor.com',
      brandSub: 'THE',
      brandName: 'Tonye',
      timezone: 'Africa/Lagos',
      tzLabel: 'WAT',
      locationLabel: 'LAGOS · REMOTE WORLDWIDE',
      email: 'hello@tonyetaylor.com',
    },
    hero: {
      line1: 'One Mind.',
      line2: 'Three Worlds.',
      manifesto: 'Visual design, AI & SaaS architecture, and deep research — engineered to collide.',
      ctaPrimary: 'Enter the Triad',
      ctaSecondary: 'Selected Works',
    },
    triad: [
      {
        key: 'visual',
        num: '01',
        kicker: 'FORM & PERCEPTION',
        title: 'Visual Designer',
        description:
          'Graphic design, brand identity, UI/UX product interfaces, kinetic motion design, and narrative video editing unified under one visual standard.',
        tags: ['Brand Identity', 'UI/UX Product', 'Motion Design', 'Video Editing', 'Graphic Design'],
        caption:
          'From static poster grids to frame-accurate motion reels and interactive product interfaces — every pixel carries intent.',
      },
      {
        key: 'systems',
        num: '02',
        kicker: 'INTELLIGENCE & INFRASTRUCTURE',
        title: 'AI & SaaS Systems Architect',
        description:
          'End-to-end fullstack software engineering, multi-agent AI system architecture, and scalable SaaS product foundations built for real-world velocity.',
        tags: ['Fullstack Engineering', 'AI System Architecture', 'SaaS Builder', 'APIs & Pipelines'],
        caption:
          'Architecting fullstack SaaS platforms and autonomous AI pipelines that scale cleanly from zero to production.',
      },
      {
        key: 'research',
        num: '03',
        kicker: 'INQUIRY & NARRATIVE',
        title: 'Writer & Researcher',
        description:
          'Deep technical research, product theses, long-form essays, and strategic synthesis that turn complex ambiguity into sharp conviction.',
        tags: ['Deep Research', 'Technical Writing', 'Product Theses', 'Editorial Strategy'],
        caption:
          'Synthesizing technical systems, market shifts, and design theory into clear, high-leverage writing.',
      },
    ],
    works: [
      {
        id: 'work-vespera',
        title: 'Vespera Studio — Identity & Kinetic Launch',
        category: 'visual',
        role: 'Visual Designer',
        tags: 'Brand Identity · Motion · UI',
        year: '2026',
        artLabel: 'BRAND + MOTION',
        artStyle: 'ring',
        bgVariant: '1',
        wide: true,
        summary:
          'Complete visual language, custom motion toolkit, and launch film for a next-generation creative lab.',
        url: '',
      },
      {
        id: 'work-synapse',
        title: 'SynapseOS — Autonomous Workflow Engine',
        category: 'systems',
        role: 'AI & SaaS Architect',
        tags: 'Fullstack · Multi-Agent',
        year: '2026',
        artLabel: 'AI + SAAS',
        artStyle: 'bars',
        bgVariant: '2',
        wide: false,
        summary:
          'Multi-tenant SaaS platform orchestrating LLM tool-use pipelines with real-time observability.',
        url: '',
      },
      {
        id: 'work-monograph',
        title: 'Post-Interface Software: A Field Monograph',
        category: 'research',
        role: 'Writer & Researcher',
        tags: 'Whitepaper · Strategy',
        year: '2025',
        artLabel: 'RESEARCH',
        artStyle: 'serif',
        bgVariant: '3',
        wide: false,
        summary:
          'Deep research on how intent-driven AI agents reshape product UX, SaaS pricing, and human agency.',
        url: '',
      },
      {
        id: 'work-kroma',
        title: 'Kroma — AI-Native Video & Brand Workspace',
        category: 'visual systems',
        role: 'Visual + Systems',
        tags: 'UI/UX · Fullstack SaaS',
        year: '2025',
        artLabel: 'PRODUCT + CODE',
        artStyle: 'cross',
        bgVariant: '4',
        wide: true,
        summary:
          'Designed the product interface and architected the collaborative rendering backend from scratch.',
        url: '',
      },
    ],
    footer: {
      headlinePrefix: 'Let’s build something',
      headlineItalic: 'unconventional.',
      copyright: '© 2026 Tonye Taylor. Designed & architected in one piece.',
      socials: [
        { label: 'GitHub', url: 'https://github.com/tamunotonye67' },
        { label: 'X / Twitter', url: 'https://x.com' },
        { label: 'LinkedIn', url: 'https://linkedin.com' },
        { label: 'Behance', url: 'https://behance.net' },
      ],
    },
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_DATA),
        ...parsed,
        identity: { ...DEFAULT_DATA.identity, ...(parsed.identity || {}) },
        hero: { ...DEFAULT_DATA.hero, ...(parsed.hero || {}) },
        footer: { ...DEFAULT_DATA.footer, ...(parsed.footer || {}) },
        triad: Array.isArray(parsed.triad) && parsed.triad.length ? parsed.triad : clone(DEFAULT_DATA.triad),
        works: Array.isArray(parsed.works) ? parsed.works : clone(DEFAULT_DATA.works),
      };
    } catch {
      return clone(DEFAULT_DATA);
    }
  }

  function saveData(nextData) {
    const payload = clone(nextData);
    payload.meta = { updatedAt: new Date().toISOString() };
    global.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  function resetData() {
    global.localStorage.removeItem(STORAGE_KEY);
    return clone(DEFAULT_DATA);
  }

  function getPasscode() {
    return global.localStorage.getItem(PASSCODE_KEY) || DEFAULT_PASSCODE;
  }

  function setPasscode(newCode) {
    if (newCode && newCode.trim().length >= 4) {
      global.localStorage.setItem(PASSCODE_KEY, newCode.trim());
      return true;
    }
    return false;
  }

  function isAuthenticated() {
    return global.sessionStorage.getItem(AUTH_KEY) === '1' || global.localStorage.getItem(AUTH_KEY) === '1';
  }

  function login(code, remember) {
    if (code === getPasscode()) {
      global.sessionStorage.setItem(AUTH_KEY, '1');
      if (remember) global.localStorage.setItem(AUTH_KEY, '1');
      return true;
    }
    return false;
  }

  function logout() {
    global.sessionStorage.removeItem(AUTH_KEY);
    global.localStorage.removeItem(AUTH_KEY);
  }

  function buildExportScript(data) {
    const exportedDefault = clone(data);
    return `(function (global) {\n  'use strict';\n  // Generated by Tonye Taylor Admin Panel\n  const STORAGE_KEY = '${STORAGE_KEY}';\n  const AUTH_KEY = '${AUTH_KEY}';\n  const PASSCODE_KEY = '${PASSCODE_KEY}';\n  const DEFAULT_PASSCODE = '${DEFAULT_PASSCODE}';\n  const DEFAULT_DATA = ${JSON.stringify(exportedDefault, null, 2)};\n\n  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }\n  function loadData() {\n    try {\n      const raw = global.localStorage.getItem(STORAGE_KEY);\n      if (!raw) return clone(DEFAULT_DATA);\n      const parsed = JSON.parse(raw);\n      return {\n        ...clone(DEFAULT_DATA),\n        ...parsed,\n        identity: { ...DEFAULT_DATA.identity, ...(parsed.identity || {}) },\n        hero: { ...DEFAULT_DATA.hero, ...(parsed.hero || {}) },\n        footer: { ...DEFAULT_DATA.footer, ...(parsed.footer || {}) },\n        triad: Array.isArray(parsed.triad) && parsed.triad.length ? parsed.triad : clone(DEFAULT_DATA.triad),\n        works: Array.isArray(parsed.works) ? parsed.works : clone(DEFAULT_DATA.works),\n      };\n    } catch { return clone(DEFAULT_DATA); }\n  }\n  function saveData(nextData) {\n    const payload = clone(nextData);\n    payload.meta = { updatedAt: new Date().toISOString() };\n    global.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));\n    return payload;\n  }\n  function resetData() { global.localStorage.removeItem(STORAGE_KEY); return clone(DEFAULT_DATA); }\n  function getPasscode() { return global.localStorage.getItem(PASSCODE_KEY) || DEFAULT_PASSCODE; }\n  function setPasscode(newCode) {\n    if (newCode && newCode.trim().length >= 4) { global.localStorage.setItem(PASSCODE_KEY, newCode.trim()); return true; }\n    return false;\n  }\n  function isAuthenticated() { return global.sessionStorage.getItem(AUTH_KEY) === '1' || global.localStorage.getItem(AUTH_KEY) === '1'; }\n  function login(code, remember) {\n    if (code === getPasscode()) { global.sessionStorage.setItem(AUTH_KEY, '1'); if (remember) global.localStorage.setItem(AUTH_KEY, '1'); return true; }\n    return false;\n  }\n  function logout() { global.sessionStorage.removeItem(AUTH_KEY); global.localStorage.removeItem(AUTH_KEY); }\n\n  global.PORTFOLIO_STORE = {\n    STORAGE_KEY,\n    DEFAULT_DATA,\n    loadData,\n    saveData,\n    resetData,\n    getPasscode,\n    setPasscode,\n    isAuthenticated,\n    login,\n    logout,\n    buildExportScript,\n  };\n})(window);\n`;
  }

  global.PORTFOLIO_STORE = {
    STORAGE_KEY,
    DEFAULT_DATA,
    loadData,
    saveData,
    resetData,
    getPasscode,
    setPasscode,
    isAuthenticated,
    login,
    logout,
    buildExportScript,
  };
})(window);
