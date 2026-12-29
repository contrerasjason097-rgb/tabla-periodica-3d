const $ = (s) => document.querySelector(s);
const N = (n) => n.toLocaleString('es-MX');
const EL = [["H","Hidrógeno"],["He","Helio"],["Li","Litio"],["Be","Berilio"],["B","Boro"],["C","Carbono"],["N","Nitrógeno"],["O","Oxígeno"],["F","Flúor"],["Ne","Neón"],["Na","Sodio"],["Mg","Magnesio"],["Al","Aluminio"],["Si","Silicio"],["P","Fósforo"],["S","Azufre"],["Cl","Cloro"],["Ar","Argón"],["K","Potasio"],["Ca","Calcio"],["Sc","Escandio"],["Ti","Titanio"],["V","Vanadio"],["Cr","Cromo"],["Mn","Manganeso"],["Fe","Hierro"],["Co","Cobalto"],["Ni","Níquel"],["Cu","Cobre"],["Zn","Zinc"],["Ga","Galio"],["Ge","Germanio"],["As","Arsénico"],["Se","Selenio"],["Br","Bromo"],["Kr","Kriptón"],["Rb","Rubidio"],["Sr","Estroncio"],["Y","Itrio"],["Zr","Circonio"],["Nb","Niobio"],["Mo","Molibdeno"],["Tc","Tecnecio"],["Ru","Rutenio"],["Rh","Rodio"],["Pd","Paladio"],["Ag","Plata"],["Cd","Cadmio"],["In","Indio"],["Sn","Estaño"],["Sb","Antimonio"],["Te","Telurio"],["I","Yodo"],["Xe","Xenón"],["Cs","Cesio"],["Ba","Bario"],["La","Lantano"],["Ce","Cerio"],["Pr","Praseodimio"],["Nd","Neodimio"],["Pm","Prometio"],["Sm","Samario"],["Eu","Europio"],["Gd","Gadolinio"],["Tb","Terbio"],["Dy","Disprosio"],["Ho","Holmio"],["Er","Erbio"],["Tm","Tulio"],["Yb","Iterbio"],["Lu","Lutecio"],["Hf","Hafnio"],["Ta","Tantalio"],["W","Tungsteno"],["Re","Renio"],["Os","Osmio"],["Ir","Iridio"],["Pt","Platino"],["Au","Oro"],["Hg","Mercurio"],["Tl","Talio"],["Pb","Plomo"],["Bi","Bismuto"],["Po","Polonio"],["At","Ástato"],["Rn","Radón"],["Fr","Francio"],["Ra","Radio"],["Ac","Actinio"],["Th","Torio"],["Pa","Protactinio"],["U","Uranio"],["Np","Neptunio"],["Pu","Plutonio"],["Am","Americio"],["Cm","Curio"],["Bk","Berkelio"],["Cf","Californio"],["Es","Einstenio"],["Fm","Fermio"],["Md","Mendelevio"],["No","Nobelio"],["Lr","Laurencio"],["Rf","Rutherfordio"],["Db","Dubnio"],["Sg","Seaborgio"],["Bh","Bohrio"],["Hs","Hasio"],["Mt","Meitnerio"],["Ds","Darmstatio"],["Rg","Roentgenio"],["Cn","Copernicio"],["Nh","Nihonio"],["Fl","Flerovio"],["Mc","Moscovio"],["Lv","Livermorio"],["Ts","Teneso"],["Og","Oganesón"]];
const MOL = {"H2O":"Agua","NaCl":"Sal de mesa","CO2":"Dióxido de carbono","O2":"Oxígeno del aire","CH4":"Metano","NH3":"Amoniaco","H2":"Hidrógeno gaseoso","N2":"Nitrógeno del aire","O3":"Ozono","H2O2":"Agua oxigenada","CO":"Monóxido de carbono","Cl2":"Cloro gaseoso","HCl":"Cloruro de hidrógeno","HF":"Fluoruro de hidrógeno","H2S":"Sulfuro de hidrógeno","SO2":"Dióxido de azufre","C2H6":"Etano","C3H8":"Propano","C2H6O":"Alcohol etílico","KCl":"Cloruro de potasio","NaF":"Fluoruro de sodio","LiF":"Fluoruro de litio","MgO":"Óxido de magnesio","CaO":"Cal viva","Al2O3":"Óxido de aluminio","HBr":"Bromuro de hidrógeno","Br2":"Bromo líquido","Fe2O3":"Óxido de hierro","CaCl2":"Cloruro de calcio","MgCl2":"Cloruro de magnesio","Na2S":"Sulfuro de sodio","Li2O":"Óxido de litio"};
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fecha = (d) => { const [, m, x] = d.split('-'); return +x + ' ' + MES[m - 1]; };
const nodo = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
function lugar(z){
  if(z===1)return[1,1]; if(z===2)return[1,18];
  if(z>=57&&z<=71)return[6,null]; if(z>=89&&z<=103)return[7,null];
  const ini=[0,0,3,11,19,37,55,87]; let p=7; while(z<ini[p])p--;
  const k=z-ini[p]+1;
  if(p<4)return[p,k<=2?k:k+10];
  if(p<6)return[p,k];
  return[p,k<=2?k:k-14];
}
function tipoDe(z,g){
  if([1,6,7,8,15,16,34].includes(z))return"nometal";
  if([5,14,32,33,51,52].includes(z))return"metaloide";
  if(z>=57&&z<=71)return"lantanido"; if(z>=89&&z<=103)return"actinido";
  if(z>=109&&z!==112)return"desconocido";
  if(g===1)return"alcalino"; if(g===2)return"alcalinoterreo";
  if(g<=12)return"transicion"; if(g===17)return"halogeno"; if(g===18)return"noble";
  return"postransicion";
}

let dias = 30, datos = null;
try { dias = +localStorage.getItem('tabla-dias') || 30; } catch { /* sin almacenamiento */ }
function techo(m) { if (m <= 4) return 4; const p = 10 ** Math.floor(Math.log10(m)); return [1, 2, 4, 5, 8, 10].map((x) => x * p).find((x) => x >= m); }
function columnas(caja, filas, uno, cada) { // filas: [etiqueta, valor, texto largo]
  const W = Math.max(300, caja.clientWidth), H = caja.classList.contains('baja') ? 180 : 260, I = 44, B = 26, A = 10, s = 'http://www.w3.org/2000/svg';
  const el = (t, o, x) => { const e = document.createElementNS(s, t); for (const k in o) e.setAttribute(k, o[k]); if (x !== undefined) e.textContent = x; return e; };
  const max = techo(Math.max(...filas.map((f) => f[1]))), y = (v) => A + (H - A - B) * (1 - v / max), p = (W - I) / filas.length, an = Math.min(28, Math.max(1.5, p - 2));
  const g = el('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Gráfica de ${uno[1]}. Total: ${N(filas.reduce((t, f) => t + f[1], 0))}.` });
  [0, .25, .5, .75, 1].forEach((k) => { const v = max * k; if (!Number.isInteger(v)) return; g.append(el('line', { x1: I, x2: W, y1: y(v), y2: y(v), class: k ? 'reja' : 'base' }), el('text', { x: I - 8, y: y(v) + 4, 'text-anchor': 'end' }, N(v))); });
  filas.forEach(([e, v, largo], i) => {
    const x = I + p * i + (p - an) / 2, alto = H - B - y(v), r = Math.min(4, an / 2, alto);
    const z = el('g', { class: 'col' });
    if (v) z.append(el('path', { d: `M${x},${H - B}V${y(v) + r}q0,${-r} ${r},${-r}h${an - 2 * r}q${r},0 ${r},${r}V${H - B}z` }));
    const t = el('rect', { x: I + p * i, y: A, width: p, height: H - A - B, class: 'toque' });
    const ver = (ev) => globo(`${largo}: ${N(v)} ${uno[v === 1 ? 0 : 1]}`, ev);
    t.addEventListener('pointermove', ver); t.addEventListener('pointerdown', ver); t.addEventListener('pointerleave', () => globo());
    z.append(t); g.append(z);
    if (i % cada === 0) g.append(el('text', { x: I + p * i + p / 2, y: H - 6, 'text-anchor': 'middle' }, e));
  });
  caja.replaceChildren(g);
}
function globo(t, ev) {
  const g = $('#globo'); g.hidden = !t; if (!t) return;
  g.textContent = t; const a = g.offsetWidth;
  g.style.left = Math.min(innerWidth - a - 8, Math.max(8, ev.clientX - a / 2)) + 'px'; g.style.top = Math.max(8, ev.clientY - 48) + 'px';
}

function barras(id, filas, vacio, enlace) {
  const c = $(id); c.replaceChildren();
  if (!filas.length) return c.append(nodo('p', 'vacio', vacio));
  const max = Math.max(...filas.map((f) => f[1])), l = nodo('ol', 'barras');
  filas.forEach(([t, n, href]) => {
    const li = nodo('li'), b = nodo('i');
    const a = enlace && href ? nodo('a', '', t) : nodo('span', '', t); if (a.tagName === 'A') { a.href = href; a.target = '_blank'; }
    b.style.width = Math.max(1, (n / max) * 100) + '%';
    li.append(a, nodo('b', '', N(n)), b); l.append(li);
  });
  c.append(l);
}


function mapa() {
  const c = $('#mapa'), v = datos.elementos, max = Math.max(1, ...Object.values(v)); c.replaceChildren();
  EL.forEach(([sim, nom], i) => {
    const z = i + 1, [per, gru] = lugar(z), n = v[z] || 0, d = nodo('div', n ? 'el hay' : 'el', sim);
    d.style.setProperty('--c', `var(--${tipoDe(z, gru)})`);
    d.style.setProperty('--v', n ? (0.45 + 0.55 * (n / max)).toFixed(2) : 0);
    d.style.gridColumn = gru || (per === 6 ? z - 57 : z - 89) + 3;
    d.style.gridRow = gru ? per : per + 3;
    if (n) d.append(nodo('small', '', N(n)));
    const ver = (ev) => globo(`${nom}: ${N(n)} ${n === 1 ? 'vez' : 'veces'}`, ev);
    d.addEventListener('pointermove', ver); d.addEventListener('pointerdown', ver); d.addEventListener('pointerleave', () => globo());
    c.append(d);
  });
  const h = nodo('div', 'hueco'); h.style.gridRow = 8; c.append(h);
  const top = Object.entries(v).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([z, n]) => `${EL[z - 1][1]} (${N(n)})`);
  $('#top').textContent = top.length ? 'Los primeros: ' + top.join(', ') + '.' : 'Cuando alguien toque un elemento, aquí se ilumina.';
}
function pintar() {
  document.querySelectorAll('#periodo button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.d === dias));
  $('#visitas').textContent = N(datos.visitas); $('#visitantes').textContent = N(datos.visitantes);
  $('#ahora').textContent = datos.ahora === 0 ? 'Nadie en la página ahora' : datos.ahora === 1 ? '1 persona en la página ahora' : `${datos.ahora} personas en la página ahora`;
  mapa();
  let s = datos.serie.map((f) => [fecha(f[0]), f[1], fecha(f[0])]);
  if (dias === 365) {
    const m = new Map(); datos.serie.forEach((f) => { const k = f[0].slice(0, 7); m.set(k, (m.get(k) || 0) + f[1]); });
    s = [...m].map(([k, v]) => { const [a, x] = k.split('-'); return [MES[x - 1], v, MES[x - 1] + ' ' + a]; });
  }
  $('#t-serie').textContent = dias === 365 ? 'Visitas por mes' : dias === 1 ? 'Visitas de hoy' : 'Visitas por día';
  columnas($('#serie'), s, ['visita', 'visitas'], Math.ceil(s.length / Math.max(2, Math.floor($('#serie').clientWidth / 64))));
  columnas($('#hora'), datos.hora.map((v, h) => [h + ' h', v, `De ${h}:00 a ${h}:59`]), ['visita', 'visitas'], $('#hora').clientWidth < 500 ? 6 : 3);
  const nada = 'Todavía no hay datos en este periodo.';
  barras('#sustancias', datos.sustancias.map(([f, n]) => [MOL[f] || f, n]), 'Todavía nadie ha unido átomos en este periodo.');
  barras('#origen', datos.origen, nada); barras('#dispositivo', datos.dispositivo, nada); barras('#zona', datos.zona, nada);
}
const API = 'https://plantillas-excell.com/tabla-api/';
const guarda = (v) => { try { if (v === undefined) return localStorage.getItem('panel-llave') || ''; localStorage.setItem('panel-llave', v); } catch { /* sin almacenamiento */ } return v || ''; };
let llave = guarda(), nueva = false, reloj;
// El cuerpo va como texto para que el navegador no necesite una consulta previa.
const pedir = async (cuerpo) => { const r = await fetch(API, { method: 'POST', body: JSON.stringify(cuerpo), cache: 'no-store' }); return { estado: r.status, j: await r.json() }; };
const fallo = (t) => { $('#p-error').textContent = t; $('#p-error').hidden = !t; };
async function puerta() {
  clearInterval(reloj); llave = guarda(''); $('#panel').hidden = true; $('#puerta').hidden = false;
  try { nueva = (await pedir({ accion: 'estado' })).j.nueva; } catch { return fallo('No se pudo conectar. Recarga la página en un momento.'); }
  $('#p-titulo').textContent = nueva ? 'Crea tu contraseña' : 'Visitas de tu tabla';
  $('#l-codigo').hidden = $('#l-repite').hidden = !nueva;
  $('#p-boton').textContent = nueva ? 'Crear contraseña' : 'Entrar';
  $('#p-clave').autocomplete = nueva ? 'new-password' : 'current-password';
}
$('#p-form').addEventListener('submit', async (ev) => {
  ev.preventDefault(); fallo('');
  const clave = $('#p-clave').value;
  if (nueva && clave.length < 10) return fallo('Usa al menos 10 caracteres.');
  if (nueva && clave !== $('#p-repite').value) return fallo('Las contraseñas no son iguales.');
  try {
    const { j } = await pedir({ accion: nueva ? 'crear' : 'entrar', clave, codigo: $('#p-codigo').value });
    if (!j.llave) return fallo(j.error || 'No se pudo entrar.');
    llave = guarda(j.llave); $('#p-form').reset(); entrar();
  } catch { fallo('No se pudo conectar. Inténtalo otra vez.'); }
});
async function cargar() {
  try {
    const { estado, j } = await pedir({ accion: 'datos', dias: String(dias), llave });
    if (estado === 401) return puerta();
    if (estado !== 200) throw 0;
    datos = j; $('#aviso').hidden = true; pintar();
  } catch { $('#aviso').textContent = 'No se pudieron cargar los datos. Revisa tu conexión; lo intento de nuevo en un minuto.'; $('#aviso').hidden = false; }
}
function entrar() { $('#puerta').hidden = true; $('#panel').hidden = false; cargar(); clearInterval(reloj); reloj = setInterval(() => { if (!document.hidden) cargar(); }, 60000); }
$('#periodo').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { dias = +b.dataset.d; try { localStorage.setItem('tabla-dias', dias); } catch { /* sin almacenamiento */ } cargar(); } });
$('#salir').addEventListener('click', async () => { try { await pedir({ accion: 'salir', llave }); } catch { /* se borra igual aquí */ } puerta(); });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => datos && pintar(), 150); });
if (llave) entrar(); else puerta();
