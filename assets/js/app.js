/* Sheafcut Florist — Interactive App, 45+ Real-Flower Builder, Animations & Modals */
(function () {
  'use strict';

  const { STEMS, STEM_MAP, renderStemImg, renderStemThumbImg, renderBouquetHTML } = window.SheafcutStems;

  /* --- Currency Config ---------------------------------------------------------------------- */
  const CURRENCIES = {
    INR: { symbol: '₹', rate: 1, monthly: '₹819', yearly: '₹8,190', freeNote: '7 days free, then ₹819 a month.' },
    GBP: { symbol: '£', rate: 0.036, monthly: '£29', yearly: '£290', freeNote: '7 days free, then £29 a month.' },
    USD: { symbol: '$', rate: 0.045, monthly: '$35', yearly: '$350', freeNote: '7 days free, then $35 a month.' }
  };
  let activeCurrency = 'INR';

  function fmtMoney(inrAmount) {
    const c = CURRENCIES[activeCurrency];
    if (activeCurrency === 'INR') return `${c.symbol}${Math.round(inrAmount).toLocaleString('en-IN')}`;
    const val = Math.max(1, Math.round(inrAmount * c.rate * 2) / 2);
    return `${c.symbol}${Number.isInteger(val) ? val : val.toFixed(2)}`;
  }

  /* --- Populate Decorative Real-Flower Cutouts ---------------------------------------------- */
  function populateArt() {
    document.querySelectorAll('[data-stem]').forEach(el => {
      const id = el.getAttribute('data-stem');
      const eager = !!el.closest('.hb-hero');
      el.innerHTML = renderStemImg(id, { eager, sizes: '(min-width: 1000px) 220px, 140px' });
    });

    // Step 2 live bouquet preview
    const step2 = document.getElementById('step2-bouquet');
    if (step2) {
      step2.innerHTML = renderBouquetHTML({
        peony_pink: 2,
        rose_blush: 4,
        ranunculus_white: 3,
        eucalyptus_green: 3
      }, { wrap: 'wrap_ivory', seed: 108 });
    }

    // Card 6 studio backdrops with same bouquet
    const studioRecipe = {
      peony_coral: 2,
      rose_peach: 3,
      ranunculus_white: 2,
      cosmos_pink: 2,
      eucalyptus_green: 3
    };
    document.querySelectorAll('[data-studio-bq]').forEach(el => {
      el.innerHTML = renderBouquetHTML(studioRecipe, { wrap: 'wrap_ivory', seed: 77 });
    });

    // Footer 35-stem interactive pointer-reactive meadow
    const meadow = document.getElementById('ff-meadow');
    if (meadow) {
      const meadowDefs = [
        ['cosmos_white', 4, 72, 1, 6.2],
        ['rose_blush', 9, 58, 1, 8.1],
        ['lily_white', 15, 84, 1, 9.5],
        ['ranunculus_pink', 20, 56, 1, 7.2],
        ['hydrangea_blue', 25, 62, 1, 8.8],
        ['peony_white', 31, 66, 1, 6.6],
        ['rose_lilac', 37, 60, 1, 7.9],
        ['delphinium_blue', 43, 94, 1, 10.2],
        ['hydrangea_lilac', 49, 64, 1, 7.4],
        ['snapdragon_pink', 55, 92, 1, 6.8],
        ['peony_pink', 61, 64, 1, 8.4],
        ['cosmos_pink', 67, 74, 1, 9.1],
        ['eucalyptus_green', 72, 95, 1, 7.6],
        ['hydrangea_pink', 78, 62, 1, 8.6],
        ['lily_pink', 84, 74, 1, 6.9],
        ['tulip_pink', 90, 72, 1, 9.4],
        ['rose_peach', 95, 64, 1, 7.5],
        // Foreground stems crossing the big sheafcut mark
        ['eucalyptus_olive', 2, 96, 0, 9.8],
        ['peony_pink', 6, 40, 0, 7.8],
        ['ranunculus_white', 12, 26, 0, 6.5],
        ['rose_blush', 18, 52, 0, 8.2],
        ['eucalyptus_emerald', 24, 76, 0, 9.0],
        ['sunflower_gold', 29, 44, 0, 6.7],
        ['dahlia_peach', 34, 46, 0, 7.9],
        ['peony_coral', 40, 32, 0, 8.5],
        ['rose_red', 46, 38, 0, 7.1],
        ['tulip_orange', 52, 42, 0, 8.7],
        ['cosmos_pink', 58, 34, 0, 6.4],
        ['peony_white', 64, 30, 0, 9.2],
        ['ranunculus_orange', 70, 44, 0, 7.3],
        ['delphinium_lilac', 76, 86, 0, 8.3],
        ['rose_peach', 82, 29, 0, 6.8],
        ['hydrangea_pink', 88, 42, 0, 9.1],
        ['cosmos_berry', 93, 38, 0, 7.6],
        ['delphinium_blue', 98, 88, 0, 10.0]
      ];
      meadowDefs.forEach(([id, x, h, back, s], i) => {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'ff-stem' + (back ? ' is-back' : '');
        imgWrap.style.cssText = `--x:${x}%;--h:${h}%;--i:${i};--s:${s}s`;
        imgWrap.innerHTML = renderStemImg(id, { thumb: !back ? false : true, sizes: '180px' });
        meadow.appendChild(imgWrap);
      });
    }
  }

  /* --- Live Interactive Bouquet Builder (45 Real Stems) ------------------------------------- */
  const PRESETS = {
    blush: {
      name: 'Blush',
      wrap: 'wrap_ivory',
      ribbon: '#8f1d45',
      seed: 4242,
      stems: { peony_pink: 2, rose_blush: 4, ranunculus_white: 3, hydrangea_pink: 1, eucalyptus_green: 3 }
    },
    sunset: {
      name: 'Sunset',
      wrap: 'wrap_kraft',
      ribbon: '#6e1335',
      seed: 2026,
      stems: { peony_coral: 2, rose_peach: 4, ranunculus_orange: 3, tulip_orange: 2, dahlia_peach: 2, eucalyptus_olive: 3 }
    },
    meadow: {
      name: 'Meadow',
      wrap: 'vase_glass',
      ribbon: '#1f6b48',
      seed: 8811,
      stems: { delphinium_blue: 2, cosmos_pink: 3, snapdragon_pink: 2, ranunculus_pink: 2, hydrangea_blue: 1, eucalyptus_emerald: 3 }
    },
    sunny: {
      name: 'Sunflower',
      wrap: 'wrap_kraft',
      ribbon: '#d45a28',
      seed: 5511,
      stems: { sunflower_gold: 3, rose_yellow: 3, dahlia_gold: 2, tulip_yellow: 2, eucalyptus_olive: 3 }
    },
    ivory: {
      name: 'White',
      wrap: 'wrap_berry',
      ribbon: '#ffdbe4',
      seed: 9012,
      stems: { peony_white: 3, ranunculus_white: 3, lily_white: 2, hydrangea_white: 1, eucalyptus_green: 3 }
    }
  };

  const WRAPS = [
    { id: 'wrap_ivory', label: 'Ivory wrap', swatch: '#f5efe5', fee: 120 },
    { id: 'wrap_kraft', label: 'Kraft paper', swatch: '#d6b28b', fee: 80 },
    { id: 'wrap_berry', label: 'Berry silk', swatch: '#8f1d45', fee: 180 },
    { id: 'wrap_sage', label: 'Sage linen', swatch: '#c5d6c4', fee: 140 },
    { id: 'vase_glass', label: 'Glass vase', swatch: '#b9d8da', fee: 450 },
    { id: 'vase_ceramic', label: 'Ceramic vase', swatch: '#e5ddd0', fee: 550 }
  ];

  const RIBBONS = [
    { color: '#8f1d45', label: 'Berry' },
    { color: '#161412', label: 'Charcoal' },
    { color: '#d87093', label: 'Rose' },
    { color: '#1f6b48', label: 'Forest' },
    { color: '#d48c46', label: 'Honey' },
    { color: '#f3ece4', label: 'Ivory' }
  ];

  const CATEGORIES = [
    ['all', 'All (45)'],
    ['roses', 'Roses & Peonies'],
    ['seasonal', 'Ranunculus & Tulips'],
    ['spikes', 'Lilies & Spikes'],
    ['statement', 'Sunflowers & Dahlias'],
    ['greens', 'Greens']
  ];

  const builderState = {
    preset: 'blush',
    wrap: PRESETS.blush.wrap,
    ribbon: PRESETS.blush.ribbon,
    fullness: 1.0,
    seed: PRESETS.blush.seed,
    category: 'all',
    search: '',
    recipe: { ...PRESETS.blush.stems },
    lastAdded: null
  };

  function getTotalStems() {
    return Object.values(builderState.recipe).reduce((a, b) => a + b, 0);
  }
  function getTotalINR() {
    let sum = 0;
    Object.entries(builderState.recipe).forEach(([id, qty]) => {
      if (STEM_MAP[id]) sum += STEM_MAP[id].price * qty;
    });
    const w = WRAPS.find(x => x.id === builderState.wrap);
    return sum + (sum > 0 && w ? w.fee : 0);
  }

  function getFilteredStems() {
    const q = builderState.search.trim().toLowerCase();
    return STEMS.filter(s => {
      const catOk = builderState.category === 'all' || s.category === builderState.category;
      const qOk = !q || s.name.toLowerCase().includes(q) || s.category.includes(q);
      return catOk && qOk;
    });
  }

  function renderStemCardsHTML(filtered) {
    const totalStems = getTotalStems();
    if (filtered.length === 0) {
      return `<p style="grid-column:1/-1;text-align:center;color:var(--ink-3);font-size:13px;padding:18px 0">No flowers match "${builderState.search}".</p>`;
    }
    return filtered.map(s => {
      const qty = builderState.recipe[s.id] || 0;
      return `
        <div class="bld-stem-card${qty > 0 ? ' has-qty' : ''}">
          <div class="bld-stem-top">
            <div class="bld-thumb">${renderStemThumbImg(s.id)}</div>
            <div class="bld-meta">
              <strong title="${s.name}">${s.name}</strong>
              <span><i class="bld-dot" style="background:${s.color}"></i>${fmtMoney(s.price)}</span>
            </div>
          </div>
          <div class="bld-stepper">
            <button type="button" data-dec="${s.id}" ${qty === 0 ? 'disabled' : ''} aria-label="Remove ${s.name}">−</button>
            <span>${qty}</span>
            <button type="button" class="bld-add" data-inc="${s.id}" ${totalStems >= 30 ? 'disabled' : ''} aria-label="Add ${s.name}">+</button>
          </div>
        </div>`;
    }).join('');
  }

  function renderBuilderUI() {
    const mount = document.getElementById('live-builder');
    if (!mount) return;
    const totalStems = getTotalStems();
    const totalINR = getTotalINR();
    const filtered = getFilteredStems();

    const activeSearch = mount.querySelector('.bld-search') === document.activeElement;
    const caret = activeSearch ? mount.querySelector('.bld-search').selectionStart : null;

    mount.innerHTML = `
      <div class="bld-app">
        <div class="bld-topbar">
          <div class="bld-shop"><span>sheafcut</span> <small style="font-weight:500;color:var(--ink-3)">studio</small></div>
          <div class="bld-top-btns">
            <button type="button" class="bld-icon-btn bld-expand-btn" data-bld-action="expand" title="Open full studio">Expand ↗</button>
            <button type="button" class="bld-icon-btn" data-bld-action="shuffle" title="Randomize">Shuffle</button>
            <button type="button" class="bld-icon-btn" data-bld-action="clear" title="Clear">Clear</button>
          </div>
        </div>
        <div class="bld-canvas">
          <div class="bld-presets">
            ${Object.entries(PRESETS).map(([k, p]) =>
              `<button type="button" class="bld-preset-btn${builderState.preset === k ? ' on' : ''}" data-preset="${k}">${p.name}</button>`
            ).join('')}
          </div>
          <span class="bld-badge-count">${totalStems} stem${totalStems === 1 ? '' : 's'}</span>
          ${renderBouquetHTML(builderState.recipe, {
            wrap: builderState.wrap,
            ribbonColor: builderState.ribbon,
            fullness: builderState.fullness,
            seed: builderState.seed,
            animateId: builderState.lastAdded
          })}
        </div>
        <div class="bld-wraps" aria-label="Choose wrap or vase">
          ${WRAPS.map(w => `
            <button type="button" class="bld-wrap-btn${builderState.wrap === w.id ? ' on' : ''}" data-wrap="${w.id}">
              <i style="background:${w.swatch}"></i>${w.label}
            </button>
          `).join('')}
        </div>
        <div class="bld-search-row">
          <input type="search" class="bld-search" placeholder="Search 45+ stems (peony, lily, sunflower…)" value="${builderState.search.replace(/"/g, '&quot;')}" aria-label="Search flower stems" />
        </div>
        <div class="bld-cats" aria-label="Filter stems">
          ${CATEGORIES.map(([id, label]) =>
            `<button type="button" class="bld-cat${builderState.category === id ? ' on' : ''}" data-cat="${id}">${label}</button>`
          ).join('')}
        </div>
        <div class="bld-list">${renderStemCardsHTML(filtered)}</div>
        <div class="bld-foot">
          <div class="bld-price">
            <small>${totalStems < 5 && totalStems > 0 ? 'Min 5 recommended' : 'Guide total'}</small>
            <strong>${fmtMoney(totalINR)}</strong>
          </div>
          <button type="button" class="bld-order-btn" data-bld-action="request" ${totalStems === 0 ? 'disabled' : ''}>Request bouquet</button>
        </div>
      </div>`;
    builderState.lastAdded = null;

    if (activeSearch) {
      const inp = mount.querySelector('.bld-search');
      if (inp) {
        inp.focus();
        if (caret !== null) inp.setSelectionRange(caret, caret);
      }
    }

    // Also refresh expanded studio modal if currently open
    if (document.getElementById('studio-customizer-root')) {
      renderExpandedStudio();
    }
  }

  function handleBuilderAction(btn) {
    if (btn.dataset.preset) {
      const p = PRESETS[btn.dataset.preset];
      builderState.preset = btn.dataset.preset;
      builderState.wrap = p.wrap;
      builderState.ribbon = p.ribbon;
      builderState.seed = p.seed;
      builderState.recipe = { ...p.stems };
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.wrap) {
      builderState.wrap = btn.dataset.wrap;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.ribbon) {
      builderState.ribbon = btn.dataset.ribbon;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.fullness) {
      builderState.fullness = Number(btn.dataset.fullness);
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.cat) {
      builderState.category = btn.dataset.cat;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.inc) {
      if (getTotalStems() >= 30) return true;
      const id = btn.dataset.inc;
      builderState.recipe[id] = (builderState.recipe[id] || 0) + 1;
      builderState.preset = null;
      builderState.lastAdded = id;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.dec) {
      const id = btn.dataset.dec;
      const next = Math.max(0, (builderState.recipe[id] || 0) - 1);
      if (next === 0) delete builderState.recipe[id];
      else builderState.recipe[id] = next;
      builderState.preset = null;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.bldAction === 'shuffle') {
      builderState.seed = Math.floor(Math.random() * 90000) + 100;
      const picks = {};
      const pool = [...STEMS].sort(() => Math.random() - 0.5).slice(0, 6);
      pool.forEach(s => { picks[s.id] = 1 + Math.floor(Math.random() * 3); });
      builderState.recipe = picks;
      builderState.preset = null;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.bldAction === 'clear') {
      builderState.recipe = {};
      builderState.preset = null;
      renderBuilderUI();
      return true;
    }
    if (btn.dataset.bldAction === 'expand') {
      openExpandedStudioModal();
      return true;
    }
    if (btn.dataset.bldAction === 'request') {
      openRecipeModal();
      return true;
    }
    return false;
  }

  function bindBuilderEvents() {
    const mount = document.getElementById('live-builder');
    if (!mount) return;
    mount.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (btn) handleBuilderAction(btn);
    });
    mount.addEventListener('input', e => {
      if (e.target.classList.contains('bld-search')) {
        builderState.search = e.target.value;
        const listEl = mount.querySelector('.bld-list');
        if (listEl) listEl.innerHTML = renderStemCardsHTML(getFilteredStems());
      }
    });
  }

  /* --- Expanded Full-Screen Bouquet Studio Modal -------------------------------------------- */
  function renderExpandedStudio() {
    const root = document.getElementById('studio-customizer-root');
    if (!root) return;
    const totalStems = getTotalStems();
    const totalINR = getTotalINR();
    const filtered = getFilteredStems();

    const activeSearch = root.querySelector('.bld-search') === document.activeElement;
    const caret = activeSearch ? root.querySelector('.bld-search').selectionStart : null;

    root.innerHTML = `
      <div class="studio-modal-grid">
        <div class="studio-left">
          <div class="studio-canvas-big">
            <span class="bld-badge-count">${totalStems} / 30 stems</span>
            ${renderBouquetHTML(builderState.recipe, {
              wrap: builderState.wrap,
              ribbonColor: builderState.ribbon,
              fullness: builderState.fullness,
              seed: builderState.seed,
              animateId: builderState.lastAdded
            })}
          </div>
          <div class="studio-controls-box">
            <div class="studio-ctrl-row">
              <span>Presets</span>
              ${Object.entries(PRESETS).map(([k, p]) =>
                `<button type="button" class="bld-preset-btn${builderState.preset === k ? ' on' : ''}" data-preset="${k}">${p.name}</button>`
              ).join('')}
              <button type="button" class="bld-icon-btn" data-bld-action="shuffle">Shuffle</button>
              <button type="button" class="bld-icon-btn" data-bld-action="clear">Clear</button>
            </div>
            <div class="studio-ctrl-row">
              <span>Wrap or Vase</span>
              ${WRAPS.map(w => `
                <button type="button" class="bld-wrap-btn${builderState.wrap === w.id ? ' on' : ''}" data-wrap="${w.id}">
                  <i style="background:${w.swatch}"></i>${w.label}
                </button>`).join('')}
            </div>
            <div class="studio-ctrl-row">
              <span>Ribbon & Accent Color</span>
              ${RIBBONS.map(r => `
                <button type="button" class="rib-dot${builderState.ribbon === r.color ? ' on' : ''}" data-ribbon="${r.color}" style="background:${r.color}" title="${r.label}" aria-label="${r.label} ribbon"></button>`).join('')}
            </div>
            <div class="studio-ctrl-row">
              <span>Bouquet Style</span>
              ${[['0.90', 'Compact'], ['1.0', 'Classic'], ['1.12', 'Lush']].map(([val, lbl]) => `
                <button type="button" class="bld-cat${Math.abs(builderState.fullness - Number(val)) < 0.02 ? ' on' : ''}" data-fullness="${val}">${lbl}</button>`).join('')}
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div class="bld-price">
              <small>Custom bouquet total</small>
              <strong>${fmtMoney(totalINR)}</strong>
            </div>
            <button type="button" class="btn btn-start btn-small" data-bld-action="request" ${totalStems === 0 ? 'disabled' : ''}>Send recipe to florist</button>
          </div>
        </div>

        <div class="studio-right">
          <input type="search" class="bld-search" placeholder="Search 45+ flower types & colors (e.g. peony, sunflower, white, lilac…)" value="${builderState.search.replace(/"/g, '&quot;')}" aria-label="Search flower stems in studio" />
          <div class="bld-cats">
            ${CATEGORIES.map(([id, label]) =>
              `<button type="button" class="bld-cat${builderState.category === id ? ' on' : ''}" data-cat="${id}">${label}</button>`
            ).join('')}
          </div>
          <div class="bld-list">${renderStemCardsHTML(filtered)}</div>
        </div>
      </div>`;

    if (activeSearch) {
      const inp = root.querySelector('.bld-search');
      if (inp) {
        inp.focus();
        if (caret !== null) inp.setSelectionRange(caret, caret);
      }
    }
  }

  function openExpandedStudioModal() {
    openModal(`
      <h2>Custom Bouquet Studio</h2>
      <p class="modal-sub">Mix and match all 45 flower varieties, petal colors, wraps, vases, ribbon shades, and fullness.</p>
      <div id="studio-customizer-root"></div>
    `, true);
    renderExpandedStudio();
    const root = document.getElementById('studio-customizer-root');
    root?.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (btn) handleBuilderAction(btn);
    });
    root?.addEventListener('input', e => {
      if (e.target.classList.contains('bld-search')) {
        builderState.search = e.target.value;
        const listEl = root.querySelector('.bld-list');
        if (listEl) listEl.innerHTML = renderStemCardsHTML(getFilteredStems());
      }
    });
  }

  /* --- Currency Toggle ---------------------------------------------------------------------- */
  function syncCurrencyUI() {
    const c = CURRENCIES[activeCurrency];
    document.querySelectorAll('[data-price-monthly]').forEach(el => { el.textContent = c.monthly; });
    document.querySelectorAll('[data-price-yearly]').forEach(el => { el.textContent = c.yearly; });
    document.querySelectorAll('[data-price-note]').forEach(el => { el.textContent = c.freeNote; });
    document.querySelectorAll('.currency-switch button').forEach(b => {
      b.classList.toggle('on', b.dataset.currency === activeCurrency);
    });
    renderBuilderUI();
    updateCalculator();
  }

  document.querySelectorAll('.currency-switch button').forEach(b => {
    b.addEventListener('click', () => {
      activeCurrency = b.dataset.currency;
      syncCurrencyUI();
    });
  });

  /* --- Interactive Demo Cards --------------------------------------------------------------- */
  const rcpStatus = document.getElementById('rcp-demo-status');
  document.getElementById('rcp-demo-accept')?.addEventListener('click', () => {
    if (!rcpStatus) return;
    rcpStatus.textContent = 'Accepted · Ready to make';
    rcpStatus.className = 'is-accepted';
  });
  document.getElementById('rcp-demo-decline')?.addEventListener('click', () => {
    if (!rcpStatus) return;
    rcpStatus.textContent = 'Declined · Customer not charged';
    rcpStatus.className = 'is-declined';
  });

  document.querySelectorAll('.mc-dates span').forEach(sp => {
    sp.addEventListener('click', () => {
      document.querySelectorAll('.mc-dates span').forEach(x => x.classList.remove('on'));
      sp.classList.add('on');
    });
  });

  document.querySelectorAll('.mr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const done = btn.classList.toggle('done');
      btn.textContent = done ? 'Delivered ✓' : 'Deliver';
    });
  });

  const studioStage = document.getElementById('studio-stage');
  const studioLabel = document.getElementById('studio-label');
  const bgNames = { window: 'Window light', putty: 'Warm putty', sage: 'Soft sage', linen: 'Blush linen' };
  document.querySelectorAll('.ms-thumbs button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!studioStage) return;
      const key = btn.dataset.bg;
      studioStage.classList.add('is-manual');
      studioStage.querySelectorAll('.ms-bg').forEach(bg => {
        bg.classList.toggle('is-active', bg.dataset.bg === key);
      });
      document.querySelectorAll('.ms-thumbs button').forEach(b => b.classList.toggle('on', b === btn));
      if (studioLabel) studioLabel.textContent = bgNames[key] || 'Studio photo';
    });
  });

  /* --- Modals ------------------------------------------------------------------------------- */
  const backdrop = document.getElementById('modal-backdrop');
  const modalBody = document.getElementById('modal-body');
  const modalCard = document.getElementById('modal-card');

  function openModal(html, wide) {
    if (!backdrop || !modalBody || !modalCard) return;
    modalCard.classList.toggle('modal-wide', !!wide);
    modalBody.innerHTML = html;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }
  backdrop?.addEventListener('click', e => {
    if (e.target === backdrop || e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeModal();
  });

  function openSignupModal() {
    const c = CURRENCIES[activeCurrency];
    openModal(`
      <h2>Start your 7-day free shop</h2>
      <p class="modal-sub">No card required. Your bouquet builder starts with 45+ flower stems ready to adjust in 5 minutes.</p>
      <form class="modal-form" id="signup-form">
        <label>Shop name <input required type="text" placeholder="e.g. Meadow & Stem Florists" /></label>
        <label>Work email <input required type="email" placeholder="you@yourshop.florist" /></label>
        <label>Your city <input required type="text" placeholder="e.g. Bengaluru / London / New York" /></label>
        <button type="submit" class="btn btn-start btn-big">Create my free shop</button>
        <p style="font-size:13.5px;color:var(--ink-3);text-align:center">Then ${c.monthly}/month after opening. Zero commission. Cancel anytime.</p>
      </form>
      <div id="signup-ok" class="modal-success" hidden></div>
    `);
    document.getElementById('signup-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const ok = document.getElementById('signup-ok');
      const name = e.target.querySelector('input').value.trim();
      ok.hidden = false;
      ok.textContent = `Demo ready! In production, your shop "${name}" would launch on ${name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourshop'}.sheafcut.florist with the bouquet builder enabled.`;
      e.target.querySelector('button').textContent = 'Shop drafted ✓';
    });
  }

  function openSigninModal() {
    openModal(`
      <h2>Sign in to sheafcut</h2>
      <p class="modal-sub">Manage your orders, daily delivery round, and live flower stem stock.</p>
      <form class="modal-form" id="signin-form">
        <label>Email address <input required type="email" placeholder="you@yourshop.florist" /></label>
        <label>One-time code or password <input required type="password" placeholder="••••••••" /></label>
        <button type="submit" class="btn btn-start">Sign in</button>
      </form>
      <div id="signin-ok" class="modal-success" hidden></div>
    `);
    document.getElementById('signin-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const ok = document.getElementById('signin-ok');
      ok.hidden = false;
      ok.textContent = 'This is the live interactive showcase for sheafcut.florist — backend authentication connects when you deploy the dashboard.';
    });
  }

  function openEmbedModal() {
    const snippet = `<iframe src="https://sheafcut.florist/embed/builder?wrap=ivory&currency=${activeCurrency}" width="100%" height="720" style="border:0;border-radius:16px" title="Sheafcut Bouquet Builder"></iframe>`;
    openModal(`
      <h2>Add the builder to your existing site</h2>
      <p class="modal-sub">Drop one line into Shopify, WooCommerce, Squarespace, or Webflow — matches your colors and sends every custom recipe straight to your inbox.</p>
      <pre class="embed-code" id="embed-pre">${snippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
      <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-start btn-small" id="copy-embed">Copy embed code</button>
        <button type="button" class="btn btn-quiet btn-small" data-open="signup">Start free trial</button>
      </div>
    `);
    document.getElementById('copy-embed')?.addEventListener('click', async btnEv => {
      try {
        await navigator.clipboard.writeText(snippet);
        btnEv.target.textContent = 'Copied ✓';
      } catch {
        btnEv.target.textContent = 'Select & copy above';
      }
    });
  }

  const DESIGNS = [
    { name: 'Putty', cat: 'Minimal', bg: '#ebe6de', fg: '#2b2723', note: 'Warm stone serif' },
    { name: 'Berry House', cat: 'Editorial', bg: '#8f1d45', fg: '#fff', note: 'Bold studio accent' },
    { name: 'Sage Room', cat: 'Natural', bg: '#d6e2d5', fg: '#1e3320', note: 'Soft botanical tones' },
    { name: 'Nocturne', cat: 'Modern', bg: '#1d1917', fg: '#f6ede2', note: 'Dark luxury blooms' },
    { name: 'Blush Note', cat: 'Romantic', bg: '#ffe4ec', fg: '#54142b', note: 'Soft wedding focus' },
    { name: 'Linen Press', cat: 'Minimal', bg: '#f8f5ee', fg: '#3d342b', note: 'Clean daily bouquets' },
    { name: 'Terracotta', cat: 'Natural', bg: '#d68265', fg: '#fff8f2', note: 'Sun-baked warmth' },
    { name: 'Meadowline', cat: 'Romantic', bg: '#f1f5ec', fg: '#2d4528', note: 'Garden-gathered style' },
    { name: 'Gallery', cat: 'Editorial', bg: '#ffffff', fg: '#161412', note: 'Full-bleed photography' },
    { name: 'Plum Shop', cat: 'Modern', bg: '#4d1b35', fg: '#ffdbe4', note: 'Rich evening palette' },
    { name: 'Chalk', cat: 'Minimal', bg: '#efebe4', fg: '#24201c', note: 'Tactile paper look' },
    { name: 'Marigold', cat: 'Natural', bg: '#fae5c0', fg: '#59330c', note: 'Cheerful local shop' }
  ];

  function openDesignsModal() {
    const cats = ['All', 'Minimal', 'Editorial', 'Natural', 'Romantic', 'Modern'];
    const renderGrid = cat => {
      const items = cat === 'All' ? DESIGNS : DESIGNS.filter(d => d.cat === cat);
      return items.map(d => `
        <div class="dz-item">
          <div class="dz-preview" style="background:${d.bg};color:${d.fg}">
            <b>${d.name}</b>
            <span>${d.note}</span>
          </div>
          <div class="dz-meta">
            <strong>${d.name}</strong>
            <small>${d.cat}</small>
          </div>
        </div>`).join('');
    };
    openModal(`
      <h2>Ready-made florist designs</h2>
      <p class="modal-sub">Every theme ships with the bouquet builder, postcode checkout, wedding enquiry forms, and delivery dates built in. Switch anytime without losing products.</p>
      <div class="dz-chips" id="dz-filter-bar">
        ${cats.map(c => `<button type="button" class="dz-chip${c === 'All' ? ' on' : ''}" data-dz-cat="${c}">${c}</button>`).join('')}
      </div>
      <div class="dz-grid" id="dz-grid">${renderGrid('All')}</div>
    `, true);
    document.getElementById('dz-filter-bar')?.addEventListener('click', e => {
      const b = e.target.closest('button[data-dz-cat]');
      if (!b) return;
      document.querySelectorAll('#dz-filter-bar .dz-chip').forEach(x => x.classList.toggle('on', x === b));
      document.getElementById('dz-grid').innerHTML = renderGrid(b.dataset.dzCat);
    });
  }

  function updateCalculator() {
    const out = document.getElementById('calc-result');
    if (!out) return;
    const stems = Number(document.getElementById('calc-stems')?.value || 15);
    const wholesale = Number(document.getElementById('calc-cost')?.value || 55);
    const markup = Number(document.getElementById('calc-markup')?.value || 3);
    const wrap = Number(document.getElementById('calc-wrap')?.value || 120);
    const retail = stems * wholesale * markup + wrap;
    out.textContent = fmtMoney(retail);
  }

  function openCalculatorModal() {
    openModal(`
      <h2>Bouquet price calculator</h2>
      <p class="modal-sub">Estimate a healthy florist retail price using standard stem markup plus wrap & labour.</p>
      <div class="modal-form">
        <div class="calc-grid">
          <label>Stem count <input id="calc-stems" type="number" min="3" max="100" value="15" /></label>
          <label>Avg wholesale / stem (₹) <input id="calc-cost" type="number" min="5" value="55" /></label>
          <label>Markup multiplier <input id="calc-markup" type="number" step="0.1" min="1.5" max="6" value="3.0" /></label>
          <label>Wrap / vase & card (₹) <input id="calc-wrap" type="number" min="0" value="120" /></label>
        </div>
        <div class="calc-out">
          <span>Suggested selling price</span>
          <strong id="calc-result">₹0</strong>
        </div>
      </div>
    `);
    ['calc-stems', 'calc-cost', 'calc-markup', 'calc-wrap'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateCalculator);
    });
    updateCalculator();
  }

  function openRecipeModal() {
    const wrapObj = WRAPS.find(w => w.id === builderState.wrap) || WRAPS[0];
    const items = Object.entries(builderState.recipe)
      .filter(([, q]) => q > 0)
      .map(([id, q]) => `<li><span>${STEM_MAP[id].name}</span><b>× ${q} (${fmtMoney(STEM_MAP[id].price * q)})</b></li>`)
      .join('');
    openModal(`
      <h2>Send bouquet request</h2>
      <p class="modal-sub">Your florist receives this exact recipe. You’re only charged once they accept and confirm stock.</p>
      <ul class="rcp-modal-list">
        ${items}
        <li><span>${wrapObj.label}</span><b>${fmtMoney(wrapObj.fee)}</b></li>
      </ul>
      <div class="rcp-modal-total"><span>Total guide price</span><span>${fmtMoney(getTotalINR())}</span></div>
      <form class="modal-form" id="recipe-send-form">
        <label>Delivery date <input required type="date" /></label>
        <label>Handwritten card message <textarea rows="2" placeholder="Happy birthday! Hope these brighten your week."></textarea></label>
        <button type="submit" class="btn btn-start">Send recipe to florist</button>
      </form>
      <div id="recipe-ok" class="modal-success" hidden></div>
    `);
    document.getElementById('recipe-send-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const ok = document.getElementById('recipe-ok');
      ok.hidden = false;
      ok.textContent = 'Request sent! On sheafcut.florist, the florist can now tap Accept to confirm stems and collect payment or cash on delivery.';
      e.target.querySelector('button').textContent = 'Sent ✓';
    });
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open]');
    if (!t) return;
    e.preventDefault();
    const kind = t.dataset.open;
    if (kind === 'signup') openSignupModal();
    else if (kind === 'signin') openSigninModal();
    else if (kind === 'designs') openDesignsModal();
    else if (kind === 'embed') openEmbedModal();
    else if (kind === 'calculator') openCalculatorModal();
    else if (kind === 'studio') openExpandedStudioModal();
  });

  /* --- Scroll Reveal, Parallax & Interactive Meadow ----------------------------------------- */
  function initMotion() {
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

    const rvs = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window) || reduce) {
      rvs.forEach(el => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver(es => {
        es.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      rvs.forEach(el => io.observe(el));
    }

    const hero = document.querySelector('.hb-hero');
    if (hero && 'IntersectionObserver' in window) {
      root.classList.add('in-hero');
      new IntersectionObserver(es => {
        root.classList.toggle('in-hero', es[0].isIntersecting);
      }, { rootMargin: '-120px 0px 0px 0px' }).observe(hero);
    }

    const bar = document.querySelector('.hb-sticky');
    const cta = document.querySelector('.hb-cta');
    const fin = document.querySelector('.final');
    if (bar && cta && 'IntersectionObserver' in window) {
      let past = false, end = false;
      const sync = () => { bar.hidden = !(past && !end); };
      new IntersectionObserver(es => {
        past = !es[0].isIntersecting && es[0].boundingClientRect.top < 0;
        sync();
      }).observe(cta);
      if (fin) {
        new IntersectionObserver(es => {
          end = es[0].isIntersecting || es[0].boundingClientRect.top < 0;
          sync();
        }).observe(fin);
      }
    }

    if (reduce) return;
    root.classList.add('motion');

    if (hero && fine) {
      let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
      const tick = () => {
        x += (tx - x) * 0.09;
        y += (ty - y) * 0.09;
        hero.style.setProperty('--px', x.toFixed(4));
        hero.style.setProperty('--py', y.toFixed(4));
        raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
      };
      const aim = (a, b) => { tx = a; ty = b; if (!raf) raf = requestAnimationFrame(tick); };
      hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        aim((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      });
      hero.addEventListener('pointerleave', () => aim(0, 0));
    }

    const finalStems = document.querySelector('.final-stems');
    let pending = 0;
    const onScroll = () => {
      pending = 0;
      if (!finalStems) return;
      const r = finalStems.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const mid = innerHeight / 2;
      finalStems.style.setProperty('--drift', ((r.top + r.height / 2 - mid) * -0.07).toFixed(1) + 'px');
    };
    addEventListener('scroll', () => { if (!pending) pending = requestAnimationFrame(onScroll); }, { passive: true });
    onScroll();

    const meadow = document.getElementById('ff-meadow');
    if (meadow) {
      new IntersectionObserver((es, obs) => {
        if (es[0].isIntersecting) {
          meadow.classList.add('is-in');
          obs.disconnect();
        }
      }, { threshold: 0.16 }).observe(meadow);

      if (fine) {
        let centres = [];
        const stems = Array.from(meadow.querySelectorAll('.ff-stem'));
        const measure = () => {
          centres = stems.map(s => {
            const r = s.getBoundingClientRect();
            return r.left + r.width / 2;
          });
        };
        meadow.addEventListener('pointerenter', measure);
        meadow.addEventListener('pointermove', e => {
          if (!centres.length) measure();
          stems.forEach((s, i) => {
            const dx = centres[i] - e.clientX;
            const bend = Math.abs(dx) < 170 ? (dx < 0 ? -1 : 1) * (1 - Math.abs(dx) / 170) * 16 : 0;
            s.style.setProperty('--push', bend.toFixed(2) + 'deg');
          });
        });
        meadow.addEventListener('pointerleave', () => {
          stems.forEach(s => s.style.setProperty('--push', '0deg'));
          centres = [];
        });
      }
    }
  }

  /* --- Pause Animations Toggle -------------------------------------------------------------- */
  function initMotionToggle() {
    const root = document.documentElement;
    const btn = document.querySelector('.motion-toggle');
    if (!btn) return;
    const sync = () => {
      const still = root.classList.contains('still');
      btn.setAttribute('aria-pressed', still ? 'true' : 'false');
      btn.querySelector('span').textContent = still ? 'Resume animations' : 'Pause animations';
    };
    btn.addEventListener('click', () => {
      const still = !root.classList.contains('still');
      root.classList.toggle('still', still);
      try {
        if (still) sessionStorage.setItem('sheafcut-still', '1');
        else sessionStorage.removeItem('sheafcut-still');
      } catch (e) {}
      sync();
    });
    sync();
  }

  /* --- Floating AI Helper Chat -------------------------------------------------------------- */
  function initHelperChat() {
    const launch = document.getElementById('bh-launch');
    const panel = document.getElementById('bh-panel');
    const closeBtn = document.getElementById('bh-close');
    const log = document.getElementById('bh-log');
    const form = document.getElementById('bh-form');
    const input = document.getElementById('bh-input');
    if (!launch || !panel || !log || !form || !input) return;

    const getAnswer = q => {
      const t = q.toLowerCase();
      const c = CURRENCIES[activeCurrency];
      if (t.includes('cost') || t.includes('price') || t.includes('much') || t.includes('commission')) {
        return `Sheafcut is ${c.monthly} a month (or ${c.yearly} a year — two months free) after 7 free days from when your shop opens. We never take commission on your flower sales.`;
      }
      if (t.includes('domain') || t.includes('address') || t.includes('website') || t.includes('shopify')) {
        return `Yes! You can point your own domain straight at sheafcut.florist, use a free yourshop.sheafcut.florist address, or drop just the bouquet builder onto Shopify or WooCommerce.`;
      }
      if (t.includes('pay') || t.includes('cash') || t.includes('card') || t.includes('stripe')) {
        return `Cash on delivery works from day one. You can also offer bank transfer, pay in shop, or direct card payments paid straight to your own bank account.`;
      }
      if (t.includes('flower') || t.includes('stem') || t.includes('out') || t.includes('custom')) {
        return `Choose from 45+ photorealistic stems across peonies, roses, ranunculus, tulips, hydrangeas, sunflowers, dahlias, lilies, spikes, and greens — toggle any stem on/off anytime.`;
      }
      if (t.includes('cancel') || t.includes('contract')) {
        return `There’s no contract or setup fee. Pay month to month, cancel anytime, and export all your orders and customer records first.`;
      }
      return `Great question! Most details are in the FAQ below, or you can reach us at hello@sheafcut.florist — or ask about pricing, domains, payments, or stem customization.`;
    };

    const appendMsg = (text, who) => {
      const div = document.createElement('div');
      div.className = `bh-msg bh-msg-${who}`;
      div.textContent = text;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    };

    const reply = q => {
      appendMsg(q, 'you');
      const think = document.createElement('div');
      think.className = 'bh-thinking';
      think.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(think);
      log.scrollTop = log.scrollHeight;
      setTimeout(() => {
        think.remove();
        appendMsg(getAnswer(q), 'ai');
      }, 420);
    };

    launch.addEventListener('click', () => {
      panel.hidden = false;
      input.focus();
    });
    closeBtn?.addEventListener('click', () => { panel.hidden = true; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      reply(val);
    });
    log.addEventListener('click', e => {
      const chip = e.target.closest('.bh-chip');
      if (chip) reply(chip.textContent.trim());
    });
  }

  /* --- Language Selector -------------------------------------------------------------------- */
  document.querySelectorAll('.foot-lang button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.foot-lang button').forEach(b => b.removeAttribute('aria-current'));
      btn.setAttribute('aria-current', 'true');
      const label = document.getElementById('lang-label');
      if (label) label.textContent = btn.textContent;
      btn.closest('details').open = false;
    });
  });

  /* --- Boot --------------------------------------------------------------------------------- */
  populateArt();
  bindBuilderEvents();
  renderBuilderUI();
  initMotionToggle();
  initMotion();
  initHelperChat();
})();
