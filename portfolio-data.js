(function (global) {
  'use strict';

  const PORTFOLIO_DATA = {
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

  global.PORTFOLIO_STORE = {
    loadData: () => PORTFOLIO_DATA,
  };
})(window);
