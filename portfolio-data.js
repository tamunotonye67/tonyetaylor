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
        videoUrl: '',
        caseStudy: {
          client: 'Vespera Creative Lab',
          timeline: '6 Weeks',
          deliverables: ['Brand System', '60fps Launch Film', 'Design Tokens', 'Interactive Web'],
          challenge:
            'Vespera needed an identity that felt architectural rather than decorative—capable of scaling from static print posters to a 60fps launch reel and a reactive web flagship.',
          approach:
            'Built a modular typographic grid paired with custom kinetic easing curves, sound-synced motion templates, and a dark-room product UI language.',
          metrics: [
            { value: '4.2x', label: 'Launch Engagement' },
            { value: '60fps', label: 'Motion System' },
            { value: '48h', label: 'Asset Turnaround' },
          ],
        },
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
        videoUrl: '',
        caseStudy: {
          client: 'Internal SaaS Product',
          timeline: '10 Weeks',
          deliverables: ['Multi-Agent Router', 'Next.js Control Plane', 'Usage Billing', 'Trace Inspector'],
          challenge:
            'Teams running chained LLM agents lacked deterministic retries, token cost visibility, and human-in-the-loop checkpoints.',
          approach:
            'Architected a streaming event-driven orchestrator with typed tool schemas, per-tenant rate/cost guardrails, and a live execution graph UI.',
          metrics: [
            { value: '99.4%', label: 'Pipeline Reliability' },
            { value: '<380ms', label: 'Dispatch Latency' },
            { value: '38%', label: 'Token Cost Saved' },
          ],
        },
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
        videoUrl: '',
        caseStudy: {
          client: 'Independent Research',
          timeline: '4 Weeks',
          deliverables: ['8,500-Word Monograph', 'Interaction Taxonomy', 'Pricing Models'],
          challenge:
            'Most AI products bolt chat boxes onto legacy CRUD dashboards instead of rethinking how software earns trust when actions become autonomous.',
          approach:
            'Analyzed 30+ AI-native workflows, interviewed builders, and mapped a 4-tier autonomy spectrum from copilot hints to verifiable delegation.',
          metrics: [
            { value: '14 min', label: 'Read Time' },
            { value: '30+', label: 'Systems Audited' },
            { value: '4 Tiers', label: 'Autonomy Framework' },
          ],
        },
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
        videoUrl: '',
        caseStudy: {
          client: 'Kroma Labs',
          timeline: '12 Weeks',
          deliverables: ['Product UI/UX', 'Timeline Editor', 'Cloud Render Queue', 'Brand Identity'],
          challenge:
            'Creative teams were bouncing between Figma, Premiere, and Slack to ship social & launch motion variations.',
          approach:
            'Unified brand tokens with programmatic video templates—allowing designers to lock typography and motion curves while teams ship variations in-browser.',
          metrics: [
            { value: '5x', label: 'Faster Variations' },
            { value: '1-Click', label: 'Brand Lock' },
            { value: '24/60', label: 'FPS Export' },
          ],
        },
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
