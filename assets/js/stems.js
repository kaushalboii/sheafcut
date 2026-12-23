/* Sheafcut Florist — 45 Photorealistic Cutout Flower Stems & Dense Hand-Tied Bouquet Renderer */

(function (global) {
  'use strict';

  const STEMS = [
    // Core Bouquet Classics first
    { id: 'rose_blush', name: 'Blush rose', category: 'roses', price: 150, height: 0.95, layer: 'front', color: '#f5c2ca' },
    { id: 'ranunculus_pink', name: 'Pink ranunculus', category: 'seasonal', price: 145, height: 0.92, layer: 'front', color: '#ec92b2' },
    { id: 'peony_pink', name: 'Pink peony', category: 'roses', price: 220, height: 1.00, layer: 'mid', color: '#f1a7be' },
    { id: 'ranunculus_white', name: 'White ranunculus', category: 'seasonal', price: 140, height: 0.92, layer: 'mid', color: '#f7f3ea' },
    { id: 'eucalyptus_green', name: 'Eucalyptus', category: 'greens', price: 85, height: 1.12, layer: 'back', color: '#6b9180' },

    // Roses & Peonies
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
    if (wrap === 'vase_glass') {
      return {
        back: `<svg viewBox="0 0 300 280" aria-hidden="true">
          <ellipse cx="150" cy="96" rx="58" ry="11" fill="#d9ecee" fill-opacity="0.55" stroke="#a6c6ca" stroke-width="1.4"/>
        </svg>`,
        front: `<svg viewBox="0 0 300 250" aria-hidden="true">
          <defs>
            <linearGradient id="vg_${u}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(225,244,246,0.68)"/>
              <stop offset="30%" stop-color="rgba(248,254,255,0.22)"/>
              <stop offset="75%" stop-color="rgba(205,232,235,0.34)"/>
              <stop offset="100%" stop-color="rgba(180,214,218,0.62)"/>
            </linearGradient>
          </defs>
          <path d="M92 52 C86 108, 70 156, 84 218 C96 234, 204 234, 216 218 C230 156, 214 108, 208 52 Z" fill="url(#vg_${u})" stroke="rgba(130,170,176,0.75)" stroke-width="1.6"/>
          <path d="M83 128 C78 162, 78 194, 88 214 C102 226, 198 226, 212 214 C222 194, 222 162, 217 128 C184 136, 116 136, 83 128 Z" fill="rgba(162,212,216,0.36)"/>
          <ellipse cx="150" cy="52" rx="58" ry="10" fill="none" stroke="rgba(130,170,176,0.78)" stroke-width="1.8"/>
          <path d="M106 72 C99 120, 94 166, 104 206" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity="0.65" fill="none"/>
        </svg>`
      };
    }
    if (wrap === 'vase_ceramic') {
      const rib = ribbonColor || '#8f1d45';
      return {
        back: `<svg viewBox="0 0 300 280" aria-hidden="true">
          <ellipse cx="150" cy="94" rx="56" ry="11" fill="#dcd4c8" stroke="#bfb5a6" stroke-width="1.4"/>
        </svg>`,
        front: `<svg viewBox="0 0 300 250" aria-hidden="true">
          <defs>
            <linearGradient id="vc_${u}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#f7f4ee"/>
              <stop offset="55%" stop-color="#ece5da"/>
              <stop offset="100%" stop-color="#ded5c7"/>
            </linearGradient>
          </defs>
          <path d="M94 48 C90 102, 72 152, 86 218 C98 234, 202 234, 214 218 C228 152, 210 102, 206 48 Z" fill="url(#vc_${u})" stroke="#c9bfb0" stroke-width="1.5"/>
          <ellipse cx="150" cy="48" rx="56" ry="9.5" fill="#e5ddd0" stroke="#c7bdb0" stroke-width="1.5"/>
          <path d="M87 156 Q150 168 213 156" stroke="${rib}" stroke-width="4" opacity="0.45" fill="none"/>
        </svg>`
      };
    }

    const palettes = {
      wrap_ivory: { back: '#e7e0d2', back2: '#f3efe5', left: '#f7f3ea', right: '#ebe4d6', fold: '#ddd4c3', edge: '#cfc5b2', rib: ribbonColor || '#97a68d', ribDark: '#6f7e65', ribHi: '#b4c2aa' },
      wrap_kraft: { back: '#b99269', back2: '#cba67e', left: '#d8b48c', right: '#c79f75', fold: '#b2885d', edge: '#9d744a', rib: ribbonColor || '#7e1a3d', ribDark: '#5b102a', ribHi: '#a6335b' },
      wrap_berry: { back: '#5f102c', back2: '#781739', left: '#8f1d45', right: '#701334', fold: '#550d26', edge: '#46091e', rib: ribbonColor || '#ffdbe4', ribDark: '#d89fb0', ribHi: '#ffffff' },
      wrap_sage: { back: '#a9bda9', back2: '#bed0be', left: '#d5e2d4', right: '#c1d2c0', fold: '#adc1ac', edge: '#96ac95', rib: ribbonColor || '#8f1d45', ribDark: '#671230', ribHi: '#b43460' },
    };
    const p = palettes[wrap] || palettes.wrap_ivory;
    const rib = ribbonColor || p.rib;

    return {
      back: `<svg viewBox="0 0 320 300" aria-hidden="true">
        <path d="M18 82 C44 26, 98 10, 160 12 C222 10, 276 26, 302 82 L240 274 L160 294 L80 274 Z" fill="${p.back}" stroke="${p.edge}" stroke-width="1.2"/>
        <path d="M36 72 C72 24, 118 14, 160 18 C202 14, 248 24, 284 72 L230 264 L160 282 L90 264 Z" fill="${p.back2}" stroke="${p.edge}" stroke-width="1"/>
        <!-- Inner soft pleated collar -->
        <path d="M46 84 C95 62, 225 62, 274 84 L240 164 L80 164 Z" fill="${p.fold}" opacity="0.65"/>
      </svg>`,
      front: `<svg viewBox="0 0 320 260" aria-hidden="true">
        <defs>
          <linearGradient id="wl_${u}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${p.left}"/>
            <stop offset="65%" stop-color="${p.right}"/>
            <stop offset="100%" stop-color="${p.fold}"/>
          </linearGradient>
          <linearGradient id="wr_${u}" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.right}"/>
            <stop offset="100%" stop-color="${p.fold}"/>
          </linearGradient>
          <linearGradient id="rb_${u}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.ribHi}" stop-opacity="0.35"/>
            <stop offset="45%" stop-color="${rib}"/>
            <stop offset="100%" stop-color="${p.ribDark}"/>
          </linearGradient>
        </defs>
        <!-- Left & right layered florist wrap wings -->
        <path d="M18 32 C50 68, 102 104, 160 116 L142 210 L86 242 C58 178, 30 106, 18 32 Z" fill="url(#wl_${u})" stroke="${p.edge}" stroke-width="1.1"/>
        <path d="M302 32 C270 68, 218 104, 160 116 L178 210 L234 242 C262 178, 290 106, 302 32 Z" fill="url(#wr_${u})" stroke="${p.edge}" stroke-width="1.1"/>
        <!-- Front pleated overlap + soft bottom skirt -->
        <path d="M62 78 Q160 122 258 78 L206 238 Q160 252 114 238 Z" fill="url(#wl_${u})" fill-opacity="0.94" stroke="${p.edge}" stroke-width="1"/>
        <path d="M104 170 L216 170 L238 242 Q160 256 82 242 Z" fill="${p.right}" opacity="0.82"/>
        <path d="M68 92 Q116 130 144 166" stroke="${p.edge}" stroke-width="1.2" opacity="0.6" fill="none"/>
        <path d="M252 92 Q204 130 176 166" stroke="${p.edge}" stroke-width="1.2" opacity="0.6" fill="none"/>
        <!-- Satin ribbon collar + realistic draped bow -->
        <path d="M112 164 Q160 176 208 164 L204 177 Q160 189 116 177 Z" fill="${rib}"/>
        <path d="M154 170 C118 148, 96 184, 152 176 Z" fill="url(#rb_${u})" stroke="${p.ribDark}" stroke-width="0.6" stroke-opacity="0.4"/>
        <path d="M166 170 C202 148, 224 184, 168 176 Z" fill="url(#rb_${u})" stroke="${p.ribDark}" stroke-width="0.6" stroke-opacity="0.4"/>
        <path d="M154 176 C140 202, 126 226, 114 246 L132 249 C142 228, 151 204, 159 178 Z" fill="${rib}"/>
        <path d="M166 176 C180 202, 194 226, 206 246 L188 249 C178 228, 169 204, 161 178 Z" fill="${p.ribDark}" opacity="0.92"/>
        <ellipse cx="160" cy="173" rx="9" ry="7.5" fill="${rib}" stroke="${p.ribDark}" stroke-width="0.8" stroke-opacity="0.45"/>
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

    // Group into concentric florist dome tiers: back foliage/spikes -> mid blooms -> front focal dome
    const order = { back: 0, mid: 1, front: 2 };
    list.sort((a, b) => (order[a.layer] - order[b.layer]) || (rand() - 0.5));

    const n = list.length;
    const maxSpread = Math.min(34, 14 + n * 0.9) * (0.94 + fullness * 0.06);
    const stemEls = list.map((s, idx) => {
      const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1;
      const domeArc = Math.cos(t * 1.25);
      const layerSpread = s.layer === 'back' ? maxSpread * 1.12 : s.layer === 'mid' ? maxSpread * 0.92 : maxSpread * 0.72;
      const angle = (t * layerSpread) + (rand() - 0.5) * 9;
      const xShift = (t * 44) + (rand() - 0.5) * 18;
      // Tuck blooms tightly right into the upper rim of the wrap so it forms one cohesive lush bouquet
      const yLift = s.layer === 'back'
        ? -14 - domeArc * 16 - rand() * 12
        : s.layer === 'mid'
          ? 12 - domeArc * 18 + (rand() - 0.5) * 14
          : 30 - domeArc * 20 + (rand() - 0.5) * 16;
      const scale = (0.88 + s.height * 0.14) * (0.92 + rand() * 0.12) * fullness;
      const isLast = options.animateId === s.id && idx === list.length - 1;
      const clickAttr = interactive ? ` data-remove-stem="${s.id}" title="Tap to remove ${s.name}"` : '';
      return `<div class="bq-stem bq-layer-${s.layer}${isLast ? ' bq-pop' : ''}${interactive ? ' bq-clickable' : ''}"${clickAttr} style="--a:${angle.toFixed(1)}deg;--x:${xShift.toFixed(1)}px;--y:${yLift.toFixed(1)}px;--sc:${scale.toFixed(3)};--z:${10 + idx}">
        ${renderStemImg(s.id, { eager: true, sizes: '220px' })}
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
