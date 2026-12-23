/* Sheafcut Florist — 45 Photorealistic Cutout Flower Stems & Lush Domed Bouquet Renderer */

(function (global) {
  'use strict';

  const STEMS = [
    // Roses & Peonies
    { id: 'rose_blush', name: 'Blush rose', category: 'roses', price: 150, height: 0.95, layer: 'front', color: '#f5c2ca' },
    { id: 'peony_pink', name: 'Pink peony', category: 'roses', price: 220, height: 1.00, layer: 'front', color: '#f1a7be' },
    { id: 'ranunculus_pink', name: 'Pink ranunculus', category: 'seasonal', price: 145, height: 0.91, layer: 'front', color: '#ec92b2' },
    { id: 'ranunculus_white', name: 'White ranunculus', category: 'seasonal', price: 140, height: 0.91, layer: 'front', color: '#f7f3ea' },
    { id: 'eucalyptus_green', name: 'Eucalyptus', category: 'greens', price: 85, height: 1.10, layer: 'back', color: '#6b9180' },

    { id: 'peony_coral', name: 'Coral peony', category: 'roses', price: 240, height: 0.98, layer: 'front', color: '#ea7e68' },
    { id: 'peony_berry', name: 'Berry peony', category: 'roses', price: 250, height: 0.98, layer: 'front', color: '#a8224c' },
    { id: 'peony_white', name: 'Ivory peony', category: 'roses', price: 230, height: 0.99, layer: 'front', color: '#f3ece4' },

    { id: 'rose_red', name: 'Velvet red rose', category: 'roses', price: 170, height: 0.95, layer: 'front', color: '#9e1c36' },
    { id: 'rose_peach', name: 'Peach rose', category: 'roses', price: 160, height: 0.95, layer: 'front', color: '#f4a37d' },
    { id: 'rose_yellow', name: 'Golden rose', category: 'roses', price: 155, height: 0.94, layer: 'front', color: '#f4cf58' },
    { id: 'rose_lilac', name: 'Lilac rose', category: 'roses', price: 165, height: 0.94, layer: 'mid', color: '#c49cd4' },
    { id: 'rose_white', name: 'Ivory rose', category: 'roses', price: 155, height: 0.95, layer: 'front', color: '#f4efe8' },

    // Seasonal Blooms (Ranunculus, Tulips, Hydrangeas)
    { id: 'ranunculus_orange', name: 'Apricot ranunculus', category: 'seasonal', price: 145, height: 0.91, layer: 'front', color: '#f28b4c' },
    { id: 'ranunculus_yellow', name: 'Butter ranunculus', category: 'seasonal', price: 145, height: 0.90, layer: 'front', color: '#f6d65b' },
    { id: 'ranunculus_berry', name: 'Plum ranunculus', category: 'seasonal', price: 155, height: 0.90, layer: 'mid', color: '#99224e' },

    { id: 'tulip_pink', name: 'Rose tulip', category: 'seasonal', price: 125, height: 0.93, layer: 'mid', color: '#ec82a6' },
    { id: 'tulip_orange', name: 'Sunset tulip', category: 'seasonal', price: 130, height: 0.93, layer: 'mid', color: '#ef7638' },
    { id: 'tulip_yellow', name: 'Sunny tulip', category: 'seasonal', price: 125, height: 0.92, layer: 'mid', color: '#f4cb42' },
    { id: 'tulip_purple', name: 'Velvet tulip', category: 'seasonal', price: 135, height: 0.92, layer: 'mid', color: '#7a3c96' },
    { id: 'tulip_white', name: 'Snow tulip', category: 'seasonal', price: 125, height: 0.93, layer: 'mid', color: '#f6f4ef' },

    { id: 'hydrangea_blue', name: 'Sky hydrangea', category: 'seasonal', price: 260, height: 0.90, layer: 'mid', color: '#8ab0e6' },
    { id: 'hydrangea_pink', name: 'Blush hydrangea', category: 'seasonal', price: 260, height: 0.90, layer: 'mid', color: '#eb9fc0' },
    { id: 'hydrangea_lilac', name: 'Lilac hydrangea', category: 'seasonal', price: 270, height: 0.90, layer: 'mid', color: '#b492e0' },
    { id: 'hydrangea_white', name: 'Cream hydrangea', category: 'seasonal', price: 255, height: 0.90, layer: 'mid', color: '#f2f3ea' },

    // Tall Spikes & Lilies
    { id: 'delphinium_blue', name: 'Blue delphinium', category: 'spikes', price: 165, height: 1.14, layer: 'back', color: '#5d84d1' },
    { id: 'delphinium_lilac', name: 'Lilac delphinium', category: 'spikes', price: 170, height: 1.14, layer: 'back', color: '#a57fd6' },
    { id: 'delphinium_white', name: 'White delphinium', category: 'spikes', price: 165, height: 1.14, layer: 'back', color: '#f3f5f8' },

    { id: 'snapdragon_pink', name: 'Pink snapdragon', category: 'spikes', price: 135, height: 1.12, layer: 'back', color: '#e4719c' },
    { id: 'snapdragon_apricot', name: 'Apricot snapdragon', category: 'spikes', price: 135, height: 1.12, layer: 'back', color: '#f29568' },
    { id: 'snapdragon_white', name: 'Ivory snapdragon', category: 'spikes', price: 135, height: 1.12, layer: 'back', color: '#f6f3eb' },

    { id: 'lily_white', name: 'White lily', category: 'spikes', price: 210, height: 1.04, layer: 'back', color: '#f8f6f2' },
    { id: 'lily_pink', name: 'Stargazer lily', category: 'spikes', price: 225, height: 1.04, layer: 'back', color: '#e57aa4' },
    { id: 'lily_apricot', name: 'Apricot lily', category: 'spikes', price: 220, height: 1.04, layer: 'back', color: '#f1a079' },

    // Sunflowers, Dahlias & Cosmos
    { id: 'sunflower_gold', name: 'Golden sunflower', category: 'statement', price: 150, height: 1.02, layer: 'front', color: '#f4bd28' },
    { id: 'sunflower_rust', name: 'Autumn sunflower', category: 'statement', price: 160, height: 1.02, layer: 'front', color: '#d45a28' },

    { id: 'dahlia_peach', name: 'Peach dahlia', category: 'statement', price: 190, height: 0.96, layer: 'front', color: '#ee946e' },
    { id: 'dahlia_burgundy', name: 'Burgundy dahlia', category: 'statement', price: 205, height: 0.96, layer: 'front', color: '#7e1e36' },
    { id: 'dahlia_gold', name: 'Amber dahlia', category: 'statement', price: 195, height: 0.96, layer: 'front', color: '#e8a435' },
    { id: 'dahlia_blush', name: 'Blush dahlia', category: 'statement', price: 190, height: 0.96, layer: 'front', color: '#f3b7c6' },

    { id: 'cosmos_pink', name: 'Pink cosmos', category: 'statement', price: 95, height: 1.05, layer: 'mid', color: '#e97ca9' },
    { id: 'cosmos_white', name: 'White cosmos', category: 'statement', price: 95, height: 1.05, layer: 'mid', color: '#f7f5f0' },
    { id: 'cosmos_berry', name: 'Chocolate cosmos', category: 'statement', price: 110, height: 1.05, layer: 'mid', color: '#9a2750' },

    // Foliage & Greens
    { id: 'eucalyptus_olive', name: 'Olive foliage', category: 'greens', price: 85, height: 1.10, layer: 'back', color: '#798e59' },
    { id: 'eucalyptus_emerald', name: 'Emerald foliage', category: 'greens', price: 90, height: 1.10, layer: 'back', color: '#457d58' },
  ];

  const STEM_MAP = Object.fromEntries(STEMS.map(s => [s.id, s]));

  function renderStemImg(id, opts) {
    const o = opts || {};
    const thumb = o.thumb === true;
    const src = `./assets/stems/${id}${thumb ? '_thumb' : ''}.webp`;
    const srcset = `./assets/stems/${id}_thumb.webp 200w, ./assets/stems/${id}.webp 540w`;
    const sizes = o.sizes || '(min-width: 1000px) 220px, 140px';
    const cls = o.className ? ` class="${o.className}"` : '';
    const style = o.style ? ` style="${o.style}"` : '';
    const loading = o.eager ? '' : ' loading="lazy"';
    const alt = o.alt !== undefined ? o.alt : '';
    return `<img${cls} src="${src}" srcset="${srcset}" sizes="${sizes}" alt="${alt}" width="540" height="900"${loading} decoding="async"${style}/>`;
  }

  function renderStemThumbImg(id) {
    const s = STEM_MAP[id];
    const alt = s ? s.name : '';
    return `<img src="./assets/stems/${id}_head.webp" alt="${alt}" width="160" height="160" loading="lazy" decoding="async"/>`;
  }

  function mulberry32(a) {
    return function () {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let wrapUid = 0;
  function getWrapSVG(wrap, ribbonColor) {
    wrapUid += 1;
    const u = wrapUid;
    const isVase = wrap === 'vase_glass' || wrap === 'vase_ceramic';
    if (wrap === 'vase_glass') {
      return {
        back: `<svg viewBox="0 0 280 260" aria-hidden="true">
          <ellipse cx="140" cy="84" rx="56" ry="11" fill="#d9ecee" fill-opacity="0.55" stroke="#a6c6ca" stroke-width="1.4"/>
        </svg>`,
        front: `<svg viewBox="0 0 280 220" aria-hidden="true">
          <defs>
            <linearGradient id="vg_${u}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(225,244,246,0.65)"/>
              <stop offset="30%" stop-color="rgba(248,254,255,0.22)"/>
              <stop offset="75%" stop-color="rgba(205,232,235,0.34)"/>
              <stop offset="100%" stop-color="rgba(180,214,218,0.62)"/>
            </linearGradient>
          </defs>
          <path d="M84 44 C78 96, 62 140, 76 196 C88 212, 192 212, 204 196 C218 140, 202 96, 196 44 Z" fill="url(#vg_${u})" stroke="rgba(130,170,176,0.75)" stroke-width="1.6"/>
          <path d="M75 112 C70 144, 70 174, 80 194 C94 206, 186 206, 200 194 C210 174, 210 144, 205 112 C174 120, 106 120, 75 112 Z" fill="rgba(162,212,216,0.36)"/>
          <ellipse cx="140" cy="44" rx="56" ry="10" fill="none" stroke="rgba(130,170,176,0.78)" stroke-width="1.8"/>
          <path d="M98 62 C91 108, 86 150, 96 188" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity="0.65" fill="none"/>
          <path d="M180 68 C184 106, 188 138, 182 176" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.45" fill="none"/>
        </svg>`
      };
    }
    if (wrap === 'vase_ceramic') {
      const rib = ribbonColor || '#8f1d45';
      return {
        back: `<svg viewBox="0 0 280 260" aria-hidden="true">
          <ellipse cx="140" cy="82" rx="54" ry="11" fill="#dcd4c8" stroke="#bfb5a6" stroke-width="1.4"/>
        </svg>`,
        front: `<svg viewBox="0 0 280 220" aria-hidden="true">
          <defs>
            <linearGradient id="vc_${u}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#f7f4ee"/>
              <stop offset="55%" stop-color="#ece5da"/>
              <stop offset="100%" stop-color="#ded5c7"/>
            </linearGradient>
          </defs>
          <path d="M86 40 C82 90, 64 136, 78 196 C90 212, 190 212, 202 196 C216 136, 198 90, 194 40 Z" fill="url(#vc_${u})" stroke="#c9bfb0" stroke-width="1.5"/>
          <ellipse cx="140" cy="40" rx="54" ry="9.5" fill="#e5ddd0" stroke="#c7bdb0" stroke-width="1.5"/>
          <path d="M79 144 Q140 155 201 144" stroke="${rib}" stroke-width="4" opacity="0.45" fill="none"/>
        </svg>`
      };
    }

    const palettes = {
      wrap_ivory: { back: '#ebe5d9', back2: '#f4f0e7', left: '#f8f5ed', right: '#ede7db', fold: '#e0d8c8', edge: '#d5cbb9', rib: ribbonColor || '#93a189', ribDark: '#6f7e65' },
      wrap_kraft: { back: '#b99269', back2: '#cba67e', left: '#d8b48c', right: '#c79f75', fold: '#b2885d', edge: '#9d744a', rib: ribbonColor || '#7e1a3d', ribDark: '#5b102a' },
      wrap_berry: { back: '#5f102c', back2: '#781739', left: '#8f1d45', right: '#701334', fold: '#550d26', edge: '#46091e', rib: ribbonColor || '#ffdbe4', ribDark: '#e9b2c1' },
      wrap_sage: { back: '#a9bda9', back2: '#bed0be', left: '#d5e2d4', right: '#c1d2c0', fold: '#adc1ac', edge: '#96ac95', rib: ribbonColor || '#8f1d45', ribDark: '#671230' },
    };
    const p = palettes[wrap] || palettes.wrap_ivory;
    const rib = ribbonColor || p.rib;

    return {
      back: `<svg viewBox="0 0 300 280" aria-hidden="true">
        <path d="M18 68 C42 22, 92 8, 150 10 C208 8, 258 22, 282 68 L224 252 L150 274 L76 252 Z" fill="${p.back}" stroke="${p.edge}" stroke-width="1.2"/>
        <path d="M32 58 C66 18, 114 10, 150 14 C186 10, 234 18, 268 58 L216 246 L150 264 L84 246 Z" fill="${p.back2}" stroke="${p.edge}" stroke-width="1"/>
      </svg>`,
      front: `<svg viewBox="0 0 300 240" aria-hidden="true">
        <defs>
          <linearGradient id="wl_${u}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${p.left}"/>
            <stop offset="100%" stop-color="${p.fold}"/>
          </linearGradient>
          <linearGradient id="wr_${u}" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.right}"/>
            <stop offset="100%" stop-color="${p.fold}"/>
          </linearGradient>
        </defs>
        <!-- Left & right diagonal soft paper wrap wings -->
        <path d="M18 28 C46 58, 96 92, 150 106 L132 192 L82 224 C56 164, 30 98, 18 28 Z" fill="url(#wl_${u})" stroke="${p.edge}" stroke-width="1.1"/>
        <path d="M282 28 C254 58, 204 92, 150 106 L168 192 L218 224 C244 164, 270 98, 282 28 Z" fill="url(#wr_${u})" stroke="${p.edge}" stroke-width="1.1"/>
        <!-- Center wrap overlap & bottom flare -->
        <path d="M62 72 Q150 116 238 72 L192 222 Q150 234 108 222 Z" fill="${p.left}" fill-opacity="0.92" stroke="${p.edge}" stroke-width="1"/>
        <path d="M98 158 L202 158 L224 226 Q150 238 76 226 Z" fill="${p.right}" opacity="0.72"/>
        <!-- Soft crease folds -->
        <path d="M64 88 Q112 126 138 156" stroke="${p.edge}" stroke-width="1.2" opacity="0.65" fill="none"/>
        <path d="M236 88 Q188 126 162 156" stroke="${p.edge}" stroke-width="1.2" opacity="0.65" fill="none"/>
        <!-- Satin ribbon tie & bow -->
        <path d="M104 156 Q150 167 196 156 L193 168 Q150 179 107 168 Z" fill="${rib}"/>
        <path d="M145 162 C112 142, 92 174, 142 167 Z" fill="${rib}" stroke="${p.ribDark}" stroke-width="0.6" stroke-opacity="0.35"/>
        <path d="M155 162 C188 142, 208 174, 158 167 Z" fill="${rib}" stroke="${p.ribDark}" stroke-width="0.6" stroke-opacity="0.35"/>
        <path d="M145 167 C132 192, 118 214, 108 232 L124 234 C132 214, 142 192, 149 169 Z" fill="${rib}" opacity="0.92"/>
        <path d="M155 167 C168 192, 182 214, 192 232 L176 234 C168 214, 158 192, 151 169 Z" fill="${rib}" opacity="0.86"/>
        <ellipse cx="150" cy="164" rx="8" ry="7" fill="${rib}" stroke="${p.ribDark}" stroke-width="0.8" stroke-opacity="0.4"/>
      </svg>`
    };
  }

  function renderBouquetHTML(recipe, opts) {
    const options = opts || {};
    const wrap = options.wrap || 'wrap_ivory';
    const seed = options.seed || 4242;
    const fullness = options.fullness || 1.0;
    const interactive = options.interactive === true;
    const rand = mulberry32(seed);

    const list = [];
    Object.entries(recipe).forEach(([id, qty]) => {
      const s = STEM_MAP[id];
      if (!s || qty <= 0) return;
      for (let i = 0; i < qty; i++) list.push(s);
    });

    if (list.length === 0) {
      return `<div class="bq-empty">Tap any flower below to start building</div>`;
    }

    // Group into lush concentric dome layers: back (greens & spikes), mid (fillers/secondary), front (focal blooms)
    const order = { back: 0, mid: 1, front: 2 };
    list.sort((a, b) => (order[a.layer] - order[b.layer]) || (rand() - 0.5));

    const n = list.length;
    const maxSpread = Math.min(36, 14 + n * 1.1) * (0.92 + fullness * 0.08);
    const stemEls = list.map((s, idx) => {
      const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1;
      // Golden-spiral vertical arc so stems form a rounded bouquet dome rather than a flat fan
      const domeArc = Math.cos(t * 1.25);
      const layerSpread = s.layer === 'back' ? maxSpread * 1.12 : s.layer === 'mid' ? maxSpread * 0.92 : maxSpread * 0.72;
      const angle = (t * layerSpread) + (rand() - 0.5) * 10;
      const xShift = (t * 42) + (rand() - 0.5) * 18;
      const yLift = s.layer === 'back'
        ? -24 - domeArc * 20 - rand() * 14
        : s.layer === 'mid'
          ? -12 - domeArc * 18 - rand() * 12
          : 6 - domeArc * 22 + (rand() - 0.5) * 14;
      const scale = (0.86 + s.height * 0.14) * (0.92 + rand() * 0.12) * fullness;
      const isLast = options.animateId === s.id && idx === list.length - 1;
      const clickAttr = interactive ? ` data-remove-stem="${s.id}" title="Tap to remove ${s.name}"` : '';
      return `<div class="bq-stem bq-layer-${s.layer}${isLast ? ' bq-pop' : ''}${interactive ? ' bq-clickable' : ''}"${clickAttr} style="--a:${angle.toFixed(1)}deg;--x:${xShift.toFixed(1)}px;--y:${yLift.toFixed(1)}px;--sc:${scale.toFixed(3)};--z:${10 + idx}">
        ${renderStemImg(s.id, { eager: true, sizes: '200px' })}
      </div>`;
    }).join('');

    const chosen = getWrapSVG(wrap, options.ribbonColor);
    const isVase = wrap === 'vase_glass' || wrap === 'vase_ceramic';
    return `
      <div class="bq-stage${isVase ? ' is-vase' : ''}" data-wrap="${wrap}">
        <div class="bq-shadow" aria-hidden="true"></div>
        <div class="bq-wrap-back-layer">${chosen.back}</div>
        <div class="bq-stems">${stemEls}</div>
        <div class="bq-wrap-front-layer">${chosen.front}</div>
      </div>`;
  }

  global.SheafcutStems = {
    STEMS,
    STEM_MAP,
    renderStemImg,
    renderStemThumbImg,
    renderBouquetHTML
  };
})(window);
