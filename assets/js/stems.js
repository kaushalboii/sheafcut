/* Sheafcut Florist — Original Procedural Botanical Stem Library
   Every stem anchors at (90, 420) inside viewBox="0 0 180 420" so rotations
   from bottom-center form natural bouquets, posies, and interactive meadows. */

(function (global) {
  'use strict';

  const STEMS = [
    {
      id: 'peony_pink',
      name: 'Pink Peony',
      category: 'focal',
      price: 220,
      color: '#e57aa0',
      height: 1.0,
      layer: 'front',
      kind: 'peony',
      palette: { outer: '#f4a9c4', mid: '#e87ca3', inner: '#d45a86', core: '#fbe19d', dark: '#b33b68' }
    },
    {
      id: 'peony_coral',
      name: 'Coral Peony',
      category: 'focal',
      price: 240,
      color: '#e66c5a',
      height: 0.96,
      layer: 'front',
      kind: 'peony',
      palette: { outer: '#f6a796', mid: '#ec7c67', inner: '#d85745', core: '#ffe29a', dark: '#a93a2c' }
    },
    {
      id: 'peony_white',
      name: 'Ivory Peony',
      category: 'focal',
      price: 230,
      color: '#f4ece3',
      height: 0.98,
      layer: 'front',
      kind: 'peony',
      palette: { outer: '#ffffff', mid: '#f8eff0', inner: '#ecdce0', core: '#f6da8a', dark: '#d5b9c0' }
    },
    {
      id: 'rose_blush',
      name: 'Blush Rose',
      category: 'focal',
      price: 150,
      color: '#f2b8c3',
      height: 0.94,
      layer: 'front',
      kind: 'rose',
      palette: { outer: '#fce4e9', mid: '#f4bcc8', inner: '#e592a6', core: '#cf6d87', dark: '#a64d66' }
    },
    {
      id: 'rose_peach',
      name: 'Peach Rose',
      category: 'focal',
      price: 160,
      color: '#f1a07c',
      height: 0.95,
      layer: 'front',
      kind: 'rose',
      palette: { outer: '#fde2cf', mid: '#f7b896', inner: '#ea8d69', core: '#cf6846', dark: '#a4482d' }
    },
    {
      id: 'rose_red',
      name: 'Velvet Rose',
      category: 'focal',
      price: 170,
      color: '#9e1f3e',
      height: 0.93,
      layer: 'front',
      kind: 'rose',
      palette: { outer: '#c93c5e', mid: '#a72244', inner: '#841633', core: '#5d0c21', dark: '#460818' }
    },
    {
      id: 'rose_lilac',
      name: 'Lilac Rose',
      category: 'focal',
      price: 165,
      color: '#b894c8',
      height: 0.92,
      layer: 'mid',
      kind: 'rose',
      palette: { outer: '#ebd8f2', mid: '#cfb0df', inner: '#ad84c2', core: '#875da0', dark: '#634078' }
    },
    {
      id: 'ranunculus_white',
      name: 'White Ranunculus',
      category: 'focal',
      price: 140,
      color: '#f7f3ea',
      height: 0.9,
      layer: 'front',
      kind: 'ranunculus',
      palette: { outer: '#ffffff', mid: '#f8f4e8', inner: '#eae2cb', core: '#b6c28e', dark: '#cec3a8' }
    },
    {
      id: 'ranunculus_pink',
      name: 'Pink Ranunculus',
      category: 'focal',
      price: 145,
      color: '#e989ab',
      height: 0.89,
      layer: 'front',
      kind: 'ranunculus',
      palette: { outer: '#fde2ec', mid: '#f4a9c4', inner: '#e2749b', core: '#b4406c', dark: '#8d2a51' }
    },
    {
      id: 'ranunculus_orange',
      name: 'Apricot Ranunculus',
      category: 'focal',
      price: 145,
      color: '#f0864c',
      height: 0.9,
      layer: 'front',
      kind: 'ranunculus',
      palette: { outer: '#ffe2c6', mid: '#f9ac72', inner: '#e8763a', core: '#be4e1c', dark: '#943812' }
    },
    {
      id: 'dahlia_peach',
      name: 'Peach Dahlia',
      category: 'focal',
      price: 190,
      color: '#ea8b68',
      height: 0.94,
      layer: 'front',
      kind: 'dahlia',
      palette: { outer: '#ffdcc8', mid: '#f4a280', inner: '#df6c4f', core: '#f6d06b', dark: '#b34632' }
    },
    {
      id: 'tulip_orange',
      name: 'Sunset Tulip',
      category: 'focal',
      price: 130,
      color: '#ee723b',
      height: 0.93,
      layer: 'mid',
      kind: 'tulip',
      palette: { outer: '#f89b62', mid: '#eb6c34', inner: '#cc4a1c', core: '#ffd97a', dark: '#96300e' }
    },
    {
      id: 'tulip_pink',
      name: 'Blossom Tulip',
      category: 'focal',
      price: 125,
      color: '#ea82a4',
      height: 0.92,
      layer: 'mid',
      kind: 'tulip',
      palette: { outer: '#fbd0de', mid: '#ef93b2', inner: '#d45a84', core: '#ffe8b0', dark: '#a23a5e' }
    },
    {
      id: 'anemone_white',
      name: 'Panda Anemone',
      category: 'focal',
      price: 155,
      color: '#2a2230',
      height: 0.86,
      layer: 'front',
      kind: 'anemone',
      palette: { outer: '#ffffff', mid: '#f6f2f6', inner: '#e5dfe9', core: '#261d2f', dark: '#4f405c' }
    },
    {
      id: 'hydrangea_pink',
      name: 'Blush Hydrangea',
      category: 'focal',
      price: 260,
      color: '#e6a0bc',
      height: 0.84,
      layer: 'mid',
      kind: 'hydrangea',
      palette: { outer: '#fbe2ec', mid: '#f0b8cf', inner: '#dc8dae', core: '#fff5d6', dark: '#be6c8f' }
    },
    {
      id: 'hydrangea_blue',
      name: 'Sky Hydrangea',
      category: 'focal',
      price: 260,
      color: '#88a8dc',
      height: 0.86,
      layer: 'mid',
      kind: 'hydrangea',
      palette: { outer: '#e2ecf9', mid: '#aec6eb', inner: '#7a9cd1', core: '#eef5ff', dark: '#5a7cb4' }
    },
    {
      id: 'delphinium_blue',
      name: 'Blue Delphinium',
      category: 'spike',
      price: 165,
      color: '#5a82c9',
      height: 1.12,
      layer: 'back',
      kind: 'delphinium',
      palette: { outer: '#a8c2ed', mid: '#6f95d6', inner: '#476cb3', core: '#f6f8ff', dark: '#304e8a' }
    },
    {
      id: 'snapdragon_pink',
      name: 'Pink Snapdragon',
      category: 'spike',
      price: 135,
      color: '#de6a96',
      height: 1.08,
      layer: 'back',
      kind: 'snapdragon',
      palette: { outer: '#f8bdd2', mid: '#e87ea5', inner: '#c84b7b', core: '#ffe29e', dark: '#9e2e5a' }
    },
    {
      id: 'lily_white',
      name: 'Oriental Lily',
      category: 'spike',
      price: 210,
      color: '#fbf7f2',
      height: 1.05,
      layer: 'back',
      kind: 'lily',
      palette: { outer: '#ffffff', mid: '#faf4f5', inner: '#efd7df', core: '#c58f36', dark: '#c7a48d' }
    },
    {
      id: 'cosmos_pink',
      name: 'Garden Cosmos',
      category: 'filler',
      price: 95,
      color: '#e678a7',
      height: 1.04,
      layer: 'mid',
      kind: 'cosmos',
      palette: { outer: '#fbd3e4', mid: '#ed91ba', inner: '#d35a8d', core: '#f6c84d', dark: '#9f3864' }
    },
    {
      id: 'sweetpea_lilac',
      name: 'Lilac Sweet Pea',
      category: 'filler',
      price: 110,
      color: '#b48cd0',
      height: 1.02,
      layer: 'mid',
      kind: 'sweetpea',
      palette: { outer: '#e5d4f2', mid: '#c49ee0', inner: '#9b6dbe', core: '#f5ecfb', dark: '#734a94' }
    },
    {
      id: 'scabiosa_lilac',
      name: 'Scabiosa',
      category: 'filler',
      price: 105,
      color: '#a389c4',
      height: 0.99,
      layer: 'mid',
      kind: 'scabiosa',
      palette: { outer: '#ddd0ee', mid: '#b59bd6', inner: '#8a6db0', core: '#5d427d', dark: '#463060' }
    },
    {
      id: 'gypsophila_white',
      name: 'Baby’s Breath',
      category: 'filler',
      price: 75,
      color: '#f4f5f0',
      height: 0.96,
      layer: 'back',
      kind: 'gypsophila',
      palette: { outer: '#ffffff', mid: '#f3f5f1', inner: '#e2e6de', core: '#dfe8c8', dark: '#c4ccb8' }
    },
    {
      id: 'eucalyptus_green',
      name: 'Eucalyptus',
      category: 'green',
      price: 80,
      color: '#6b9080',
      height: 1.08,
      layer: 'back',
      kind: 'eucalyptus',
      palette: { outer: '#a7c4b5', mid: '#789d8a', inner: '#567a68', core: '#c9dcd1', dark: '#3f5d4e' }
    },
    {
      id: 'olive_green',
      name: 'Olive Branch',
      category: 'green',
      price: 85,
      color: '#6e8458',
      height: 1.06,
      layer: 'back',
      kind: 'olive',
      palette: { outer: '#a8b892', mid: '#7d9364', inner: '#5a6e46', core: '#cbd4b9', dark: '#3f4f30' }
    },
    {
      id: 'fern_green',
      name: 'Garden Fern',
      category: 'green',
      price: 75,
      color: '#518054',
      height: 1.0,
      layer: 'back',
      kind: 'fern',
      palette: { outer: '#8fbc87', mid: '#62955e', inner: '#426e41', core: '#b6d9ad', dark: '#2e512e' }
    }
  ];

  const STEM_MAP = Object.fromEntries(STEMS.map(s => [s.id, s]));

  // Subtle deterministic leaf helper
  function leafShape(cx, cy, len, wid, angle, fill, stroke) {
    return `<g transform="translate(${cx} ${cy}) rotate(${angle})">
      <path d="M0 0 C${-wid} ${-len * 0.35}, ${-wid * 0.78} ${-len * 0.85}, 0 ${-len} C${wid * 0.78} ${-len * 0.85}, ${wid} ${-len * 0.35}, 0 0 Z" fill="${fill}" stroke="${stroke}" stroke-width="0.9" stroke-opacity="0.45"/>
      <path d="M0 ${-2} Q${wid * 0.08} ${-len * 0.5} 0 ${-len * 0.9}" fill="none" stroke="${stroke}" stroke-width="0.9" stroke-opacity="0.55"/>
    </g>`;
  }

  function baseStemAndLeaves(stemColor, leafColor, leafDark, bend) {
    const b = bend || 4;
    return `
      <path d="M90 422 C${90 + b} 330, ${90 - b * 0.8} 210, 90 105" stroke="${stemColor}" stroke-width="4.8" stroke-linecap="round" fill="none"/>
      <path d="M89.2 422 C${89 + b} 330, ${89 - b * 0.8} 210, 89.2 108" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.3" stroke-linecap="round" fill="none"/>
      ${leafShape(90, 295, 52, 16, -42, leafColor, leafDark)}
      ${leafShape(90, 250, 48, 15, 39, leafColor, leafDark)}
      ${leafShape(90, 198, 36, 12, -32, leafColor, leafDark)}
    `;
  }

  function petalFan(count, rx, ry, dist, fill, stroke, rotOffset, opacity) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const a = (360 / count) * i + (rotOffset || 0);
      out += `<ellipse cx="0" cy="${-dist}" rx="${rx}" ry="${ry}" transform="rotate(${a.toFixed(1)})" fill="${fill}" fill-opacity="${opacity || 0.96}" stroke="${stroke}" stroke-width="0.7" stroke-opacity="0.3"/>`;
    }
    return out;
  }

  function renderBloom(s, uid) {
    const p = s.palette;
    const gId = `g_${uid}_${s.id}`;
    switch (s.kind) {
      case 'peony':
        return `
          ${baseStemAndLeaves('#55774b', '#668d59', '#3f5c35', 5)}
          <g transform="translate(90 102)">
            <defs>
              <radialGradient id="${gId}" cx="45%" cy="35%" r="68%">
                <stop offset="0%" stop-color="#fff9fb"/>
                <stop offset="35%" stop-color="${p.outer}"/>
                <stop offset="78%" stop-color="${p.mid}"/>
                <stop offset="100%" stop-color="${p.inner}"/>
              </radialGradient>
            </defs>
            ${petalFan(9, 24, 28, 32, p.outer, p.dark, 8, 0.98)}
            ${petalFan(8, 22, 25, 22, `url(#${gId})`, p.dark, 25, 0.96)}
            ${petalFan(7, 17, 20, 13, p.mid, p.dark, 12, 0.95)}
            ${petalFan(6, 13, 15, 7, p.inner, p.dark, 38, 0.9)}
            <path d="M-12 -5 C-6 -18, 12 -16, 13 -2 C15 10, -4 16, -12 5 C-18 -2, -10 -12, 2 -11" fill="${p.outer}" fill-opacity="0.92" stroke="${p.dark}" stroke-width="0.8" stroke-opacity="0.45"/>
            <path d="M-7 0 C-4 -8, 6 -8, 8 0 C9 7, -2 10, -6 4" fill="${p.inner}" fill-opacity="0.88"/>
            <circle cx="0" cy="0" r="6" fill="${p.core}" fill-opacity="0.72"/>
          </g>`;

      case 'rose':
        return `
          ${baseStemAndLeaves('#4d6f45', '#5f8454', '#395232', -3)}
          <path d="M90 322 L83 317 L90 315" fill="#4f6d43"/>
          <path d="M90 278 L97 274 L90 271" fill="#4f6d43"/>
          <g transform="translate(90 104)">
            <defs>
              <radialGradient id="${gId}" cx="48%" cy="40%" r="65%">
                <stop offset="0%" stop-color="${p.core}"/>
                <stop offset="48%" stop-color="${p.inner}"/>
                <stop offset="85%" stop-color="${p.mid}"/>
                <stop offset="100%" stop-color="${p.outer}"/>
              </radialGradient>
            </defs>
            ${petalFan(6, 26, 24, 24, p.outer, p.dark, 15, 0.98)}
            ${petalFan(5, 22, 20, 15, p.mid, p.dark, 45, 0.97)}
            <circle cx="0" cy="0" r="21" fill="url(#${gId})" stroke="${p.dark}" stroke-width="0.7" stroke-opacity="0.3"/>
            <path d="M-15 2 C-16 -12, 4 -19, 13 -9 C18 -1, 13 13, -1 14 C-11 14, -14 5, -9 -4 C-5 -11, 7 -11, 9 -3 C10 3, 4 9, -2 7 C-7 5, -7 -2, -2 -4 C2 -5, 4 -1, 1 2" fill="none" stroke="${p.outer}" stroke-width="2.1" stroke-linecap="round" stroke-opacity="0.72"/>
            <path d="M-12 -5 C-7 -15, 9 -14, 12 -4" fill="none" stroke="${p.dark}" stroke-width="1" stroke-opacity="0.35"/>
          </g>`;

      case 'ranunculus':
        return `
          ${baseStemAndLeaves('#688d59', '#79a067', '#4a683e', 6)}
          <g transform="translate(90 100)">
            ${petalFan(11, 19, 17, 25, p.outer, p.dark, 0, 0.99)}
            ${petalFan(10, 16, 15, 19, p.mid, p.dark, 18, 0.98)}
            ${petalFan(9, 13, 12, 13, p.outer, p.dark, 8, 0.98)}
            ${petalFan(8, 10, 9.5, 8, p.inner, p.dark, 28, 0.95)}
            ${petalFan(6, 7, 7, 4, p.mid, p.dark, 12, 0.96)}
            <circle cx="0" cy="0" r="5" fill="${p.core}"/>
            <circle cx="0" cy="0" r="2.2" fill="${p.dark}" opacity="0.55"/>
          </g>`;

      case 'dahlia':
        return `
          ${baseStemAndLeaves('#547548', '#688c59', '#3d5833', -4)}
          <g transform="translate(90 104)">
            ${petalFan(16, 9, 28, 28, p.outer, p.dark, 0, 0.98)}
            ${petalFan(14, 8.2, 23, 22, p.mid, p.dark, 13, 0.98)}
            ${petalFan(12, 7.2, 18, 16, p.inner, p.dark, 6, 0.98)}
            ${petalFan(9, 6, 12, 10, p.mid, p.dark, 22, 0.96)}
            <circle cx="0" cy="0" r="8" fill="${p.core}"/>
            <circle cx="0" cy="0" r="4.5" fill="${p.dark}" opacity="0.45"/>
          </g>`;

      case 'tulip':
        return `
          <path d="M90 422 C92 315, 86 210, 90 135" stroke="#5f8652" stroke-width="5.2" stroke-linecap="round" fill="none"/>
          <path d="M90 360 C55 290, 48 215, 62 155 C68 205, 76 260, 90 340 Z" fill="#6f9860" stroke="#46683b" stroke-width="0.9" stroke-opacity="0.45"/>
          <path d="M90 330 C124 270, 126 205, 114 152 C110 198, 102 250, 90 315 Z" fill="#7aa36b" stroke="#46683b" stroke-width="0.9" stroke-opacity="0.45"/>
          <g transform="translate(90 112)">
            <path d="M-28 24 C-36 -8, -22 -42, -10 -46 C-4 -20, 4 -10, 0 28 Z" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.7" stroke-opacity="0.35"/>
            <path d="M28 24 C36 -8, 22 -42, 10 -46 C4 -20, -4 -10, 0 28 Z" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.7" stroke-opacity="0.35"/>
            <path d="M-22 28 C-28 -10, -14 -50, 0 -54 C14 -50, 28 -10, 22 28 C12 36, -12 36, -22 28 Z" fill="${p.mid}" stroke="${p.dark}" stroke-width="0.8" stroke-opacity="0.3"/>
            <path d="M-12 26 C-16 -6, -8 -42, 0 -46 C8 -42, 16 -6, 12 26 C6 32, -6 32, -12 26 Z" fill="${p.inner}" opacity="0.5"/>
          </g>`;

      case 'anemone':
        return `
          ${baseStemAndLeaves('#5a7e51', '#6e9463', '#415f3a', 5)}
          <g transform="translate(90 105)">
            ${petalFan(7, 22, 26, 26, p.outer, p.dark, 12, 0.99)}
            ${petalFan(6, 19, 23, 21, p.mid, p.dark, 38, 0.92)}
            <circle cx="0" cy="0" r="14" fill="${p.core}"/>
            <circle cx="0" cy="0" r="16.5" fill="none" stroke="${p.core}" stroke-width="2.4" stroke-dasharray="2.4 2.8"/>
            <circle cx="0" cy="0" r="6" fill="#463557" opacity="0.65"/>
          </g>`;

      case 'hydrangea': {
        const florets = [
          [0, -28, 1.05], [-26, -18, 0.95], [26, -18, 0.95], [-36, 6, 0.9], [36, 6, 0.9],
          [-18, 2, 1.05], [18, 2, 1.05], [0, -6, 1.1], [-22, 26, 0.95], [22, 26, 0.95],
          [0, 24, 1.0], [-14, -36, 0.85], [14, -36, 0.85], [0, -44, 0.8]
        ];
        const fl = florets.map(([fx, fy, sc], idx) => {
          const fill = idx % 3 === 0 ? p.outer : idx % 3 === 1 ? p.mid : p.inner;
          return `<g transform="translate(${fx} ${fy}) scale(${sc}) rotate(${idx * 23})">
            <ellipse cx="0" cy="-9" rx="7.5" ry="9" fill="${fill}" stroke="${p.dark}" stroke-width="0.55" stroke-opacity="0.35"/>
            <ellipse cx="9" cy="0" rx="9" ry="7.5" fill="${fill}" stroke="${p.dark}" stroke-width="0.55" stroke-opacity="0.35"/>
            <ellipse cx="0" cy="9" rx="7.5" ry="9" fill="${fill}" stroke="${p.dark}" stroke-width="0.55" stroke-opacity="0.35"/>
            <ellipse cx="-9" cy="0" rx="9" ry="7.5" fill="${fill}" stroke="${p.dark}" stroke-width="0.55" stroke-opacity="0.35"/>
            <circle cx="0" cy="0" r="2.2" fill="${p.core}"/>
          </g>`;
        }).join('');
        return `
          ${baseStemAndLeaves('#517347', '#618854', '#395232', 2)}
          ${leafShape(90, 175, 58, 26, -54, '#597f4c', '#354f2d')}
          ${leafShape(90, 175, 58, 26, 54, '#628955', '#354f2d')}
          <g transform="translate(90 108)">${fl}</g>`;
      }

      case 'delphinium': {
        const nodes = [
          [0, 32, 1.0, 0], [-14, 52, 0.95, -20], [14, 60, 0.95, 22], [-12, 82, 0.92, -16],
          [13, 94, 0.92, 18], [-15, 118, 0.96, -24], [15, 128, 0.95, 20], [-10, 152, 0.98, -12],
          [12, 162, 1.0, 16], [0, 180, 1.02, 4]
        ];
        const blooms = nodes.map(([x, y, sc, r], i) => `
          <g transform="translate(${90 + x} ${y}) scale(${sc}) rotate(${r})">
            ${petalFan(5, 8.5, 12, 10, i % 2 === 0 ? p.mid : p.outer, p.dark, 18, 0.95)}
            ${petalFan(5, 5.5, 7.5, 5, p.inner, p.dark, 54, 0.85)}
            <circle cx="0" cy="0" r="3.4" fill="${p.core}"/>
          </g>`).join('');
        return `
          <path d="M90 422 C92 310, 88 180, 90 22" stroke="#53784a" stroke-width="5" stroke-linecap="round" fill="none"/>
          ${leafShape(90, 290, 56, 15, -36, '#5c8452', '#395532')}
          ${leafShape(90, 255, 50, 14, 34, '#638c59', '#395532')}
          ${blooms}`;
      }

      case 'snapdragon': {
        const tiers = [
          [0, 36, 0.72, 0], [-12, 56, 0.82, -26], [12, 62, 0.84, 24], [-14, 86, 0.92, -22],
          [14, 92, 0.92, 22], [-16, 118, 1.0, -20], [16, 124, 1.0, 20], [-14, 150, 1.04, -18],
          [14, 156, 1.05, 18], [0, 178, 1.05, 0]
        ];
        const fl = tiers.map(([x, y, sc, r]) => `
          <g transform="translate(${90 + x} ${y}) scale(${sc}) rotate(${r})">
            <ellipse cx="0" cy="-9" rx="11" ry="12" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.6" stroke-opacity="0.35"/>
            <path d="M-12 0 C-14 14, 14 14, 12 0 C8 -4, -8 -4, -12 0 Z" fill="${p.mid}" stroke="${p.dark}" stroke-width="0.6" stroke-opacity="0.35"/>
            <ellipse cx="0" cy="0" rx="5.5" ry="3.5" fill="${p.core}"/>
          </g>`).join('');
        return `
          <path d="M90 422 C87 300, 93 170, 90 28" stroke="#5b8050" stroke-width="4.6" stroke-linecap="round" fill="none"/>
          ${leafShape(90, 290, 44, 10, -34, '#678d5b', '#415d38')}
          ${leafShape(90, 252, 42, 10, 32, '#678d5b', '#415d38')}
          ${fl}`;
      }

      case 'lily':
        return `
          <path d="M90 422 C92 315, 86 215, 90 100" stroke="#527848" stroke-width="5.2" stroke-linecap="round" fill="none"/>
          ${leafShape(90, 315, 76, 13, -38, '#5f8854', '#395732')}
          ${leafShape(90, 280, 72, 13, 40, '#66905b', '#395732')}
          ${leafShape(90, 215, 62, 11, -30, '#5f8854', '#395732')}
          <g transform="translate(90 102)">
            ${petalFan(6, 14, 48, 34, p.outer, p.dark, 0, 0.98)}
            ${petalFan(6, 6, 32, 22, p.inner, p.dark, 0, 0.55)}
            <line x1="0" y1="0" x2="-9" y2="-22" stroke="#dce2c2" stroke-width="1.6"/>
            <line x1="0" y1="0" x2="9" y2="-20" stroke="#dce2c2" stroke-width="1.6"/>
            <line x1="0" y1="0" x2="0" y2="-26" stroke="#dce2c2" stroke-width="1.6"/>
            <ellipse cx="-10" cy="-23" rx="3.4" ry="1.8" transform="rotate(-25 -10 -23)" fill="${p.core}"/>
            <ellipse cx="10" cy="-21" rx="3.4" ry="1.8" transform="rotate(28 10 -21)" fill="${p.core}"/>
            <ellipse cx="0" cy="-27" rx="3.6" ry="1.8" fill="${p.core}"/>
          </g>`;

      case 'cosmos':
        return `
          <path d="M90 422 C96 310, 82 210, 90 92" stroke="#628b58" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M90 270 C72 248, 55 245, 42 232 M90 245 C110 222, 128 214, 140 198 M90 212 C74 188, 60 175, 48 164" stroke="#6a9560" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <g transform="translate(90 88)">
            ${petalFan(8, 13, 28, 28, p.mid, p.dark, 22, 0.96)}
            <circle cx="0" cy="0" r="10.5" fill="${p.core}"/>
            <circle cx="0" cy="0" r="7.5" fill="#d9a12e" opacity="0.55"/>
          </g>
          <g transform="translate(52 135) scale(0.56) rotate(-25)">
            ${petalFan(8, 13, 28, 28, p.outer, p.dark, 10, 0.94)}
            <circle cx="0" cy="0" r="10" fill="${p.core}"/>
          </g>`;

      case 'sweetpea': {
        const peas = [
          [0, 56, -12, 0.95], [-18, 92, -32, 0.92], [18, 102, 28, 0.92],
          [-16, 136, -24, 0.98], [16, 148, 26, 0.96], [0, 178, -8, 1.0]
        ];
        const fl = peas.map(([x, y, r, sc]) => `
          <g transform="translate(${90 + x} ${y}) rotate(${r}) scale(${sc})">
            <path d="M0 10 C-22 -2, -22 -28, 0 -24 C22 -28, 22 -2, 0 10 Z" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.6" stroke-opacity="0.35"/>
            <path d="M0 8 C-14 0, -12 -18, 0 -14 C12 -18, 14 0, 0 8 Z" fill="${p.mid}" stroke="${p.dark}" stroke-width="0.6" stroke-opacity="0.3"/>
            <ellipse cx="0" cy="4" rx="7" ry="5" fill="${p.inner}"/>
          </g>`).join('');
        return `
          <path d="M90 422 C96 320, 80 200, 90 50" stroke="#6d935f" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M90 250 C68 232, 58 212, 68 202 C75 196, 80 208, 70 218" stroke="#7aa16b" stroke-width="1.4" fill="none"/>
          <path d="M90 220 C114 205, 122 184, 112 175" stroke="#7aa16b" stroke-width="1.4" fill="none"/>
          ${fl}`;
      }

      case 'scabiosa':
        return `
          <path d="M90 422 C84 310, 98 200, 90 95" stroke="#66895a" stroke-width="3" stroke-linecap="round" fill="none"/>
          <g transform="translate(90 92)">
            ${petalFan(14, 10, 17, 22, p.outer, p.dark, 5, 0.96)}
            ${petalFan(11, 8, 12, 13, p.mid, p.dark, 20, 0.96)}
            <circle cx="0" cy="0" r="10" fill="${p.inner}"/>
            <circle cx="-4" cy="-3" r="1.2" fill="#ffffff"/>
            <circle cx="4" cy="-2" r="1.2" fill="#ffffff"/>
            <circle cx="0" cy="4" r="1.2" fill="#ffffff"/>
            <circle cx="-3" cy="3" r="1.1" fill="#f3ebf9"/>
            <circle cx="3" cy="3" r="1.1" fill="#f3ebf9"/>
          </g>`;

      case 'gypsophila': {
        const twigs = [
          [90, 260, 48, 145], [90, 240, 132, 140], [90, 200, 62, 92],
          [90, 195, 118, 96], [90, 170, 90, 66], [62, 165, 32, 112],
          [118, 160, 148, 116], [76, 120, 56, 70], [104, 120, 124, 72]
        ];
        const dots = twigs.map(([x1, y1, x2, y2]) => {
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return `
            <path d="M${x1} ${y1} Q${mx} ${my + 6} ${x2} ${y2}" stroke="#87a176" stroke-width="1.4" fill="none"/>
            <circle cx="${x2}" cy="${y2}" r="6.8" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.6"/>
            <circle cx="${x2 + 9}" cy="${y2 + 6}" r="5.2" fill="${p.mid}" stroke="${p.dark}" stroke-width="0.5"/>
            <circle cx="${x2 - 8}" cy="${y2 + 7}" r="4.8" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.5"/>
            <circle cx="${mx}" cy="${my - 4}" r="4.5" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.5"/>`;
        }).join('');
        return `<path d="M90 422 C90 340, 90 250, 90 135" stroke="#769266" stroke-width="3" fill="none"/>${dots}`;
      }

      case 'eucalyptus': {
        let leaves = '';
        for (let i = 0; i < 9; i++) {
          const y = 310 - i * 31;
          const sz = 24 - i * 1.1;
          const xOff = (i % 2 === 0 ? -1 : 1) * 3;
          const fill = i % 2 === 0 ? p.mid : p.outer;
          leaves += `<ellipse cx="${90 + xOff - sz * 0.85}" cy="${y}" rx="${sz * 0.88}" ry="${sz * 0.72}" transform="rotate(-18 ${90 + xOff - sz * 0.85} ${y})" fill="${fill}" stroke="${p.dark}" stroke-width="0.8" stroke-opacity="0.4"/>`;
          leaves += `<ellipse cx="${90 + xOff + sz * 0.85}" cy="${y - 6}" rx="${sz * 0.88}" ry="${sz * 0.72}" transform="rotate(18 ${90 + xOff + sz * 0.85} ${y - 6})" fill="${fill}" stroke="${p.dark}" stroke-width="0.8" stroke-opacity="0.4"/>`;
        }
        return `
          <path d="M90 422 C94 310, 84 175, 90 42" stroke="${p.inner}" stroke-width="3.8" stroke-linecap="round" fill="none"/>
          ${leaves}
          <ellipse cx="90" cy="40" rx="11" ry="13" fill="${p.outer}" stroke="${p.dark}" stroke-width="0.8" stroke-opacity="0.4"/>`;
      }

      case 'olive': {
        let leaves = '';
        for (let i = 0; i < 10; i++) {
          const y = 318 - i * 28;
          const len = 34 - i * 1.2;
          leaves += leafShape(90, y, len, 8, -58, i % 2 === 0 ? p.mid : p.outer, p.dark);
          leaves += leafShape(90, y - 5, len, 8, 56, i % 2 === 0 ? p.outer : p.mid, p.dark);
        }
        return `
          <path d="M90 422 C86 300, 96 170, 90 46" stroke="#6d5d48" stroke-width="3.5" stroke-linecap="round" fill="none"/>
          ${leaves}
          ${leafShape(90, 50, 28, 7, 0, p.outer, p.dark)}`;
      }

      case 'fern': {
        let fronds = '';
        for (let i = 0; i < 12; i++) {
          const y = 325 - i * 23;
          const len = (48 - i * 3.1);
          fronds += leafShape(90, y, len, 8.5 - i * 0.3, -68 + i * 2.2, i % 2 === 0 ? p.mid : p.outer, p.dark);
          fronds += leafShape(90, y - 4, len, 8.5 - i * 0.3, 68 - i * 2.2, i % 2 === 0 ? p.outer : p.mid, p.dark);
        }
        return `
          <path d="M90 422 C92 310, 86 170, 90 44" stroke="${p.inner}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          ${fronds}`;
      }

      default:
        return baseStemAndLeaves('#5a7e51', '#6e9463', '#415f3a', 0);
    }
  }

  let uidCounter = 0;
  function renderStemSVG(id, extraClass) {
    const s = STEM_MAP[id];
    if (!s) return '';
    uidCounter += 1;
    const cls = extraClass ? ` class="${extraClass}"` : '';
    return `<svg${cls} viewBox="0 0 180 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${renderBloom(s, uidCounter)}</svg>`;
  }

  function renderStemThumbSVG(id) {
    const s = STEM_MAP[id];
    if (!s) return '';
    uidCounter += 1;
    const vb = (s.kind === 'delphinium' || s.kind === 'snapdragon' || s.kind === 'sweetpea')
      ? '18 16 144 190'
      : (s.kind === 'eucalyptus' || s.kind === 'olive' || s.kind === 'fern')
        ? '18 28 144 210'
        : '28 28 124 150';
    return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${renderBloom(s, uidCounter)}</svg>`;
  }

  // Deterministic pseudo-random helper for natural organic bouquet placement
  function mulberry32(a) {
    return function () {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Renders a full true-to-size layered bouquet inside a wrap or clear glass vase
  function renderBouquetHTML(recipe, opts) {
    const options = opts || {};
    const wrap = options.wrap || 'wrap_ivory';
    const seed = options.seed || 4242;
    const rand = mulberry32(seed);

    // Flatten stems list
    const list = [];
    Object.entries(recipe).forEach(([id, qty]) => {
      const s = STEM_MAP[id];
      if (!s || qty <= 0) return;
      for (let i = 0; i < qty; i++) list.push(s);
    });

    if (list.length === 0) {
      return `<div class="bq-empty">Pick stems below to start your bouquet</div>`;
    }

    // Sort by depth: back (greens, spikes) -> mid (fillers) -> front (focal blooms)
    const order = { back: 0, mid: 1, front: 2 };
    list.sort((a, b) => (order[a.layer] - order[b.layer]) || (rand() - 0.5));

    const n = list.length;
    const spread = Math.min(44, 18 + n * 1.45);
    const stemEls = list.map((s, idx) => {
      // Golden-ratio distribution across the fan so blooms never pile on one side
      const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1;
      const layerSpread = s.layer === 'back' ? spread * 1.05 : s.layer === 'mid' ? spread * 0.88 : spread * 0.72;
      const angle = (t * layerSpread) + (rand() - 0.5) * 9;
      const xShift = (t * 22) + (rand() - 0.5) * 14;
      const yLift = s.layer === 'back'
        ? -14 - rand() * 14
        : s.layer === 'mid'
          ? -4 - rand() * 12
          : (Math.abs(t) * 8) - rand() * 10;
      const scale = (0.76 + s.height * 0.14) * (0.92 + rand() * 0.14);
      const isLast = options.animateId === s.id && idx === list.length - 1;
      return `<div class="bq-stem bq-layer-${s.layer}${isLast ? ' bq-pop' : ''}" style="--a:${angle.toFixed(1)}deg;--x:${xShift.toFixed(1)}px;--y:${yLift.toFixed(1)}px;--sc:${scale.toFixed(3)};--z:${10 + idx}">
        ${renderStemSVG(s.id)}
      </div>`;
    }).join('');

    // Wrap/vase front collar SVG
    const wraps = {
      wrap_ivory: {
        back: `<svg class="bq-wrap-back" viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#efe9df" stroke="#d8cfc1" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#f9f6f0" stroke="#ddd5c8" stroke-width="1.2"/>
        </svg>`,
        front: `<svg class="bq-wrap-front" viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#fbf9f4" stroke="#ded6c9" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#f1ebe1" opacity="0.72"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#e9e2d6" opacity="0.62"/>
          <path d="M80 120 Q130 132 180 120" stroke="#8f1d45" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M126 125 C106 112, 96 136, 124 128 C100 140, 108 158, 126 134" fill="#8f1d45"/>
          <path d="M134 125 C154 112, 164 136, 136 128 C160 140, 152 158, 134 134" fill="#731436"/>
          <circle cx="130" cy="127" r="6" fill="#a82755"/>
        </svg>`
      },
      wrap_kraft: {
        back: `<svg class="bq-wrap-back" viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#c7a078" stroke="#a67f58" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#d9b792" stroke="#b38c64" stroke-width="1.2"/>
        </svg>`,
        front: `<svg class="bq-wrap-front" viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#d6b28b" stroke="#ad865e" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#c49b71" opacity="0.65"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#b78d63" opacity="0.58"/>
          <path d="M80 120 Q130 132 180 120" stroke="#f7f5f0" stroke-width="7.5" stroke-linecap="round" fill="none"/>
          <path d="M126 126 C106 116, 102 136, 126 129" fill="none" stroke="#efeae0" stroke-width="4" stroke-linecap="round"/>
          <path d="M134 126 C154 116, 158 136, 134 129" fill="none" stroke="#efeae0" stroke-width="4" stroke-linecap="round"/>
          <path d="M126 128 L112 154 M134 128 L148 152" stroke="#efeae0" stroke-width="3.6" stroke-linecap="round"/>
        </svg>`
      },
      wrap_berry: {
        back: `<svg class="bq-wrap-back" viewBox="0 0 260 220" aria-hidden="true">
          <path d="M22 18 L130 0 L238 18 L206 196 L130 218 L54 196 Z" fill="#6e1335" stroke="#530d27" stroke-width="1.2"/>
          <path d="M18 32 L130 6 L242 32 L202 198 L58 198 Z" fill="#8f1d45" stroke="#62122f" stroke-width="1.2"/>
        </svg>`,
        front: `<svg class="bq-wrap-front" viewBox="0 0 260 190" aria-hidden="true">
          <path d="M12 24 L130 66 L248 24 L194 186 L66 186 Z" fill="#8f1d45" stroke="#5e102c" stroke-width="1.3"/>
          <path d="M12 24 L130 66 L104 186 L66 186 Z" fill="#6e1335" opacity="0.62"/>
          <path d="M248 24 L130 66 L156 186 L194 186 Z" fill="#520c26" opacity="0.52"/>
          <path d="M80 120 Q130 132 180 120" stroke="#ffdbe4" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M126 125 C106 112, 96 136, 124 128 C100 140, 108 158, 126 134" fill="#ffdbe4"/>
          <path d="M134 125 C154 112, 164 136, 136 128 C160 140, 152 158, 134 134" fill="#f5c0ce"/>
          <circle cx="130" cy="127" r="6" fill="#fff1f4"/>
        </svg>`
      },
      vase_glass: {
        back: `<svg class="bq-wrap-back" viewBox="0 0 260 220" aria-hidden="true">
          <ellipse cx="130" cy="70" rx="58" ry="12" fill="#d9e8e8" fill-opacity="0.45" stroke="#b6cbcb" stroke-width="1.2"/>
        </svg>`,
        front: `<svg class="bq-wrap-front" viewBox="0 0 260 190" aria-hidden="true">
          <path d="M74 42 C66 86, 54 118, 66 172 C74 184, 186 184, 194 172 C206 118, 194 86, 186 42 Z" fill="rgba(220,238,238,0.42)" stroke="rgba(140,174,174,0.65)" stroke-width="1.8"/>
          <path d="M67 104 C62 128, 62 152, 70 169 C80 179, 180 179, 190 169 C198 152, 198 128, 193 104 C166 110, 94 110, 67 104 Z" fill="rgba(165,212,216,0.35)"/>
          <ellipse cx="130" cy="42" rx="56" ry="10" fill="none" stroke="rgba(140,174,174,0.7)" stroke-width="2"/>
          <path d="M88 58 C82 95, 76 128, 86 164" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.55" fill="none"/>
          <path d="M170 66 C174 96, 178 122, 172 152" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.45" fill="none"/>
        </svg>`
      }
    };

    const chosen = wraps[wrap] || wraps.wrap_ivory;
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
    renderStemSVG,
    renderStemThumbSVG,
    renderBouquetHTML
  };
})(window);
