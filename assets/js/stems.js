/* Sheafcut Florist — 45 Photorealistic Cutout Flower Stems & Layered Bouquet Renderer */

(function (global) {
  'use strict';

  const STEMS = [
    // Roses & Peonies
    { id: 'peony_pink', name: 'Pink Peony', category: 'roses', price: 220, height: 1.00, layer: 'front', color: '#f1a7be' },
    { id: 'peony_coral', name: 'Coral Peony', category: 'roses', price: 240, height: 0.98, layer: 'front', color: '#ea7e68' },
    { id: 'peony_berry', name: 'Berry Peony', category: 'roses', price: 250, height: 0.98, layer: 'front', color: '#a8224c' },
    { id: 'peony_white', name: 'Ivory Peony', category: 'roses', price: 230, height: 0.99, layer: 'front', color: '#f3ece4' },

    { id: 'rose_blush', name: 'Blush Rose', category: 'roses', price: 150, height: 0.95, layer: 'front', color: '#f5c2ca' },
    { id: 'rose_red', name: 'Velvet Red Rose', category: 'roses', price: 170, height: 0.95, layer: 'front', color: '#9e1c36' },
    { id: 'rose_peach', name: 'Peach Rose', category: 'roses', price: 160, height: 0.95, layer: 'front', color: '#f4a37d' },
    { id: 'rose_yellow', name: 'Golden Rose', category: 'roses', price: 155, height: 0.94, layer: 'front', color: '#f4cf58' },
    { id: 'rose_lilac', name: 'Lilac Rose', category: 'roses', price: 165, height: 0.94, layer: 'mid', color: '#c49cd4' },
    { id: 'rose_white', name: 'Ivory Rose', category: 'roses', price: 155, height: 0.95, layer: 'front', color: '#f4efe8' },

    // Seasonal Blooms (Ranunculus, Tulips, Hydrangeas)
    { id: 'ranunculus_white', name: 'White Ranunculus', category: 'seasonal', price: 140, height: 0.91, layer: 'front', color: '#f7f3ea' },
    { id: 'ranunculus_pink', name: 'Pink Ranunculus', category: 'seasonal', price: 145, height: 0.91, layer: 'front', color: '#ec92b2' },
    { id: 'ranunculus_orange', name: 'Apricot Ranunculus', category: 'seasonal', price: 145, height: 0.91, layer: 'front', color: '#f28b4c' },
    { id: 'ranunculus_yellow', name: 'Butter Ranunculus', category: 'seasonal', price: 145, height: 0.90, layer: 'front', color: '#f6d65b' },
    { id: 'ranunculus_berry', name: 'Plum Ranunculus', category: 'seasonal', price: 155, height: 0.90, layer: 'mid', color: '#99224e' },

    { id: 'tulip_pink', name: 'Rose Tulip', category: 'seasonal', price: 125, height: 0.93, layer: 'mid', color: '#ec82a6' },
    { id: 'tulip_orange', name: 'Sunset Tulip', category: 'seasonal', price: 130, height: 0.93, layer: 'mid', color: '#ef7638' },
    { id: 'tulip_yellow', name: 'Sunny Tulip', category: 'seasonal', price: 125, height: 0.92, layer: 'mid', color: '#f4cb42' },
    { id: 'tulip_purple', name: 'Velvet Tulip', category: 'seasonal', price: 135, height: 0.92, layer: 'mid', color: '#7a3c96' },
    { id: 'tulip_white', name: 'Snow Tulip', category: 'seasonal', price: 125, height: 0.93, layer: 'mid', color: '#f6f4ef' },

    { id: 'hydrangea_blue', name: 'Sky Hydrangea', category: 'seasonal', price: 260, height: 0.87, layer: 'mid', color: '#8ab0e6' },
    { id: 'hydrangea_pink', name: 'Blush Hydrangea', category: 'seasonal', price: 260, height: 0.87, layer: 'mid', color: '#eb9fc0' },
    { id: 'hydrangea_lilac', name: 'Lilac Hydrangea', category: 'seasonal', price: 270, height: 0.87, layer: 'mid', color: '#b492e0' },
    { id: 'hydrangea_white', name: 'Cream Hydrangea', category: 'seasonal', price: 255, height: 0.87, layer: 'mid', color: '#f2f3ea' },

    // Tall Spikes & Lilies
    { id: 'delphinium_blue', name: 'Blue Delphinium', category: 'spikes', price: 165, height: 1.12, layer: 'back', color: '#5d84d1' },
    { id: 'delphinium_lilac', name: 'Lilac Delphinium', category: 'spikes', price: 170, height: 1.12, layer: 'back', color: '#a57fd6' },
    { id: 'delphinium_white', name: 'White Delphinium', category: 'spikes', price: 165, height: 1.12, layer: 'back', color: '#f3f5f8' },

    { id: 'snapdragon_pink', name: 'Pink Snapdragon', category: 'spikes', price: 135, height: 1.09, layer: 'back', color: '#e4719c' },
    { id: 'snapdragon_apricot', name: 'Apricot Snapdragon', category: 'spikes', price: 135, height: 1.09, layer: 'back', color: '#f29568' },
    { id: 'snapdragon_white', name: 'Ivory Snapdragon', category: 'spikes', price: 135, height: 1.09, layer: 'back', color: '#f6f3eb' },

    { id: 'lily_white', name: 'White Oriental Lily', category: 'spikes', price: 210, height: 1.04, layer: 'back', color: '#f8f6f2' },
    { id: 'lily_pink', name: 'Stargazer Lily', category: 'spikes', price: 225, height: 1.04, layer: 'back', color: '#e57aa4' },
    { id: 'lily_apricot', name: 'Apricot Lily', category: 'spikes', price: 220, height: 1.04, layer: 'back', color: '#f1a079' },

    // Sunflowers, Dahlias & Cosmos
    { id: 'sunflower_gold', name: 'Golden Sunflower', category: 'statement', price: 150, height: 1.00, layer: 'front', color: '#f4bd28' },
    { id: 'sunflower_rust', name: 'Autumn Sunflower', category: 'statement', price: 160, height: 1.00, layer: 'front', color: '#d45a28' },

    { id: 'dahlia_peach', name: 'Peach Dahlia', category: 'statement', price: 190, height: 0.95, layer: 'front', color: '#ee946e' },
    { id: 'dahlia_burgundy', name: 'Burgundy Dahlia', category: 'statement', price: 205, height: 0.95, layer: 'front', color: '#7e1e36' },
    { id: 'dahlia_gold', name: 'Amber Dahlia', category: 'statement', price: 195, height: 0.95, layer: 'front', color: '#e8a435' },
    { id: 'dahlia_blush', name: 'Blush Dahlia', category: 'statement', price: 190, height: 0.95, layer: 'front', color: '#f3b7c6' },

    { id: 'cosmos_pink', name: 'Pink Cosmos', category: 'statement', price: 95, height: 1.04, layer: 'mid', color: '#e97ca9' },
    { id: 'cosmos_white', name: 'White Cosmos', category: 'statement', price: 95, height: 1.04, layer: 'mid', color: '#f7f5f0' },
    { id: 'cosmos_berry', name: 'Chocolate Cosmos', category: 'statement', price: 110, height: 1.04, layer: 'mid', color: '#9a2750' },

    // Foliage & Greens
    { id: 'eucalyptus_green', name: 'Silver Eucalyptus', category: 'greens', price: 85, height: 1.08, layer: 'back', color: '#6b9180' },
    { id: 'eucalyptus_olive', name: 'Olive-Tone Foliage', category: 'greens', price: 85, height: 1.08, layer: 'back', color: '#798e59' },
    { id: 'eucalyptus_emerald', name: 'Emerald Foliage', category: 'greens', price: 90, height: 1.08, layer: 'back', color: '#457d58' },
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

  function getWrapSVG(wrap, ribbonColor) {
    const rib = ribbonColor || '#8f1d45';
    const wraps = {
      wrap_ivory: {
        back: `<svg viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#efe9df" stroke="#d8cfc1" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#f9f6f0" stroke="#ddd5c8" stroke-width="1.2"/>
        </svg>`,
        front: `<svg viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#fbf9f4" stroke="#ded6c9" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#f1ebe1" opacity="0.72"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#e9e2d6" opacity="0.62"/>
          <path d="M80 120 Q130 132 180 120" stroke="${rib}" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M126 125 C106 112, 96 136, 124 128 C100 140, 108 158, 126 134" fill="${rib}"/>
          <path d="M134 125 C154 112, 164 136, 136 128 C160 140, 152 158, 134 134" fill="${rib}" opacity="0.88"/>
          <circle cx="130" cy="127" r="6" fill="${rib}"/>
        </svg>`
      },
      wrap_kraft: {
        back: `<svg viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#c7a078" stroke="#a67f58" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#d9b792" stroke="#b38c64" stroke-width="1.2"/>
        </svg>`,
        front: `<svg viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#d6b28b" stroke="#ad865e" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#c49b71" opacity="0.65"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#b78d63" opacity="0.58"/>
          <path d="M80 120 Q130 132 180 120" stroke="${rib}" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M126 126 C106 116, 102 136, 126 129" fill="none" stroke="${rib}" stroke-width="4" stroke-linecap="round"/>
          <path d="M134 126 C154 116, 158 136, 134 129" fill="none" stroke="${rib}" stroke-width="4" stroke-linecap="round"/>
          <path d="M126 128 L112 154 M134 128 L148 152" stroke="${rib}" stroke-width="3.6" stroke-linecap="round"/>
        </svg>`
      },
      wrap_berry: {
        back: `<svg viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#6e1335" stroke="#530d27" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#8f1d45" stroke="#62122f" stroke-width="1.2"/>
        </svg>`,
        front: `<svg viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#8f1d45" stroke="#5e102c" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#6e1335" opacity="0.62"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#520c26" opacity="0.52"/>
          <path d="M80 120 Q130 132 180 120" stroke="#ffdbe4" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M126 125 C106 112, 96 136, 124 128 C100 140, 108 158, 126 134" fill="#ffdbe4"/>
          <path d="M134 125 C154 112, 164 136, 136 128 C160 140, 152 158, 134 134" fill="#f5c0ce"/>
          <circle cx="130" cy="127" r="6" fill="#fff1f4"/>
        </svg>`
      },
      wrap_sage: {
        back: `<svg viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#b8cab8" stroke="#99af99" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#cfdecf" stroke="#a6bba6" stroke-width="1.2"/>
        </svg>`,
        front: `<svg viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#d8e4d7" stroke="#b0c3af" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#c3d4c2" opacity="0.72"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#b3c6b2" opacity="0.62"/>
          <path d="M80 120 Q130 132 180 120" stroke="${rib}" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M126 125 C106 112, 96 136, 124 128 C100 140, 108 158, 126 134" fill="${rib}"/>
          <path d="M134 125 C154 112, 164 136, 136 128 C160 140, 152 158, 134 134" fill="${rib}" opacity="0.88"/>
          <circle cx="130" cy="127" r="6" fill="${rib}"/>
        </svg>`
      },
      vase_glass: {
        back: `<svg viewBox="0 0 260 220" aria-hidden="true">
          <ellipse cx="130" cy="70" rx="58" ry="12" fill="#d9e8e8" fill-opacity="0.45" stroke="#b6cbcb" stroke-width="1.2"/>
        </svg>`,
        front: `<svg viewBox="0 0 260 190" aria-hidden="true">
          <path d="M74 42 C66 86, 54 118, 66 172 C74 184, 186 184, 194 172 C206 118, 194 86, 186 42 Z" fill="rgba(220,238,238,0.44)" stroke="rgba(140,174,174,0.68)" stroke-width="1.8"/>
          <path d="M67 104 C62 128, 62 152, 70 169 C80 179, 180 179, 190 169 C198 152, 198 128, 193 104 C166 110, 94 110, 67 104 Z" fill="rgba(165,212,216,0.38)"/>
          <ellipse cx="130" cy="42" rx="56" ry="10" fill="none" stroke="rgba(140,174,174,0.72)" stroke-width="2"/>
          <path d="M88 58 C82 95, 76 128, 86 164" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.6" fill="none"/>
          <path d="M170 66 C174 96, 178 122, 172 152" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.45" fill="none"/>
        </svg>`
      },
      vase_ceramic: {
        back: `<svg viewBox="0 0 260 220" aria-hidden="true">
          <ellipse cx="130" cy="64" rx="52" ry="11" fill="#ded7cd" stroke="#c3b9ab" stroke-width="1.4"/>
        </svg>`,
        front: `<svg viewBox="0 0 260 190" aria-hidden="true">
          <path d="M78 36 C74 80, 56 118, 68 172 C78 186, 182 186, 192 172 C204 118, 186 80, 182 36 Z" fill="#f3efe8" stroke="#cfc6b8" stroke-width="1.6"/>
          <path d="M78 36 C74 80, 56 118, 68 172 C78 182, 102 184, 114 184 L106 39 Z" fill="#e7e0d4" opacity="0.65"/>
          <ellipse cx="130" cy="36" rx="52" ry="9" fill="#e5ddd0" stroke="#c9bfb0" stroke-width="1.5"/>
          <path d="M72 128 Q130 138 188 128" stroke="${rib}" stroke-width="4.5" opacity="0.45" fill="none"/>
        </svg>`
      }
    };
    return wraps[wrap] || wraps.wrap_ivory;
  }

  function renderBouquetHTML(recipe, opts) {
    const options = opts || {};
    const wrap = options.wrap || 'wrap_ivory';
    const seed = options.seed || 4242;
    const fullness = options.fullness || 1.0;
    const rand = mulberry32(seed);

    const list = [];
    Object.entries(recipe).forEach(([id, qty]) => {
      const s = STEM_MAP[id];
      if (!s || qty <= 0) return;
      for (let i = 0; i < qty; i++) list.push(s);
    });

    if (list.length === 0) {
      return `<div class="bq-empty">Pick stems below to start your bouquet</div>`;
    }

    const order = { back: 0, mid: 1, front: 2 };
    list.sort((a, b) => (order[a.layer] - order[b.layer]) || (rand() - 0.5));

    const n = list.length;
    const spread = Math.min(44, 16 + n * 1.35) * (0.9 + fullness * 0.1);
    const stemEls = list.map((s, idx) => {
      const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1;
      const layerSpread = s.layer === 'back' ? spread * 1.06 : s.layer === 'mid' ? spread * 0.88 : spread * 0.72;
      const angle = (t * layerSpread) + (rand() - 0.5) * 9;
      const xShift = (t * 20) + (rand() - 0.5) * 12;
      const yLift = s.layer === 'back'
        ? -14 - rand() * 14
        : s.layer === 'mid'
          ? -4 - rand() * 12
          : (Math.abs(t) * 8) - rand() * 10;
      const scale = (0.78 + s.height * 0.15) * (0.92 + rand() * 0.13) * fullness;
      const isLast = options.animateId === s.id && idx === list.length - 1;
      return `<div class="bq-stem bq-layer-${s.layer}${isLast ? ' bq-pop' : ''}" style="--a:${angle.toFixed(1)}deg;--x:${xShift.toFixed(1)}px;--y:${yLift.toFixed(1)}px;--sc:${scale.toFixed(3)};--z:${10 + idx}">
        ${renderStemImg(s.id, { eager: true, sizes: '180px' })}
      </div>`;
    }).join('');

    const chosen = getWrapSVG(wrap, options.ribbonColor);
    return `
      <div class="bq-stage" data-wrap="${wrap}">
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
