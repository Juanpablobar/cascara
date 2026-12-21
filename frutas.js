// Datos e ilustraciones de las frutas. Cada textura se dibuja por código en un lienzo de 220 x 450.
'use strict';

const W = 220, H = 450, R = 42;

const FRUTAS = [
  { id: 'pitahaya', nombre: 'Pitahaya', plu: 3040, precio: 449, piel: '#ee2a7b', reverso: '#ffc2da', fondo: '#cdf04e', pre: 'Pita', suf: 'haya', nota: 'Escamas rosas, pulpa llena de puntitos' },
  { id: 'sandia', nombre: 'Sandía', plu: 4032, precio: 449, piel: '#1f7a3a', reverso: '#cfeeb4', fondo: '#ff8a80', pre: 'San', suf: 'día', nota: 'Rayas afuera, verano adentro' },
  { id: 'maracuya', nombre: 'Maracuyá', plu: 4397, precio: 479, piel: '#5b2169', reverso: '#e3c1ea', fondo: '#ffc928', pre: 'Mara', suf: 'cuyá', nota: 'Morada y discreta hasta que la abres' },
  { id: 'naranja', nombre: 'Naranja', plu: 4012, precio: 429, piel: '#f98a0c', reverso: '#ffe6c2', fondo: '#94d6ff', pre: 'Nara', suf: 'ranja', nota: 'Con poros que se sienten al tacto' },
  { id: 'aguacate', nombre: 'Aguacate', plu: 4225, precio: 479, piel: '#2f4a24', reverso: '#d6e59a', fondo: '#ffb27a', pre: 'Agua', suf: 'cate', nota: 'Rugosa por fuera, con todo y hueso' },
  { id: 'kiwi', nombre: 'Kiwi', plu: 4030, precio: 429, piel: '#80592f', reverso: '#e9d3b2', fondo: '#a8e36a', pre: 'Ki', suf: 'wi', nota: 'Acabado de pelusa, no se resbala' },
  { id: 'platano', nombre: 'Plátano', plu: 4011, precio: 429, piel: '#ffd02b', reverso: '#fff4c9', fondo: '#ff9fc6', pre: 'Plata', suf: 'tano', nota: 'Ya viene con pecas, en su punto' },
  { id: 'granada', nombre: 'Granada', plu: 4445, precio: 499, piel: '#c01f35', reverso: '#ffcfc4', fondo: '#7fe0cf', pre: 'Grana', suf: 'nada', nota: 'Guarda más de cien granos rojos' }
];
const fruta = id => FRUTAS.find(f => f.id === id) || FRUTAS[0];

const MODELOS = ['iPhone 17 Pro', 'iPhone 17', 'iPhone 16', 'Galaxy S25', 'Pixel 10'];

function azar(semilla) {
  let a = semilla;
  return (min = 0, max = 1) => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return min + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (max - min);
  };
}
const n1 = v => v.toFixed(1);

// Muchos puntos en un solo trazo: ligero para el navegador
function puntos(r, cuantos, color, grosor, op = 1) {
  let d = '';
  for (let i = 0; i < cuantos; i++) d += `M${n1(r(0, W))} ${n1(r(0, H))}h.01`;
  return `<path d="${d}" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" opacity="${op}"/>`;
}
// Puntos que no se enciman
function separados(r, dist, margen = 0) {
  const lista = [];
  for (let i = 0; i < 2600; i++) {
    const x = r(margen, W - margen), y = r(margen, H - margen);
    if (lista.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 > dist * dist)) lista.push([x, y]);
  }
  return lista;
}
const base = f => `<rect width="${W}" height="${H}" fill="${f}"/>`;
const borde = (color, ancho) => `<rect width="${W}" height="${H}" rx="${R}" fill="none" stroke="${color}" stroke-width="${ancho * 2}"/>`;
const vert = (id, a, b, c) => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/>${c ? `<stop offset=".5" stop-color="${c}"/>` : ''}<stop offset="1" stop-color="${b}"/></linearGradient>`;

const PIEL = {
  pitahaya() {
    const r = azar(7);
    let s = vert('g-pit', '#ff5b9f', '#dc1467') +
      `<linearGradient id="g-esc" x2="0" y2="1"><stop stop-color="#b9e23c"/><stop offset=".3" stop-color="#e8c06a"/><stop offset=".5" stop-color="#ff5d9f"/><stop offset="1" stop-color="#dd1a6c"/></linearGradient>` + base('url(#g-pit)');
    for (let fila = 0; fila < 8; fila++) for (let c = -1; c < 4; c++) {
      const x = c * 74 + (fila % 2 ? 37 : 0) + 18 + r(-5, 5), y = fila * 68 + 42;
      s += `<g transform="translate(${n1(x)} ${y}) rotate(${n1(r(-13, 13))})"><path d="M-32 8C-28-24-9-38 3-72C10-38 30-24 32 8Q0 30-32 8Z" fill="#a50d4d" opacity=".35" transform="translate(5 5)"/><path d="M-32 8C-28-24-9-38 3-72C10-38 30-24 32 8Q0 30-32 8Z" fill="url(#g-esc)"/><path d="M-26 4C-22-22-6-34 2-60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/></g>`;
    }
    return s;
  },
  sandia() {
    const r = azar(21);
    let s = vert('g-san', '#5cb850', '#3f9a45') + base('url(#g-san)');
    for (let i = 0; i < 5; i++) {
      const x = i * 50 + 10; let a = '', b = '';
      for (let y = -10; y <= 470; y += 16) {
        const c = x + Math.sin(y / 38 + i) * 6;
        a += `${a ? 'L' : 'M'}${n1(c - r(6, 17))} ${y}`;
        b = `L${n1(c + r(6, 17))} ${y}` + b;
      }
      s += `<path d="${a}${b}Z" fill="#14562c" stroke="#14562c" stroke-width="5" stroke-linejoin="round"/>`;
      s += `<path d="M${x + 25} -5${Array.from({ length: 15 }, (_, k) => `L${n1(x + 25 + r(-5, 5))} ${k * 34}`).join('')}" fill="none" stroke="#a5dc78" stroke-width="2.5" opacity=".7"/>`;
    }
    return s;
  },
  maracuya() {
    const r = azar(5);
    return vert('g-mar', '#7b3190', '#3c1048') + base('url(#g-mar)') + puntos(r, 170, '#c58fd2', 2.4, .75) + puntos(r, 60, '#e9c8ef', 4, .5) + puntos(r, 26, '#2f0a39', 13, .28);
  },
  naranja() {
    const r = azar(11);
    let a = '', b = '';
    separados(r, 11).forEach(([x, y]) => { a += `M${n1(x)} ${n1(y)}h.01`; b += `M${n1(x - 1.4)} ${n1(y - 1.6)}h.01`; });
    return vert('g-nar', '#ffa62b', '#f27405') + base('url(#g-nar)') +
      `<path d="${a}" stroke="#d65f00" stroke-width="4.6" stroke-linecap="round" opacity=".6"/><path d="${b}" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" opacity=".8"/>` +
      `<g transform="translate(66 372)"><circle r="17" fill="#d65f00" opacity=".45"/><path d="M0-15L4-5 15-4 6 3 9 14 0 8-9 14-6 3-15-4-4-5Z" fill="#5d8f2c"/><circle r="4" fill="#cfe08c"/></g>`;
  },
  aguacate() {
    const r = azar(31);
    let a = '', b = '';
    separados(r, 12).forEach(([x, y]) => { a += `M${n1(x + 1.5)} ${n1(y + 2)}h.01`; b += `M${n1(x)} ${n1(y)}h.01`; });
    return vert('g-agu', '#3f6130', '#233a1b') + base('url(#g-agu)') + `<path d="${a}" stroke="#152510" stroke-width="10" stroke-linecap="round"/><path d="${b}" stroke="#4f7a39" stroke-width="7.5" stroke-linecap="round"/>` + puntos(r, 60, '#a9c66a', 2.4, .7);
  },
  kiwi() {
    const r = azar(17);
    const pelos = (cuantos, color, op) => {
      let d = '';
      for (let i = 0; i < cuantos; i++) d += `M${n1(r(-5, W))} ${n1(r(-5, H))}l${n1(r(-3, 5))} ${n1(r(7, 15))}`;
      return `<path d="${d}" stroke="${color}" stroke-width="1.7" stroke-linecap="round" opacity="${op}"/>`;
    };
    return vert('g-kiw', '#9a6f3d', '#6d4823') + base('url(#g-kiw)') + pelos(520, '#4f3115', .6) + pelos(420, '#d0a46a', .75);
  },
  platano() {
    const r = azar(44);
    let s = `<linearGradient id="g-pla" x2="0" y2="1"><stop stop-color="#ffdf4d"/><stop offset=".7" stop-color="#ffcb1f"/><stop offset="1" stop-color="#c3cf3a"/></linearGradient>` + base('url(#g-pla)') +
      `<path d="M58-5C44 130 44 300 62 455H0V-5Z" fill="#ffe97f"/><path d="M160-5C178 130 178 300 158 455H220V-5Z" fill="#eeae0c"/>`;
    separados(r, 46, 8).forEach(([x, y]) => { const k = r(2, 7); s += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(k)}" ry="${n1(k * r(1, 2.1))}" fill="#7a4715" opacity=".85"/>`; });
    return s + puntos(r, 90, '#8d5a1e', 2.6, .8);
  },
  granada() {
    const r = azar(9);
    return vert('g-gra', '#e23a43', '#98102a') + `<radialGradient id="g-rub" cx=".75" cy=".3" r=".55"><stop stop-color="#ffb24d"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient>` +
      base('url(#g-gra)') + base('url(#g-rub)') + puntos(r, 220, '#ffd9a0', 2.2, .55) + puntos(r, 50, '#7c0a20', 7, .3) +
      `<g transform="translate(72 366)"><path d="M0-34L9-13 32-15 16 3 25 26 0 14-25 26-16 3-32-15-9-13Z" fill="#7c0a20" stroke="#7c0a20" stroke-width="7" stroke-linejoin="round"/><path d="M0-30L8-11 28-13 14 3 21 22 0 12-21 22-14 3-28-13-8-11Z" fill="#f0643c"/><circle r="9" fill="#ffd27a"/></g>`;
  }
};

const PULPA = {
  pitahaya() {
    const r = azar(3);
    return base('#fffafc') + puntos(r, 230, '#241019', 4.4) + puntos(r, 150, '#241019', 2.8, .8) + borde('#ffb3d1', 15) + borde('#ee2a7b', 9);
  },
  sandia() {
    const r = azar(8);
    let s = vert('p-san', '#ff5f62', '#f5353f') + base('url(#p-san)') + puntos(r, 80, '#ff9a94', 5, .5);
    separados(r, 46, 38).forEach(([x, y]) => { s += `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r(-35, 35))})"><path d="M0-10C7-1 7 8 0 9S-7-1 0-10Z" fill="#2a1216"/><path d="M-2 1Q-2-3 0-5" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/></g>`; });
    return s + borde('#ffb9ab', 24) + borde('#f3f8d8', 19) + borde('#2b8a3e', 9);
  },
  maracuya() {
    const r = azar(12);
    let s = vert('p-mar', '#ffd23b', '#ffb000') + base('url(#p-mar)');
    separados(r, 29, 25).forEach(([x, y]) => { s += `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r(0, 180))})"><ellipse rx="20" ry="15" fill="#ff8f00" opacity=".55"/><ellipse rx="16" ry="11" fill="#ffe27a" opacity=".55"/><ellipse rx="9" ry="6.5" fill="#1f1508"/><ellipse cx="-3" cy="-2" rx="2.6" ry="1.4" fill="#fff" opacity=".7"/></g>`; });
    return s + borde('#fff0d2', 17) + borde('#5b2169', 7);
  },
  naranja() {
    const r = azar(2), cx = 110, cy = 250, n = 10;
    let s = vert('p-nar', '#ffab33', '#ff8a0f') + base('url(#p-nar)');
    let v = '';
    for (let i = 0; i < 240; i++) { const a = r(0, 6.283), d = r(35, 280), l = r(10, 22); v += `M${n1(cx + Math.cos(a) * d)} ${n1(cy + Math.sin(a) * d)}l${n1(Math.cos(a) * l)} ${n1(Math.sin(a) * l)}`; }
    s += `<path d="${v}" stroke="#ffd48a" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>`;
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + .15; s += `<path d="M${cx} ${cy}L${n1(cx + Math.cos(a) * 340)} ${n1(cy + Math.sin(a) * 340)}" stroke="#fff3db" stroke-width="7"/>`; }
    return s + `<circle cx="${cx}" cy="${cy}" r="15" fill="#fff3db"/>` + borde('#fff3db', 20) + borde('#f98a0c', 9);
  },
  aguacate() {
    return `<radialGradient id="p-hue" cx=".35" cy=".3" r=".8"><stop stop-color="#c98a4b"/><stop offset=".55" stop-color="#8f5426"/><stop offset="1" stop-color="#5f3314"/></radialGradient>` +
      vert('p-agu', '#f6f0a0', '#eee582') + base('url(#p-agu)') + borde('#dfe67c', 38) + borde('#bfd65a', 25) + borde('#86ad3a', 14) + borde('#2f4a24', 7) +
      `<circle cx="110" cy="250" r="70" fill="#d3cd62"/><circle cx="113" cy="254" r="63" fill="#b9b04c"/><circle cx="110" cy="250" r="60" fill="url(#p-hue)"/><path d="M70 236Q78 206 106 202" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".45"/>`;
  },
  kiwi() {
    const r = azar(19), cx = 110, cy = 250;
    let s = vert('p-kiw', '#93d63f', '#7cc22c') + base('url(#p-kiw)'), v = '';
    for (let i = 0; i < 90; i++) { const a = (i / 90) * 6.283; v += `M${n1(cx + Math.cos(a) * 28)} ${n1(cy + Math.sin(a) * 60)}L${n1(cx + Math.cos(a) * r(70, 110))} ${n1(cy + Math.sin(a) * r(130, 215))}`; }
    s += `<path d="${v}" stroke="#c9ef82" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`;
    for (let i = 0; i < 74; i++) { const a = (i / 74) * 6.283 + r(-.03, .03), k = r(1.32, 1.95); s += `<ellipse transform="translate(${n1(cx + Math.cos(a) * 34 * k)} ${n1(cy + Math.sin(a) * 76 * k)}) rotate(${n1(a * 57.3)})" rx="5" ry="2.7" fill="#1d1a10"/>`; }
    return s + `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="68" fill="#f5f7cf"/><ellipse cx="${cx}" cy="${cy}" rx="17" ry="48" fill="#fffef0"/>` + borde('#6aa823', 13) + borde('#80592f', 7);
  },
  platano() {
    let s = base('#ffd94f');
    for (let f = -1; f < 6; f++) for (let c = -1; c < 3; c++) {
      const x = c * 92 + (f % 2 ? 64 : 110), y = f * 80 + 90 + 80;
      const y2 = y - 80 + 0;
      s += `<g transform="translate(${x} ${y2}) rotate(${(f * 37 + c * 50) % 120})"><circle cx="3" cy="4" r="44" fill="#d99f0c" opacity=".45"/><circle r="43" fill="#fff6d2"/><circle r="36" fill="none" stroke="#f3dc93" stroke-width="3"/>${[0, 120, 240].map(a => `<g transform="rotate(${a})"><path d="M0-3Q8-14 0-26Q-8-14 0-3Z" fill="#f0d27c"/><circle cx="-3" cy="-13" r="1.9" fill="#5a3a17"/><circle cx="3" cy="-18" r="1.9" fill="#5a3a17"/></g>`).join('')}</g>`;
    }
    return s + borde('#ffd02b', 8);
  },
  granada() {
    const r = azar(14), col = ['#c4122f', '#dd2440', '#a80d28', '#ee3f55'];
    let s = base('#6f0719');
    for (let f = 0; f < 21; f++) for (let c = 0; c < 10; c++) {
      const x = c * 25 + (f % 2 ? 12 : 0) + r(-2.5, 2.5), y = f * 22.5 + r(-2, 2), k = col[Math.floor(r(0, 4))];
      s += `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r(-30, 30))})"><path d="M-7-11H7L12 0 7 11H-7L-12 0Z" fill="${k}" stroke="${k}" stroke-width="3" stroke-linejoin="round"/><path d="M-6-7Q-2-10 4-8" stroke="#ffd0d0" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/></g>`;
    }
    return s + `<path d="M-5 150C60 170 80 230 110 250S170 330 225 320M110 250C120 190 170 150 225 140M110 250C90 310 60 350 50 455" stroke="#fbe0b0" stroke-width="10" fill="none" stroke-linecap="round"/>` + borde('#fbe0b0', 17) + borde('#c01f35', 8);
  }
};

function lente(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c0d12"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6b6f7c" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="#1d2a4d"/><circle cx="${x}" cy="${y}" r="${r * .28}" fill="#05060a"/><circle cx="${x - r * .32}" cy="${y - r * .34}" r="${r * .16}" fill="#dfe9ff"/>`;
}
const flash = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff6dc" stroke="#8d8f99" stroke-width="2"/>`;
function camara(modelo) {
  const marco = (x, y, w, h, r) => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="${r + 4}" fill="#000" opacity=".28"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#23242c"/><rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}" rx="${r - 1.5}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".22"/>`;
  switch (modelo) {
    case 'iPhone 17 Pro': return marco(14, 14, 192, 92, 32) + lente(43, 39, 18) + lente(43, 81, 18) + lente(84, 60, 18) + flash(180, 38) + `<circle cx="180" cy="80" r="8" fill="#0c0d12"/>`;
    case 'Pixel 10': return marco(14, 40, 192, 52, 26) + lente(44, 66, 18) + lente(86, 66, 18) + lente(128, 66, 18) + flash(178, 66);
    case 'Galaxy S25': return [40, 86, 132].map(y => `<circle cx="42" cy="${y}" r="23" fill="#000" opacity=".28"/>` + lente(42, y, 19)).join('') + flash(80, 44);
    default: return marco(16, 18, 54, 100, 27) + lente(43, 45, 20) + lente(43, 91, 20) + flash(92, 48);
  }
}

const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function etiqueta(texto, plu, color) {
  const largo = texto.length > 7 ? ` textLength="74" lengthAdjust="spacingAndGlyphs"` : '';
  return `<g transform="translate(155 176) rotate(-11)"><ellipse cx="2" cy="3" rx="49" ry="35" fill="#000" opacity=".25"/><ellipse rx="49" ry="35" fill="#fff"/><ellipse rx="44" ry="30" fill="none" stroke="${color}" stroke-width="2.5"/><g text-anchor="middle" fill="#33091f"><text y="-13" font-family="Figtree,sans-serif" font-weight="700" font-size="9">cáscara</text><text y="8" font-family="'Bagel Fat One',sans-serif" font-size="19"${largo}>${esc(texto)}</text><text y="21" font-family="Figtree,sans-serif" font-weight="700" font-size="9.5">${plu}</text></g></g>`;
}

// Definiciones compartidas: cada textura existe una sola vez y se reutiliza con <use>
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<clipPath id="forma"><rect width="${W}" height="${H}" rx="${R}"/></clipPath>
<clipPath id="media"><path d="M0 0H220V190L0 390Z"/></clipPath>
<linearGradient id="brillo"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".06" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".9" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
<g id="luz"><rect width="${W}" height="${H}" rx="${R}" fill="url(#brillo)"/><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="${R - 2}" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/></g>
${FRUTAS.map(f => `<g id="piel-${f.id}" clip-path="url(#forma)">${PIEL[f.id]()}</g><g id="pulpa-${f.id}" clip-path="url(#forma)">${PULPA[f.id]()}</g>`).join('')}
</defs></svg>`);

const rodaja = id => `<svg viewBox="35 175 150 150" aria-hidden="true"><use href="#pulpa-${id}"/></svg>`;
const botones = color => `<g fill="${color}"><rect x="-4" y="118" width="10" height="34" rx="4"/><rect x="-4" y="162" width="10" height="34" rx="4"/><rect x="${W - 6}" y="136" width="10" height="54" rx="4"/></g>`;
function fundaFija(id, modelo, pulpa = id) {
  const f = fruta(id);
  return `<svg viewBox="-6 -4 232 458" aria-hidden="true">${botones(f.piel)}${pulpa === id ? `<use href="#piel-${id}"/>` : `<use href="#pulpa-${pulpa}"/><g clip-path="url(#media)"><use href="#piel-${id}"/></g>`}<use href="#luz"/>${camara(modelo)}${pulpa === id ? etiqueta(f.nombre, f.plu, f.piel) : ''}</svg>`;
}

// ---- Funda que se pela: la lámina se dobla por la mediatriz entre la esquina y el dedo ----
const CONTORNO = (() => {
  const p = [];
  [[W - R, R, -90], [W - R, H - R, 0], [R, H - R, 90], [R, R, 180]].forEach(([cx, cy, a0]) => {
    for (let i = 0; i <= 10; i++) { const a = (a0 + i * 9) * Math.PI / 180; p.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
  });
  return p;
})();
function recorta(poli, lado) {
  const s = [];
  poli.forEach((a, i) => {
    const b = poli[(i + 1) % poli.length], da = lado(a), db = lado(b);
    if (da >= 0) s.push(a);
    if ((da >= 0) !== (db >= 0)) { const t = da / (da - db); s.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  });
  return s;
}
const ESQ = [W - 8, H - 8], LEJOS = [-920, -1350];
const enT = t => [ESQ[0] + LEJOS[0] * t, ESQ[1] + LEJOS[1] * t];
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
let serie = 0;

class Funda {
  constructor(caja, { giro = 0, reposo = .1, vista = '-6 -4 232 458', agarre = false } = {}) {
    this.caja = caja; this.giro = giro; this.reposo = reposo; this.vista = vista; this.agarre = agarre;
    this.id = 'f' + ++serie; this.p = enT(reposo); this.pelada = false;
  }
  pinta({ piel, pulpa, modelo, texto }) {
    const a = fruta(piel), b = fruta(pulpa), k = this.id;
    this.caja.innerHTML = `<svg viewBox="${this.vista}" aria-hidden="true"><defs><clipPath id="${k}c"><polygon/></clipPath><linearGradient id="${k}g" gradientUnits="userSpaceOnUse"><stop stop-color="${a.piel}"/><stop offset=".12" stop-color="#fff"/><stop offset=".45" stop-color="${a.reverso}"/><stop offset="1" stop-color="${a.reverso}"/></linearGradient></defs>
<g class="giro" transform="rotate(${this.giro} 110 225)"><rect class="sombra" x="14" y="20" width="${W}" height="${H}" rx="${R}"/>${botones(b.piel)}<use href="#pulpa-${b.id}"/><g clip-path="url(#${k}c)"><use href="#piel-${a.id}"/>${etiqueta(texto || (a === b ? a.nombre : injerto(a, b)), a === b ? a.plu : `${a.plu}+${b.plu}`, a.piel)}</g><use href="#luz"/>${camara(modelo)}<polygon class="cae" fill="#1c0512" opacity=".2"/><polygon class="solapa" fill="url(#${k}g)"/>${this.agarre ? '<circle class="agarre" r="52" fill="transparent"/>' : ''}</g></svg>`;
    const q = s => this.caja.querySelector(s);
    this.el = { corte: q('clipPath polygon'), grad: q('defs linearGradient'), cae: q('.cae'), solapa: q('.solapa'), g: q('.giro'), agarre: q('.agarre') };
    this.dobla();
  }
  dobla() {
    const [px, py] = this.p, dx = ESQ[0] - px, dy = ESQ[1] - py, d = Math.hypot(dx, dy) || .001;
    const nx = dx / d, ny = dy / d, mx = (ESQ[0] + px) / 2, my = (ESQ[1] + py) / 2;
    const lado = v => (v[0] - mx) * nx + (v[1] - my) * ny;
    const txt = l => l.map(v => n1(v[0]) + ',' + n1(v[1])).join(' ');
    const e = this.el;
    e.corte.setAttribute('points', txt(recorta(CONTORNO, v => -lado(v))) || '0,0');
    const vuelta = d < 3 ? [] : recorta(CONTORNO, lado).map(v => { const s = 2 * lado(v); return [v[0] - s * nx, v[1] - s * ny]; });
    e.solapa.setAttribute('points', txt(vuelta));
    e.cae.setAttribute('points', txt(vuelta.map(v => [v[0] + 5, v[1] + 9])));
    const op = Math.max(0, Math.min(1, 1 - (d - 800) / 500));
    e.solapa.setAttribute('opacity', op); e.cae.setAttribute('opacity', op * .2);
    [['x1', mx], ['y1', my], ['x2', px], ['y2', py]].forEach(([n, v]) => e.grad.setAttribute(n, n1(v)));
    if (e.agarre) { e.agarre.setAttribute('cx', Math.max(20, Math.min(W, px))); e.agarre.setAttribute('cy', Math.max(20, Math.min(H, py))); }
  }
  hacia(destino, ms = 700) {
    cancelAnimationFrame(this.cuadro);
    if (sinMovimiento.matches) { this.p = destino; return this.dobla(); }
    const de = this.p.slice(), t0 = performance.now();
    const paso = ahora => {
      const t = Math.max(0, Math.min(1, (ahora - t0) / ms)), s = t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2;
      this.p = [de[0] + (destino[0] - de[0]) * s, de[1] + (destino[1] - de[1]) * s];
      this.dobla();
      if (t < 1) this.cuadro = requestAnimationFrame(paso);
    };
    this.cuadro = requestAnimationFrame(paso);
  }
  pela(si = !this.pelada) {
    this.pelada = si; this.hacia(enT(si ? 1 : this.reposo), 1000);
    this.alCambiar && this.alCambiar(si);
  }
  asoma(si) { if (!this.pelada) this.hacia(enT(si ? .24 : this.reposo), 450); }
  arrastrable() {
    let resta = null;
    const pos = ev => new DOMPoint(ev.clientX, ev.clientY).matrixTransform(this.el.g.getScreenCTM().inverse());
    this.caja.addEventListener('pointerdown', ev => {
      if (!ev.target.closest('.agarre') || this.pelada) return;
      cancelAnimationFrame(this.cuadro);
      const q = pos(ev); resta = [q.x - this.p[0], q.y - this.p[1]];
      this.caja.setPointerCapture(ev.pointerId); this.caja.classList.add('jalando');
    });
    this.caja.addEventListener('pointermove', ev => {
      if (!resta) return;
      const q = pos(ev); this.p = [q.x - resta[0], q.y - resta[1]]; this.dobla();
    });
    const suelta = () => {
      if (!resta) return;
      resta = null; this.caja.classList.remove('jalando');
      this.pela(Math.hypot(ESQ[0] - this.p[0], ESQ[1] - this.p[1]) > 300);
    };
    this.caja.addEventListener('pointerup', suelta);
    this.caja.addEventListener('pointercancel', suelta);
  }
}
const injerto = (a, b) => a === b ? a.nombre : a.pre + b.suf;
