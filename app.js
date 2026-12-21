'use strict';

const $ = s => document.querySelector(s);
const pesos = n => '$' + n.toLocaleString('es-MX');
const guarda = (k, v) => { try { localStorage.setItem('cascara-' + k, JSON.stringify(v)); } catch { /* modo privado */ } };
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem('cascara-' + k)) ?? d; } catch { return d; } };

const PRECIO_INJERTO = 549, ENVIO = 99, ENVIO_GRATIS = 800;
let modelo = MODELOS.includes(lee('modelo')) ? lee('modelo') : MODELOS[0];
let actual = 'pitahaya';
const mezcla = { piel: 'kiwi', pulpa: 'granada', texto: '' };

/* Héroe */
const heroe = new Funda($('#funda-heroe'), { giro: 7, reposo: .13, vista: '-30 -10 280 470', agarre: true });
heroe.arrastrable();
heroe.alCambiar = si => {
  $('#pelar-heroe').textContent = si ? 'Volver a cerrar' : 'Pelar';
  $('#pista').classList.toggle('fuera', si);
};
$('#pelar-heroe').onclick = () => heroe.pela();

const botonRodaja = (f, activa) => `<button class="rodaja" type="button" data-id="${f.id}" style="--c:${f.piel}" aria-label="${f.nombre}" title="${f.nombre}" aria-pressed="${activa}">${rodaja(f.id)}</button>`;
function marca(caja, id) { caja.querySelectorAll('.rodaja').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); }

$('#selector-heroe').innerHTML = FRUTAS.map(f => botonRodaja(f, f.id === actual)).join('');
$('#selector-heroe').onclick = ev => {
  const b = ev.target.closest('.rodaja'); if (!b) return;
  actual = b.dataset.id; marca($('#selector-heroe'), actual);
  heroe.p = enT(.3); heroe.pelada = false; heroe.alCambiar(false);
  pintaTema(); heroe.hacia(enT(heroe.reposo), 600);
};
function pintaTema() {
  const f = fruta(actual);
  document.documentElement.style.setProperty('--fondo', f.fondo);
  $('meta[name=theme-color]').content = f.fondo;
  heroe.pinta({ piel: actual, pulpa: actual, modelo });
  pintaCapas();
}

/* carcasa <-> cáscara: solo cambian de lugar la R y la S */
const palabra = $('#palabra'), letras = [...palabra.children];
const orden = { cascara: letras, carcasa: [0, 1, 5, 3, 4, 2, 6].map(i => letras[i]) };
let estado = 'cascara';
function escribe(cual, animar = true) {
  if (cual === estado) return;
  const antes = letras.map(l => l.offsetLeft);
  const acento = () => { letras[1].textContent = estado === 'cascara' ? 'á' : 'a'; };
  palabra.append(...orden[cual]); estado = cual;
  if (!animar || sinMovimiento.matches) return acento();
  setTimeout(acento, 450);
  letras.forEach((l, i) => {
    const dx = antes[i] - l.offsetLeft, salto = i === 2 ? -.55 : i === 5 ? .45 : 0;
    l.animate([{ transform: `translate(${dx}px,0)` }, { transform: `translate(${dx / 2}px,${salto}em) rotate(${salto * 40}deg)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.5,0,.2,1)' });
  });
}
let vuelta;
function juega(espera) {
  clearTimeout(vuelta); vuelta = setTimeout(() => escribe('cascara'), espera);
}
palabra.onclick = () => { escribe('carcasa'); juega(1700); };
document.fonts.ready.then(() => { if (!sinMovimiento.matches) { escribe('carcasa', false); juega(900); } });

/* Catálogo */
$('#catalogo').innerHTML = FRUTAS.map(f => `<li style="--f:${f.fondo}"><button class="funda" type="button" aria-label="Pelar o cerrar la carcasa ${f.nombre}"></button><div class="ficha"><h3>${f.nombre}</h3><strong>${pesos(f.precio)}</strong><p>${f.nota}</p><button class="boton" type="button" data-id="${f.id}" aria-label="Agregar ${f.nombre} a la bolsa">Agregar</button></div></li>`).join('');
const fundas = [...document.querySelectorAll('#catalogo .funda')].map((caja, i) => {
  const f = new Funda(caja, { giro: i % 2 ? 4 : -4 });
  caja.onclick = () => f.pela();
  caja.onpointerenter = ev => ev.pointerType === 'mouse' && f.asoma(true);
  caja.onpointerleave = ev => ev.pointerType === 'mouse' && f.asoma(false);
  return f;
});
const pintaCatalogo = () => fundas.forEach((f, i) => f.pinta({ piel: FRUTAS[i].id, pulpa: FRUTAS[i].id, modelo }));
$('#catalogo').addEventListener('click', ev => {
  const b = ev.target.closest('[data-id]'); if (b) agrega({ piel: b.dataset.id, pulpa: b.dataset.id, texto: '', modelo });
});

document.querySelectorAll('.modelo').forEach(s => {
  s.innerHTML = MODELOS.map(m => `<option>${m}</option>`).join('');
  s.value = modelo;
  s.onchange = () => {
    modelo = s.value; guarda('modelo', modelo);
    document.querySelectorAll('.modelo').forEach(o => { o.value = modelo; });
    pintaTema(); pintaCatalogo(); pintaInjerto();
  };
});

/* Anatomía: tres capas en perspectiva */
function pintaCapas() {
  const f = fruta(actual), plano = 'scale(1 .56) rotate(-40) translate(-110 -225)';
  const placa = (y, i, contenido, canto) => `<g class="capa" data-i="${i}"><g transform="translate(260 ${y + 60})" opacity=".3"><g transform="${plano}"><rect width="220" height="450" rx="42"/></g></g>${[14, 10, 6, 3].map(k => `<g transform="translate(260 ${y + k})"><g transform="${plano}"><rect width="220" height="450" rx="42" fill="${canto}"/></g></g>`).join('')}<g transform="translate(260 ${y})"><g transform="${plano}">${contenido}</g></g></g>`;
  const forro = `<rect width="220" height="450" rx="42" fill="#fff"/><rect x="10" y="10" width="200" height="430" rx="34" fill="${f.reverso}"/><circle cx="110" cy="235" r="62" fill="none" stroke="${f.piel}" stroke-width="12" opacity=".55"/><path d="M110 312v52" stroke="${f.piel}" stroke-width="12" stroke-linecap="round" opacity=".55"/>`;
  $('#dibujo-capas').innerHTML = `<svg viewBox="0 0 520 660" aria-hidden="true">${placa(490, 2, forro, '#c9b3be')}${placa(320, 1, `<use href="#pulpa-${f.id}"/>`, f.reverso)}${placa(150, 0, `<use href="#piel-${f.id}"/>`, f.piel)}</svg>`;
}
document.querySelectorAll('[data-capa]').forEach(d => {
  const mueve = si => () => $(`.capa[data-i="${d.dataset.capa}"]`).classList.toggle('alta', si);
  d.onpointerenter = mueve(true); d.onpointerleave = mueve(false);
});

/* Injertos */
const obra = new Funda($('#funda-injerto'), { giro: -5, reposo: .27, vista: '-20 -10 262 474' });
$('#funda-injerto').onclick = () => obra.pela();
[['piel', $('#elige-piel')], ['pulpa', $('#elige-pulpa')]].forEach(([parte, caja]) => {
  caja.innerHTML = FRUTAS.map(f => botonRodaja(f, false)).join('');
  if (parte === 'piel') caja.querySelectorAll('use').forEach((u, i) => u.setAttribute('href', '#piel-' + FRUTAS[i].id));
  caja.onclick = ev => { const b = ev.target.closest('.rodaja'); if (b) { mezcla[parte] = b.dataset.id; pintaInjerto(); } };
});
const esInjerto = l => l.piel !== l.pulpa;
const precioDe = l => esInjerto(l) || l.texto ? PRECIO_INJERTO : fruta(l.piel).precio;
function pintaInjerto() {
  const a = fruta(mezcla.piel), b = fruta(mezcla.pulpa);
  marca($('#elige-piel'), a.id); marca($('#elige-pulpa'), b.id);
  $('#de-piel').textContent = a.nombre.toLowerCase(); $('#de-pulpa').textContent = b.nombre.toLowerCase();
  $('#nombre-injerto').textContent = injerto(a, b);
  $('#agregar-injerto').textContent = `Agregar por ${pesos(precioDe(mezcla))}`;
  $('#injertos').style.setProperty('--f2', a.fondo);
  obra.pinta({ ...mezcla, modelo });
}
$('#texto').oninput = ev => { mezcla.texto = ev.target.value.trim(); pintaInjerto(); };
$('#sorpresa').onclick = () => {
  const otra = no => { let f; do f = FRUTAS[Math.floor(Math.random() * FRUTAS.length)].id; while (f === no); return f; };
  mezcla.piel = otra(mezcla.piel); mezcla.pulpa = otra(mezcla.piel);
  if (obra.pelada) obra.pela(false);
  pintaInjerto();
};
$('#agregar-injerto').onclick = () => agrega({ ...mezcla, modelo });

/* Bolsa */
let bolsa = lee('bolsa', []);
bolsa = Array.isArray(bolsa) ? bolsa.filter(l => l && PIEL[l.piel] && PULPA[l.pulpa] && MODELOS.includes(l.modelo) && l.n > 0) : [];
const clave = l => [l.piel, l.pulpa, l.texto, l.modelo].join('|');
const nombreDe = l => injerto(fruta(l.piel), fruta(l.pulpa));
let temporizador;
function avisa(t) {
  $('#aviso').textContent = t; $('#aviso').classList.add('visible');
  clearTimeout(temporizador); temporizador = setTimeout(() => $('#aviso').classList.remove('visible'), 2400);
}
function agrega(l) {
  const ya = bolsa.find(x => clave(x) === clave(l));
  if (ya) ya.n++; else bolsa.push({ ...l, n: 1 });
  pintaBolsa(); avisa(`${nombreDe(l)} está en tu bolsa`);
}
function pintaBolsa() {
  guarda('bolsa', bolsa);
  const piezas = bolsa.reduce((s, l) => s + l.n, 0), suma = bolsa.reduce((s, l) => s + l.n * precioDe(l), 0);
  $('#cuenta').textContent = piezas;
  $('#abrir-bolsa').setAttribute('aria-label', `Abrir bolsa, ${piezas} ${piezas === 1 ? 'pieza' : 'piezas'}`);
  $('#renglones').innerHTML = bolsa.map((l, i) => `<li><div class="mini">${fundaFija(l.piel, l.modelo, l.pulpa)}</div><div><b>${nombreDe(l)}</b><small>${l.modelo}${esInjerto(l) ? `, pulpa de ${fruta(l.pulpa).nombre.toLowerCase()}` : ''}${l.texto ? `, etiqueta «${esc(l.texto)}»` : ''}</small></div><strong>${pesos(precioDe(l) * l.n)}</strong><div class="cantidad"><button type="button" data-i="${i}" data-d="-1" aria-label="Quitar una">−</button><span>${l.n}</span><button type="button" data-i="${i}" data-d="1" aria-label="Agregar una">+</button><button type="button" class="quitar" data-i="${i}" data-d="0">Eliminar</button></div></li>`).join('');
  const envio = suma >= ENVIO_GRATIS ? 0 : ENVIO;
  $('#cierre').innerHTML = piezas
    ? `<p>${envio ? `Envío ${pesos(envio)}. Te faltan ${pesos(ENVIO_GRATIS - suma)} para que sea gratis.` : 'Tu envío es gratis.'}</p><p class="total"><span>Total</span><span>${pesos(suma + envio)}</span></p><button class="boton" type="button" id="pagar">Terminar pedido</button>`
    : `<div class="vacia"><p>Todavía no hay fruta aquí.</p><button class="boton" type="button" id="ver-frutas">Ver las ocho frutas</button></div>`;
}
$('#renglones').onclick = ev => {
  const b = ev.target.closest('[data-i]'); if (!b) return;
  const l = bolsa[b.dataset.i], d = +b.dataset.d;
  l.n = d ? l.n + d : 0;
  bolsa = bolsa.filter(x => x.n > 0); pintaBolsa();
  ($(`#renglones [data-i="${b.dataset.i}"][data-d="${d}"]`) || $('#cerrar-bolsa')).focus();
};
$('#cierre').onclick = ev => {
  if (ev.target.id === 'ver-frutas') { $('#bolsa').close(); $('#frutas').scrollIntoView(); }
  if (ev.target.id === 'pagar') $('#cierre').innerHTML = '<p><b>Hasta aquí llega la demostración.</b> Cáscara es una marca ficticia, así que no se cobra ni se envía nada. Tu bolsa sigue guardada en este navegador.</p>';
};
$('#abrir-bolsa').onclick = () => { pintaBolsa(); $('#bolsa').showModal(); };
$('#cerrar-bolsa').onclick = () => $('#bolsa').close();
$('#bolsa').onclick = ev => { if (ev.target === $('#bolsa') && ev.clientX < $('#bolsa').getBoundingClientRect().left) $('#bolsa').close(); };

/* Puestos: horario según la hora del centro de México */
const PUESTOS = [
  { ciudad: 'Ciudad de México', lugar: 'Mercado del Huerto, pasillo 3, local 14. Roma Norte.', extra: 'Mica al momento e injertos en vivo', abre: 10, cierra: 20, c: '#ee2a7b', b: '#ffd9e8', f: ['sandia', 'pitahaya', 'naranja'] },
  { ciudad: 'Guadalajara', lugar: 'Plaza Las Semillas, planta baja. Colonia Americana.', extra: 'Mica al momento y composta', abre: 11, cierra: 20, c: '#f98a0c', b: '#ffe9c4', f: ['maracuya', 'platano', 'aguacate'] },
  { ciudad: 'Oaxaca', lugar: 'Patio La Pepita, puesto 6. Barrio de Jalatlaco.', extra: 'Injertos en vivo y composta', abre: 10, cierra: 19, c: '#1f7a3a', b: '#dff3cf', f: ['granada', 'kiwi', 'pitahaya'] }
];
const hora = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'America/Mexico_City' }).format(new Date());
$('#lista-puestos').innerHTML = PUESTOS.map(p => {
  const si = hora >= p.abre && hora < p.cierra;
  return `<li class="puesto" style="--c:${p.c};--b:${p.b}"><div class="toldo" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="mostrador" aria-hidden="true">${p.f.map(x => fundaFija(x, modelo)).join('')}</div><div class="datos"><h3>${p.ciudad}</h3><p>${p.lugar}</p><p>${p.extra}</p><p class="estado${si ? ' abierto' : ''}">${si ? `Abierto, cierra a las ${p.cierra}:00` : `Cerrado, abre a las ${p.abre}:00`}</p></div></li>`;
}).join('');

pintaTema(); pintaCatalogo(); pintaInjerto(); pintaBolsa();
