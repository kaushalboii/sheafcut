/* Sheafcut Florist — 45 Photorealistic Cutout Flower Stems & Dense Hand-Tied Bouquet Renderer */

(function (global) {
  'use strict';

  const STEMS = [
    // Core Bouquet Classics first
    { id: 'rose_blush', name: 'Blush rose', category: 'roses', price: 90, height: 0.95, layer: 'front', color: '#f5c2ca' },
    { id: 'ranunculus_pink', name: 'Pink ranunculus', category: 'seasonal', price: 85, height: 0.92, layer: 'front', color: '#ec92b2' },
    { id: 'peony_pink', name: 'Pink peony', category: 'roses', price: 130, height: 1.00, layer: 'mid', color: '#f1a7be' },
    { id: 'ranunculus_white', name: 'White ranunculus', category: 'seasonal', price: 85, height: 0.92, layer: 'mid', color: '#f7f3ea' },
    { id: 'eucalyptus_green', name: 'Eucalyptus', category: 'greens', price: 50, height: 1.12, layer: 'back', color: '#6b9180' },

    // Roses & Peonies
    { id: 'peony_coral', name: 'Coral peony', category: 'roses', price: 145, height: 0.98, layer: 'front', color: '#ea7e68' },
    { id: 'peony_berry', name: 'Berry peony', category: 'roses', price: 150, height: 0.98, layer: 'front', color: '#a8224c' },
    { id: 'peony_white', name: 'Ivory peony', category: 'roses', price: 135, height: 0.99, layer: 'front', color: '#f3ece4' },
    { id: 'rose_red', name: 'Velvet red rose', category: 'roses', price: 105, height: 0.95, layer: 'front', color: '#9e1c36' },
    { id: 'rose_peach', name: 'Peach rose', category: 'roses', price: 95, height: 0.95, layer: 'front', color: '#f4a37d' },
    { id: 'rose_yellow', name: 'Golden rose', category: 'roses', price: 95, height: 0.94, layer: 'front', color: '#f4cf58' },
    { id: 'rose_lilac', name: 'Lilac rose', category: 'roses', price: 100, height: 0.94, layer: 'mid', color: '#c49cd4' },
    { id: 'rose_white', name: 'Ivory rose', category: 'roses', price: 95, height: 0.95, layer: 'front', color: '#f4efe8' },

    // Seasonal Blooms (Ranunculus, Tulips, Hydrangeas)
    { id: 'ranunculus_orange', name: 'Apricot ranunculus', category: 'seasonal', price: 85, height: 0.91, layer: 'front', color: '#f28b4c' },
    { id: 'ranunculus_yellow', name: 'Butter ranunculus', category: 'seasonal', price: 85, height: 0.90, layer: 'front', color: '#f6d65b' },
    { id: 'ranunculus_berry', name: 'Plum ranunculus', category: 'seasonal', price: 95, height: 0.90, layer: 'mid', color: '#99224e' },

    { id: 'tulip_pink', name: 'Rose tulip', category: 'seasonal', price: 75, height: 0.93, layer: 'mid', color: '#ec82a6' },
    { id: 'tulip_orange', name: 'Sunset tulip', category: 'seasonal', price: 80, height: 0.93, layer: 'mid', color: '#ef7638' },
    { id: 'tulip_yellow', name: 'Sunny tulip', category: 'seasonal', price: 75, height: 0.92, layer: 'mid', color: '#f4cb42' },
    { id: 'tulip_purple', name: 'Velvet tulip', category: 'seasonal', price: 85, height: 0.92, layer: 'mid', color: '#7a3c96' },
    { id: 'tulip_white', name: 'Snow tulip', category: 'seasonal', price: 75, height: 0.93, layer: 'mid', color: '#f6f4ef' },

    { id: 'hydrangea_blue', name: 'Sky hydrangea', category: 'seasonal', price: 165, height: 0.90, layer: 'mid', color: '#8ab0e6' },
    { id: 'hydrangea_pink', name: 'Blush hydrangea', category: 'seasonal', price: 165, height: 0.90, layer: 'mid', color: '#eb9fc0' },
    { id: 'hydrangea_lilac', name: 'Lilac hydrangea', category: 'seasonal', price: 175, height: 0.90, layer: 'mid', color: '#b492e0' },
    { id: 'hydrangea_white', name: 'Cream hydrangea', category: 'seasonal', price: 160, height: 0.90, layer: 'mid', color: '#f2f3ea' },

    // Tall Spikes & Lilies
    { id: 'delphinium_blue', name: 'Blue delphinium', category: 'spikes', price: 105, height: 1.14, layer: 'back', color: '#5d84d1' },
    { id: 'delphinium_lilac', name: 'Lilac delphinium', category: 'spikes', price: 110, height: 1.14, layer: 'back', color: '#a57fd6' },
    { id: 'delphinium_white', name: 'White delphinium', category: 'spikes', price: 105, height: 1.14, layer: 'back', color: '#f3f5f8' },

    { id: 'snapdragon_pink', name: 'Pink snapdragon', category: 'spikes', price: 85, height: 1.12, layer: 'back', color: '#e4719c' },
    { id: 'snapdragon_apricot', name: 'Apricot snapdragon', category: 'spikes', price: 85, height: 1.12, layer: 'back', color: '#f29568' },
    { id: 'snapdragon_white', name: 'Ivory snapdragon', category: 'spikes', price: 85, height: 1.12, layer: 'back', color: '#f6f3eb' },

    { id: 'lily_white', name: 'White lily', category: 'spikes', price: 135, height: 1.04, layer: 'back', color: '#f8f6f2' },
    { id: 'lily_pink', name: 'Stargazer lily', category: 'spikes', price: 145, height: 1.04, layer: 'back', color: '#e57aa4' },
    { id: 'lily_apricot', name: 'Apricot lily', category: 'spikes', price: 140, height: 1.04, layer: 'back', color: '#f1a079' },

    // Sunflowers, Dahlias & Cosmos
    { id: 'sunflower_gold', name: 'Golden sunflower', category: 'statement', price: 95, height: 1.02, layer: 'front', color: '#f4bd28' },
    { id: 'sunflower_rust', name: 'Autumn sunflower', category: 'statement', price: 105, height: 1.02, layer: 'front', color: '#d45a28' },

    { id: 'dahlia_peach', name: 'Peach dahlia', category: 'statement', price: 120, height: 0.96, layer: 'front', color: '#ee946e' },
    { id: 'dahlia_burgundy', name: 'Burgundy dahlia', category: 'statement', price: 130, height: 0.96, layer: 'front', color: '#7e1e36' },
    { id: 'dahlia_gold', name: 'Amber dahlia', category: 'statement', price: 125, height: 0.96, layer: 'front', color: '#e8a435' },
    { id: 'dahlia_blush', name: 'Blush dahlia', category: 'statement', price: 120, height: 0.96, layer: 'front', color: '#f3b7c6' },

    { id: 'cosmos_pink', name: 'Pink cosmos', category: 'statement', price: 65, height: 1.05, layer: 'mid', color: '#e97ca9' },
    { id: 'cosmos_white', name: 'White cosmos', category: 'statement', price: 65, height: 1.05, layer: 'mid', color: '#f7f5f0' },
    { id: 'cosmos_berry', name: 'Chocolate cosmos', category: 'statement', price: 75, height: 1.05, layer: 'mid', color: '#9a2750' },

    // Foliage & Greens
    { id: 'eucalyptus_olive', name: 'Olive foliage', category: 'greens', price: 50, height: 1.10, layer: 'back', color: '#798e59' },
    { id: 'eucalyptus_emerald', name: 'Emerald foliage', category: 'greens', price: 55, height: 1.10, layer: 'back', color: '#457d58' },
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
    const decoding = o.eager ? 'sync' : 'async';
    const alt = o.alt !== undefined ? o.alt : '';
    return `<img${cls} src="${src}" srcset="${srcset}" sizes="${sizes}" alt="${alt}" width="540" height="900"${loading} decoding="${decoding}"${style}/>`;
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

  function getContainerHTML(wrap) {
    const valid = ['wrap_ivory', 'wrap_kraft', 'wrap_berry', 'wrap_sage', 'vase_glass', 'vase_ceramic'];
    const id = valid.includes(wrap) ? wrap : 'wrap_ivory';
    return {
      back: `<img src="./assets/containers/${id}_back.webp" alt="" width="720" height="680" decoding="sync" draggable="false"/>`,
      front: `<img src="./assets/containers/${id}_front.webp" alt="" width="720" height="680" decoding="sync" draggable="false"/>`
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

    // Shuffle stems deterministically inside each concentric tier so species interleave evenly left-to-right
    const tiers = { back: [], mid: [], front: [] };
    list.forEach(s => tiers[s.layer || 'front'].push(s));
    const shuffleArr = arr => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    shuffleArr(tiers.back);
    shuffleArr(tiers.mid);
    shuffleArr(tiers.front);

    const n = list.length;
    // True-to-size fullness scaling: compact at 1-8 stems, lush grand dome at 22-30 stems
    const sizeScale = Math.min(1.06, Math.max(0.82, 0.78 + n * 0.011));
    const maxSpread = Math.min(28, 9 + n * 0.85) * (0.94 + fullness * 0.06);
    const animateAll = options.animateAll === true;
    const stemEls = [];
    let zOrder = 10;

    ['back', 'mid', 'front'].forEach((layerName, tierIdx) => {
      const group = tiers[layerName];
      const count = group.length;
      if (!count) return;
      const spreadFactor = layerName === 'back' ? 1.1 : layerName === 'mid' ? 0.92 : 0.78;
      group.forEach((s, lIdx) => {
        const t = count === 1 ? 0 : (lIdx / (count - 1)) * 2 - 1;
        const domeArc = Math.cos(t * 1.1);
        const widthFactor = Math.min(1.0, 0.45 + n * 0.032);
        const angle = (t * maxSpread * spreadFactor) + (rand() - 0.5) * 6;
        const xShift = (t * (layerName === 'back' ? 42 : layerName === 'mid' ? 38 : 34) * widthFactor) + (rand() - 0.5) * 10;
        const yLift = layerName === 'back'
          ? 2 - domeArc * 16 - rand() * 8
          : layerName === 'mid'
            ? 24 - domeArc * 16 + (rand() - 0.5) * 8
            : 46 - domeArc * 16 + (rand() - 0.5) * 10;
        const scale = (0.74 + s.height * 0.13) * sizeScale * (0.94 + rand() * 0.1) * fullness;
        const isNew = options.animateId === s.id && lIdx === count - 1;
        const popCls = animateAll ? ' bq-build-in' : (isNew ? ' bq-pop' : '');
        const delayMs = animateAll ? (zOrder - 10) * 32 + tierIdx * 40 : 0;
        const clickAttr = interactive ? ` data-remove-stem="${s.id}" title="Tap to remove ${s.name}"` : '';
        zOrder += 1;
        stemEls.push(`<div class="bq-stem bq-layer-${layerName}${popCls}${interactive ? ' bq-clickable' : ''}"${clickAttr} style="--a:${angle.toFixed(1)}deg;--x:${xShift.toFixed(1)}px;--y:${yLift.toFixed(1)}px;--sc:${scale.toFixed(3)};--z:${zOrder};--d:${delayMs}ms">
          ${renderStemImg(s.id, { eager: true, sizes: '220px' })}
        </div>`);
      });
    });

    const chosen = getContainerHTML(wrap);
    const isVase = wrap === 'vase_glass' || wrap === 'vase_ceramic';
    const wrapAnim = options.animateWrap ? ' bq-wrap-in' : '';
    return `
      <div class="bq-stage${isVase ? ' is-vase' : ''}" data-wrap="${wrap}" style="--ws:${(0.9 + Math.min(0.12, n * 0.004)).toFixed(3)}">
        <div class="bq-shadow" aria-hidden="true"></div>
        <div class="bq-wrap-back-layer${wrapAnim}">${chosen.back}</div>
        <div class="bq-stems">${stemEls.join('')}</div>
        <div class="bq-wrap-front-layer${wrapAnim}">${chosen.front}</div>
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
