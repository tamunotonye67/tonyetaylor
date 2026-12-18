(() => {
  'use strict';

  const STORE = window.PORTFOLIO_STORE;
  if (!STORE) return;

  let state = STORE.loadData();

  const gateScreen = document.getElementById('admin-gate');
  const adminShell = document.getElementById('admin-shell');
  const gateForm = document.getElementById('gate-form');
  const gatePasscode = document.getElementById('gate-passcode');
  const gateRemember = document.getElementById('gate-remember');
  const gateError = document.getElementById('gate-error');
  const toastEl = document.getElementById('admin-toast');

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function persist(msg) {
    state = STORE.saveData(state);
    updateTopbarStats();
    if (msg) showToast(msg);
  }

  // ------------------------------------------------------------------------
  // 1. Auth Gate
  // ------------------------------------------------------------------------
  function unlockStudio() {
    gateScreen.hidden = true;
    adminShell.hidden = false;
    renderAll();
  }

  function lockStudio() {
    STORE.logout();
    adminShell.hidden = true;
    gateScreen.hidden = false;
    gatePasscode.value = '';
    gateError.hidden = true;
  }

  gateForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = STORE.login(gatePasscode.value, gateRemember.checked);
    if (ok) {
      gateError.hidden = true;
      unlockStudio();
    } else {
      gateError.hidden = false;
    }
  });

  document.getElementById('logout-btn')?.addEventListener('click', lockStudio);

  // ------------------------------------------------------------------------
  // 2. Navigation Tabs
  // ------------------------------------------------------------------------
  const tabLabels = {
    works: '01 // WORKS ARCHIVE',
    hero: '02 // HERO & IDENTITY',
    triad: '03 // THE TRIAD',
    footer: '04 // FOOTER & SOCIALS',
    publish: '05 // PUBLISH & SYNC',
  };

  document.querySelectorAll('.nav-tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      const target = tabBtn.dataset.tab;
      document.querySelectorAll('.nav-tab').forEach((b) => b.classList.toggle('is-active', b === tabBtn));
      document.querySelectorAll('.admin-panel').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === target));
      const crumb = document.getElementById('topbar-breadcrumb');
      if (crumb) crumb.textContent = tabLabels[target] || target.toUpperCase();
    });
  });

  function updateTopbarStats() {
    const countEl = document.getElementById('stat-projects-count');
    const triadCountEl = document.getElementById('stat-triad-count');
    const updatedEl = document.getElementById('topbar-updated');
    if (countEl) countEl.textContent = String(state.works.length);
    if (triadCountEl) triadCountEl.textContent = String(state.triad.length);
    if (updatedEl) {
      const d = state.meta?.updatedAt ? new Date(state.meta.updatedAt) : new Date();
      updatedEl.textContent = `Last saved: ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
  }

  // ------------------------------------------------------------------------
  // 3. Works Archive CRUD
  // ------------------------------------------------------------------------
  const worksListEl = document.getElementById('admin-works-list');
  const worksSearchEl = document.getElementById('works-search');
  const worksFilterEl = document.getElementById('works-filter-select');

  function renderWorksList() {
    if (!worksListEl) return;
    const query = (worksSearchEl?.value || '').trim().toLowerCase();
    const cat = worksFilterEl?.value || 'all';

    const filtered = state.works
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const matchesCat = cat === 'all' || (item.category || '').split(' ').includes(cat);
        const matchesQuery =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.role.toLowerCase().includes(query) ||
          item.tags.toLowerCase().includes(query);
        return matchesCat && matchesQuery;
      });

    if (!filtered.length) {
      worksListEl.innerHTML = `<div class="editor-card"><p class="card-note">No projects match your filter. Click <strong>+ Add Project</strong> to create one.</p></div>`;
      return;
    }

    worksListEl.innerHTML = filtered
      .map(
        ({ item, idx }) => `
        <div class="work-row" data-work-id="${escapeHtml(item.id)}">
          <div class="work-row-info">
            <div class="work-row-meta">
              <span>${escapeHtml(item.year)}</span>
              <span>·</span>
              <span>${escapeHtml(item.role)}</span>
              <span>·</span>
              <span>${escapeHtml(item.tags)}</span>
              ${item.wide ? '<span>· WIDE</span>' : ''}
            </div>
            <div class="work-row-title">${escapeHtml(item.title)}</div>
            <p class="work-row-summary">${escapeHtml(item.summary)}</p>
          </div>
          <div class="work-row-actions">
            <button type="button" class="icon-btn" data-action="up" data-idx="${idx}" title="Move Up" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="icon-btn" data-action="down" data-idx="${idx}" title="Move Down" ${idx === state.works.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="icon-btn" data-action="edit" data-idx="${idx}">Edit</button>
            <button type="button" class="icon-btn danger" data-action="delete" data-idx="${idx}">Delete</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  worksSearchEl?.addEventListener('input', renderWorksList);
  worksFilterEl?.addEventListener('change', renderWorksList);

  worksListEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const idx = Number(btn.dataset.idx);
    if (Number.isNaN(idx)) return;

    if (action === 'up' && idx > 0) {
      [state.works[idx - 1], state.works[idx]] = [state.works[idx], state.works[idx - 1]];
      persist('Project order updated');
      renderWorksList();
    } else if (action === 'down' && idx < state.works.length - 1) {
      [state.works[idx + 1], state.works[idx]] = [state.works[idx], state.works[idx + 1]];
      persist('Project order updated');
      renderWorksList();
    } else if (action === 'edit') {
      openWorkModal(state.works[idx]);
    } else if (action === 'delete') {
      const removed = state.works.splice(idx, 1)[0];
      persist(`Deleted "${removed.title}"`);
      renderWorksList();
    }
  });

  // Modal Add / Edit Work
  const workModal = document.getElementById('work-modal');
  const workModalTitle = document.getElementById('work-modal-title');
  const workModalForm = document.getElementById('work-modal-form');

  function openWorkModal(existing) {
    document.getElementById('work-edit-id').value = existing?.id || '';
    document.getElementById('work-input-title').value = existing?.title || '';
    document.getElementById('work-input-category').value = existing?.category || 'visual';
    document.getElementById('work-input-year').value = existing?.year || '2026';
    document.getElementById('work-input-role').value = existing?.role || '';
    document.getElementById('work-input-tags').value = existing?.tags || '';
    document.getElementById('work-input-art-label').value = existing?.artLabel || 'CASE STUDY';
    document.getElementById('work-input-art-style').value = existing?.artStyle || 'ring';
    document.getElementById('work-input-summary').value = existing?.summary || '';
    document.getElementById('work-input-url').value = existing?.url || '';
    document.getElementById('work-input-wide').checked = Boolean(existing?.wide);

    workModalTitle.textContent = existing ? 'Edit Project' : 'Add Project';
    workModal.hidden = false;
    workModal.setAttribute('aria-hidden', 'false');
  }

  function closeWorkModal() {
    workModal.hidden = true;
    workModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('add-work-btn')?.addEventListener('click', () => openWorkModal(null));
  document.getElementById('work-modal-close')?.addEventListener('click', closeWorkModal);
  document.getElementById('work-modal-cancel')?.addEventListener('click', closeWorkModal);

  workModalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('work-edit-id').value;
    const payload = {
      id: editId || `work-${Date.now()}`,
      title: document.getElementById('work-input-title').value.trim(),
      category: document.getElementById('work-input-category').value,
      year: document.getElementById('work-input-year').value.trim(),
      role: document.getElementById('work-input-role').value.trim(),
      tags: document.getElementById('work-input-tags').value.trim(),
      artLabel: document.getElementById('work-input-art-label').value.trim().toUpperCase(),
      artStyle: document.getElementById('work-input-art-style').value,
      bgVariant: String(((state.works.length % 4) + 1)),
      summary: document.getElementById('work-input-summary').value.trim(),
      url: document.getElementById('work-input-url').value.trim(),
      wide: document.getElementById('work-input-wide').checked,
    };

    if (editId) {
      const idx = state.works.findIndex((w) => w.id === editId);
      if (idx !== -1) {
        payload.bgVariant = state.works[idx].bgVariant || payload.bgVariant;
        state.works[idx] = payload;
      }
      persist('Project updated & synced');
    } else {
      state.works.unshift(payload);
      persist('Project added & synced');
    }

    closeWorkModal();
    renderWorksList();
  });

  // ------------------------------------------------------------------------
  // 4. Hero & Identity Editor
  // ------------------------------------------------------------------------
  function renderHeroForm() {
    document.getElementById('input-hero-line1').value = state.hero.line1;
    document.getElementById('input-hero-line2').value = state.hero.line2;
    document.getElementById('input-hero-manifesto').value = state.hero.manifesto;
    document.getElementById('input-cta-primary').value = state.hero.ctaPrimary;
    document.getElementById('input-cta-secondary').value = state.hero.ctaSecondary;

    document.getElementById('input-handle').value = state.identity.handle;
    document.getElementById('input-domain').value = state.identity.domain;
    document.getElementById('input-brand-sub').value = state.identity.brandSub;
    document.getElementById('input-brand-name').value = state.identity.brandName;
    document.getElementById('input-email').value = state.identity.email;
    document.getElementById('input-timezone').value = state.identity.timezone;
    document.getElementById('input-tz-label').value = state.identity.tzLabel;
  }

  document.getElementById('save-hero-btn')?.addEventListener('click', () => {
    state.hero.line1 = document.getElementById('input-hero-line1').value.trim();
    state.hero.line2 = document.getElementById('input-hero-line2').value.trim();
    state.hero.manifesto = document.getElementById('input-hero-manifesto').value.trim();
    state.hero.ctaPrimary = document.getElementById('input-cta-primary').value.trim();
    state.hero.ctaSecondary = document.getElementById('input-cta-secondary').value.trim();

    state.identity.handle = document.getElementById('input-handle').value.trim();
    state.identity.domain = document.getElementById('input-domain').value.trim();
    state.identity.brandSub = document.getElementById('input-brand-sub').value.trim();
    state.identity.brandName = document.getElementById('input-brand-name').value.trim();
    state.identity.email = document.getElementById('input-email').value.trim();
    state.identity.timezone = document.getElementById('input-timezone').value.trim();
    state.identity.tzLabel = document.getElementById('input-tz-label').value.trim();

    persist('Hero & identity saved');
  });

  // ------------------------------------------------------------------------
  // 5. Triad Editor
  // ------------------------------------------------------------------------
  function renderTriadEditor() {
    const wrap = document.getElementById('triad-editor-list');
    if (!wrap) return;
    wrap.innerHTML = state.triad
      .map(
        (pillar, idx) => `
        <div class="editor-card" data-triad-idx="${idx}">
          <span class="mono-label">${escapeHtml(pillar.num)} // ${escapeHtml(pillar.key)}</span>
          <div class="field-group">
            <label class="field-label">Kicker</label>
            <input type="text" class="field-input triad-in-kicker" value="${escapeHtml(pillar.kicker)}" />
          </div>
          <div class="field-group">
            <label class="field-label">Title</label>
            <input type="text" class="field-input triad-in-title" value="${escapeHtml(pillar.title)}" />
          </div>
          <div class="field-group">
            <label class="field-label">Description</label>
            <textarea class="field-input triad-in-desc" rows="3">${escapeHtml(pillar.description)}</textarea>
          </div>
          <div class="field-group">
            <label class="field-label">Tags (comma separated)</label>
            <input type="text" class="field-input triad-in-tags" value="${escapeHtml((pillar.tags || []).join(', '))}" />
          </div>
          <div class="field-group">
            <label class="field-label">Stage Caption</label>
            <input type="text" class="field-input triad-in-caption" value="${escapeHtml(pillar.caption || '')}" />
          </div>
        </div>
      `
      )
      .join('');
  }

  document.getElementById('save-triad-btn')?.addEventListener('click', () => {
    document.querySelectorAll('#triad-editor-list .editor-card').forEach((card) => {
      const idx = Number(card.dataset.triadIdx);
      const pillar = state.triad[idx];
      if (!pillar) return;
      pillar.kicker = card.querySelector('.triad-in-kicker').value.trim();
      pillar.title = card.querySelector('.triad-in-title').value.trim();
      pillar.description = card.querySelector('.triad-in-desc').value.trim();
      pillar.tags = card
        .querySelector('.triad-in-tags')
        .value.split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      pillar.caption = card.querySelector('.triad-in-caption').value.trim();
    });
    persist('Triad disciplines saved');
  });

  // ------------------------------------------------------------------------
  // 6. Footer & Socials Editor
  // ------------------------------------------------------------------------
  function renderFooterEditor() {
    document.getElementById('input-footer-prefix').value = state.footer.headlinePrefix;
    document.getElementById('input-footer-italic').value = state.footer.headlineItalic;
    document.getElementById('input-footer-copyright').value = state.footer.copyright;

    const list = document.getElementById('socials-editor-list');
    if (!list) return;
    list.innerHTML = state.footer.socials
      .map(
        (s, idx) => `
        <div class="social-row" data-social-idx="${idx}">
          <input type="text" class="field-input social-in-label" value="${escapeHtml(s.label)}" placeholder="Platform" />
          <input type="url" class="field-input social-in-url" value="${escapeHtml(s.url)}" placeholder="https://..." />
        </div>
      `
      )
      .join('');
  }

  document.getElementById('save-footer-btn')?.addEventListener('click', () => {
    state.footer.headlinePrefix = document.getElementById('input-footer-prefix').value.trim();
    state.footer.headlineItalic = document.getElementById('input-footer-italic').value.trim();
    state.footer.copyright = document.getElementById('input-footer-copyright').value.trim();

    state.footer.socials = Array.from(document.querySelectorAll('#socials-editor-list .social-row')).map((row) => ({
      label: row.querySelector('.social-in-label').value.trim(),
      url: row.querySelector('.social-in-url').value.trim(),
    }));

    persist('Footer & socials saved');
  });

  // ------------------------------------------------------------------------
  // 7. Publish & Sync (GitHub API + Export/Import + Passcode)
  // ------------------------------------------------------------------------
  const ghTokenInput = document.getElementById('gh-token');
  const savedGhToken = localStorage.getItem('tonyetaylor_gh_token');
  if (ghTokenInput && savedGhToken) ghTokenInput.value = savedGhToken;

  document.getElementById('publish-github-btn')?.addEventListener('click', async () => {
    const repo = document.getElementById('gh-repo').value.trim();
    const branch = document.getElementById('gh-branch').value.trim() || 'main';
    const token = ghTokenInput.value.trim();
    const message = document.getElementById('gh-message').value.trim() || 'chore: update portfolio content';
    const statusEl = document.getElementById('publish-status');

    if (!token) {
      statusEl.textContent = 'Please enter a GitHub Personal Access Token (repo scope).';
      return;
    }

    localStorage.setItem('tonyetaylor_gh_token', token);
    statusEl.textContent = 'Publishing portfolio-data.js to GitHub...';

    try {
      const apiUrl = `https://api.github.com/repos/${repo}/contents/portfolio-data.js`;
      let sha;

      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
        },
      });
      if (getRes.ok) {
        const meta = await getRes.json();
        sha = meta.sha;
      }

      const contentStr = STORE.buildExportScript(state);
      const encoded = btoa(unescape(encodeURIComponent(contentStr)));

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          content: encoded,
          branch,
          ...(sha ? { sha } : {}),
        }),
      });

      if (!putRes.ok) {
        const err = await putRes.json();
        throw new Error(err.message || `GitHub API returned ${putRes.status}`);
      }

      const result = await putRes.json();
      statusEl.textContent = `Published! Commit ${result.commit.sha.slice(0, 7)} pushed to ${branch}. Cloudflare Pages will rebuild automatically.`;
      showToast('Published to GitHub ✓');
    } catch (err) {
      statusEl.textContent = `Publish failed: ${err.message}`;
    }
  });

  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById('download-store-btn')?.addEventListener('click', () => {
    triggerDownload('portfolio-data.js', STORE.buildExportScript(state), 'application/javascript');
    showToast('Downloaded portfolio-data.js');
  });

  document.getElementById('export-json-btn')?.addEventListener('click', () => {
    triggerDownload('tonyetaylor-portfolio-backup.json', JSON.stringify(state, null, 2), 'application/json');
    showToast('Exported JSON backup');
  });

  document.getElementById('import-json-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = STORE.saveData(parsed);
        renderAll();
        showToast('Imported JSON backup ✓');
      } catch {
        showToast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-defaults-btn')?.addEventListener('click', () => {
    state = STORE.resetData();
    renderAll();
    showToast('Reset to default content');
  });

  document.getElementById('update-passcode-btn')?.addEventListener('click', () => {
    const newCode = document.getElementById('new-passcode-input').value;
    if (STORE.setPasscode(newCode)) {
      document.getElementById('new-passcode-input').value = '';
      showToast('Admin passcode updated ✓');
    } else {
      showToast('Passcode must be at least 4 characters');
    }
  });

  function renderAll() {
    updateTopbarStats();
    renderWorksList();
    renderHeroForm();
    renderTriadEditor();
    renderFooterEditor();
  }

  if (STORE.isAuthenticated()) {
    unlockStudio();
  }
})();
