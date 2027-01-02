/* Round 2 shared renderer. Each page defines window.T (theme) before loading this file. */
(function () {
var T = window.T;
var root = document.documentElement.style;
['bg','surf','line','out','mut','tx','sig','danger'].forEach(function (k) { root.setProperty('--' + k, T[k]); });
document.body.className = T.id;

/* ---------- invented data, same seeds and date as round 1 (Wed 15 Sep 2027 = day 258) ---------- */
var TODAY = 258, SEL = 251;
function rnd(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
var H = [], S = [0], M = [0], i, k, d;
[.8, .55, .7, .4].forEach(function (p, i) {
  var r = rnd(1009 + i * 7919), a = [0];
  for (var k = 0; k < 20; k++) r();
  for (var d = 1; d <= 365; d++) a.push(r() < p ? 1 : 0);
  a[TODAY] = [1, 0, 1, 0][i];
  H.push(a);
});
var rs = rnd(4201), rm = rnd(7717);
for (k = 0; k < 20; k++) { rs(); rm(); }
for (d = 1; d <= 365; d++) {
  var v = rs(), w = rs();
  S.push(v < .06 ? null : 50 + Math.floor(w * 115));
  var x = rm(), y = rm();
  M.push(x < .05 ? null : y < .18 ? 0 : y < .58 ? 1 : y < .7 ? 2 : y < .82 ? 3 : y < .9 ? 4 : 5);
}
S[TODAY] = 80; M[TODAY] = 1;
var MN = ['Muy bien', 'Bien', 'Inestable', 'Triste', 'Ira', 'Fatal'];

/* ---------- SVG ---------- */
var G = {
  home: '0001000 0011100 0111110 1111111 0110110 0110110 0110110',
  track: '1101101 1101101 0000000 1101101 1101101 0000000 1101101',
  pet: '0100010 1110111 0100010 0011100 0111110 1111111 0110110',
  food: '0001000 0011100 0001000 0000000 1111111 0111110 0011100',
  sport: '0000000 0001000 0011000 1110101 0000111 0000010 0000000',
  leisure: '0100000 0110000 0111100 0111110 0111100 0110000 0100000',
  board: '1111111 1000001 1010001 1001001 1000101 1000001 1111111',
  set: '0010000 1111111 0010000 0000000 0000100 1111111 0000100',
  more: '0000000 0000000 0000000 1101011 1101011 0000000 0000000',
  book: '0000000 1110111 1001001 1001001 1001001 1111111 0001000',
  sugar: '0001000 0010100 0100010 1000001 0100010 0010100 0001000',
  stretch: '0001000 1001001 0111110 0001000 0010100 0100010 0100010',
  phone: '0111110 0100010 0100010 0100010 0100010 0101010 0111110',
  calm: '0001000 0000000 0001110 0010101 0010101 0100011 1111111'
};
function svg(w, h, body, label) {
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"' +
    (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + body + '</svg>';
}
function gl(name, color) {
  var b = G[name].split(' ').join(''), o = '';
  for (var i = 0; i < 49; i++) if (b[i] === '1') o += '<rect x="' + (i % 7) * 4 + '" y="' + Math.floor(i / 7) * 4 + '" width="3.4" height="3.4"/>';
  return '<span class="gl"' + (color ? ' style="color:' + color + '"' : '') + '>' + svg(28, 28, '<g fill="currentColor">' + o + '</g>') + '</span>';
}
function R(x, y, w, h, a) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (T.id === 'v5' ? 3 : T.id === 'v4' ? 1 : 0) + '" ' + a + '/>'; }
function sq(x, y, s, a) { return R(x, y, s, s, a); }
function hollow(x, y, s) { return sq(x + .5, y + .5, s - 1, 'fill="none" stroke="' + T.out + '"'); }
/* states: done, miss (not done), none (no record), near, over, future */
function cell(x, y, s, st, c) {
  var m = x + s / 2, n = y + s / 2;
  if (st === 'done') return sq(x, y, s, 'fill="' + c + '"');
  if (st === 'miss') return hollow(x, y, s);
  if (st === 'none') return hollow(x, y, s) + '<rect x="' + (m - 1.5) + '" y="' + (n - 1.5) + '" width="3" height="3" fill="' + T.out + '"/>';
  if (st === 'near') return sq(x + .5, y + .5, s - 1, 'fill="none" stroke="' + c + '"') + R(x, n, s, s / 2, 'fill="' + c + '"');
  if (st === 'over') return sq(x, y, s, 'fill="' + T.danger + '"') + '<rect x="' + (x + 2) + '" y="' + (n - 1.25) + '" width="' + (s - 4) + '" height="2.5" fill="' + T.bg + '"/>';
  return '<rect x="' + (m - 1) + '" y="' + (n - 1) + '" width="2" height="2" fill="' + T.out + '"/>';
}
function mcell(x, y, s, d) {
  if (d > TODAY) return cell(x, y, s, 'future');
  return M[d] === null ? hollow(x, y, s) : sq(x, y, s, 'fill="' + T.mood[M[d]] + '"');
}
function ring(x, y, s, c) { return sq(x - 1.5, y - 1.5, s + 3, 'fill="none" stroke-width="' + (c ? 2 : 1) + '" stroke="' + (c || T.tx) + '"'); }
function ic(st, c) { return svg(16, 16, cell(2, 2, 12, st, c)); }
function lim(v) { return v === null ? 'none' : v <= 105 ? 'done' : v <= 135 ? 'near' : 'over'; }
function strip(t, n, c) {
  var o = '';
  for (var j = 0; j < n; j++) {
    var d = TODAY - n + 1 + j, x = 2 + j * 15.5;
    var st = t === 4 ? lim(S[d]) : H[t === 5 ? 3 : t][d] ? 'done' : 'miss';
    o += cell(x, 2, 13, st, c); if (d === TODAY) o += ring(x, 2, 13);
  }
  return svg(n * 15.5 + 1.5, 17, o, 'Últimos ' + n + ' días');
}
function axis(n) {
  var o = '';
  for (var j = 0; j < n; j++) {
    var d = TODAY - n + 1 + j, wd = (d + 3) % 7, x = 2 + j * 15.5 + 6.5;
    o += '<text x="' + x + '" y="10" text-anchor="middle" fill="' + (d === TODAY ? T.tx : T.mut) + '">' + 'LMXJVSD'[wd] + '</text>';
    if (wd === 0) o += '<text x="' + x + '" y="22" text-anchor="middle" fill="' + T.mut + '">' + (d > 243 ? d - 243 : d - 212) + '</text>';
  }
  return svg(n * 15.5 + 1.5, 25, o, 'Días');
}
var LEN = [31,28,31,30,31,30,31,31,30,31,30,31];
var NM = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
function month(mi) {
  var start = 1, j; for (j = 0; j < mi; j++) start += LEN[j];
  var off = (start + 3) % 7, o = '', s = 11, rows = Math.ceil((off + LEN[mi]) / 7);
  for (j = 0; j < LEN[mi]; j++) {
    var d = start + j, p = off + j, x = 2 + (p % 7) * 13, y = 2 + Math.floor(p / 7) * 13;
    o += mcell(x, y, s, d);
    if (d === TODAY) o += ring(x, y, s);
    if (d === SEL) o += ring(x, y, s, T.sig);
  }
  return '<div role="button" aria-label="' + NM[mi] + ' 2027"><p>' + NM[mi] + '</p>' + svg(93, rows * 13 + 2, o, NM[mi]) + '</div>';
}
function months() { var o = ''; for (var i = 0; i < 12; i++) o += month(i); return '<div class="months">' + o + '</div>'; }
function moodLegend() {
  var o = MN.map(function (n, i) { return '<span>' + ic('done', T.mood[i]) + n + '</span>'; }).join('');
  return '<div class="leg">' + o + '<span>' + ic('miss') + 'Sin registro</span><span>' + ic('future') + 'Futuro</span></div>';
}
function habitLegend() {
  var c = T.trk[3];
  return '<div class="leg"><span>' + ic('done', T.trk[0]) + 'Hecho</span><span>' + ic('miss') + 'No hecho</span><span>' + ic('none') + 'Sin registro</span>' +
    '<span>' + ic('done', c) + 'Dentro</span><span>' + ic('near', c) + 'Cerca</span><span>' + ic('over') + 'Pasado</span></div>';
}

/* ---------- atoms and molecules as functions ---------- */
function btn(cls, text, label) { return '<button class="b ' + cls + '"' + (label ? ' aria-label="' + label + '"' : '') + '>' + text + '</button>'; }
function field(label, value, cls, help, helpCls) {
  return '<div class="field"><span class="l">' + label + '</span><div class="in ' + (cls || '') + '">' + value + '</div>' +
    (help ? '<p class="help ' + (helpCls || '') + '">' + help + '</p>' : '') + '</div>';
}
function duration(label, h, m, help, cls) {
  return '<div class="field"><span class="l">' + label + '</span><div class="dur"><div class="in ' + (cls || '') + '"><span>' + h + '</span><span class="help">h</span></div>' +
    '<div class="in"><span>' + m + '</span><span class="help">min</span></div></div>' + (help ? '<p class="help">' + help + '</p>' : '') + '</div>';
}
function seg(items, on) { return '<div class="seg">' + items.map(function (t, i) { return '<span' + (i === on ? ' class="on"' : '') + '>' + t + '</span>'; }).join('') + '</div>'; }
function tabs(items, on) { return '<div class="tabs">' + items.map(function (t, i) { return '<span' + (i === on ? ' class="on"' : '') + '>' + t + '</span>'; }).join('') + '</div>'; }
function tb(title, glyph, o) {
  o = o || {};
  return '<div class="tb">' + (o.back ? btn('txt back', '&#8249;', 'Atrás') : '') + gl(glyph) + '<b>' + title + '</b>' +
    '<span class="end">' + (o.end || '') + '</span></div>';
}
function dock(on) {
  var it = [['home', 'Inicio'], ['track', on === 'L' ? 'Registro' : 'Seguimiento'], ['pet', 'Mascotas'], ['more', 'Más']];
  var sel = on === 'L' ? 1 : on;
  return '<div class="dock">' + it.map(function (a, i) { return '<span' + (i === sel ? ' class="on"' : '') + '>' + gl(a[0]) + a[1] + '</span>'; }).join('') + '</div>';
}
function record(list) { return '<dl class="rec">' + list.map(function (p) { return '<dt>' + p[0] + '</dt><dd>' + p[1] + '</dd>'; }).join('') + '</dl>'; }
function row(lead, title, sub, end) { return '<div class="row">' + lead + '<div class="t"><b>' + title + '</b><span class="s">' + sub + '</span></div>' + (end || '') + '</div>'; }
function check(on, c) {
  return '<span class="chk" role="checkbox" aria-checked="' + on + '" aria-label="Marcar"' + (on ? ' style="background:' + c + ';border-color:' + c + '"' : '') + '>' +
    svg(20, 20, '<path d="M3 10l5 5 9-10" fill="none" stroke-width="2.4" stroke="' + (on ? T.bg : T.out) + '"/>') + '</span>';
}
var TR = [['book', 'Leer', 'Hecho', 1], ['sugar', 'Sin azúcar', 'Sin marcar', 0], ['stretch', 'Estirar', 'Hecho', 1], ['phone', 'Pantalla', '1 h 20 min · límite 2 h', null], ['calm', 'Meditar', 'Sin marcar', 0]];
var STRIP = [0, 1, 2, 4, 5];
function endCtl(i) { return TR[i][3] === null ? '<span class="chk" role="button" aria-label="Editar valor">&#9998;</span>' : check(!!TR[i][3], T.trk[i]); }
function tracker(i) {
  return '<div class="trk"><div class="h">' + gl(TR[i][0], T.trk[i]) + '<div class="t"><b>' + TR[i][1] + '</b><span class="s">' + TR[i][2] + '</span></div>' + endCtl(i) + '</div>' +
    strip(STRIP[i], 21, T.trk[i]) + '</div>';
}
function entry(code, title, sub, lead) { return '<div class="row"><code>' + code + '</code><div class="t"><b>' + title + '</b><span class="s">' + sub + '</span></div>' + lead + '</div>'; }
function dayName(d) { return ['lun','mar','mié','jue','vie','sáb','dom'][(d + 3) % 7] + ' ' + (d - 243) + ' sep'; }
function detail() {
  var v = M[SEL];
  return '<div class="detail">' + svg(28, 28, mcell(2, 2, 24, SEL)) + '<div><b>' + (v === null ? 'Sin registro' : MN[v]) + '</b><span class="s">Día seleccionado: ' + dayName(SEL) + '</span></div>' + btn('txt', 'Editar') + '</div>';
}
var PET = [['Especie', 'Gata'], ['Edad', '4 años'], ['Vacuna', 'Próxima: 3 oct'], ['Parásitos', 'Último: 28 ago']];
function picks(sel) {
  var label = ['Libro', 'Azúcar', 'Estirar', 'Pantalla', 'Calma', 'Deporte'];
  return '<div class="field"><span class="l">Icono</span><div class="picks">' + ['book', 'sugar', 'stretch', 'phone', 'calm', 'sport'].map(function (g, i) {
    return '<span role="radio" aria-label="' + label[i] + '"' + (i === sel ? ' class="on"' : '') + '>' + gl(g) + '</span>'; }).join('') + '</div></div>';
}
var CN = ['Turquesa', 'Azul', 'Arena', 'Arcilla', 'Malva', 'Salvia', 'Oliva', 'Piedra'];
function colors(sel) {
  return '<div class="field"><span class="l">Color: ' + (T.names || CN)[sel] + '</span><div class="cols">' + T.trk.map(function (c, i) {
    return '<span role="radio" aria-label="' + (T.names || CN)[i] + '" style="background:' + c + '"' + (i === sel ? ' class="on">&#10003;' : '>') + '</span>'; }).join('') + '</div></div>';
}
var NAME = function (n) { return field('Nombre', n); };
var TYPE = function (on) { return '<div class="field"><span class="l">Tipo</span>' + seg(['Sí o no', 'Tiempo', 'Número'], on) + '</div>'; };
var LIMIT = function () { return duration('Límite diario', '2', '00', 'Por encima del límite se marca como pasado.'); };
var REMIND = '<div class="opt" style="justify-content:space-between"><span>Recordatorio diario</span><span class="sww" role="switch" aria-checked="false"><i></i></span></div>';
var NEWBTN = btn('ico', '+', 'Nuevo tracker');

/* ---------- screens ---------- */
var ST = '<div class="st"><span>09:41</span><span>15.09.2027</span></div>';
function fig(cls, inner, caption) { return '<figure><div class="phone ' + cls + '" lang="es">' + inner + '</div><figcaption>' + caption + '</figcaption></figure>'; }
function trackersBody() {
  return '<div class="body"><p class="cap" style="margin-top:0">Últimos 21 días</p>' + axis(21) + [0,1,2,3,4].map(tracker).join('') +
    '<div style="margin-top:10px">' + habitLegend() + '</div></div>';
}
var home = ST + tb('Informe de hoy', 'home', { end: '<small>MIÉ</small>' }) + '<div class="body">' +
  entry('SEG', 'Seguimiento', '2 de 4 hábitos · pantalla 1 h 20', gl('track', T.sig)) +
  entry('ÁNI', 'Ánimo: Bien', 'Registrado a las 08:30', svg(28, 28, mcell(2, 2, 24, TODAY), 'Bien')) +
  entry('MAS', 'Mascotas', 'Nube: cambiar filtro hoy', gl('pet', T.sig)) +
  entry('COM', 'Comida y baño', '2 registros, el último a las 08:10', gl('food', T.sig)) +
  entry('DEP', 'Deporte', 'Última sesión: lunes, 5 km', gl('sport', T.sig)) +
  entry('OCI', 'Ocio', '3 en la lista', gl('leisure', T.sig)) +
  entry('MES', 'Juegos de mesa', '12 en la colección', gl('board', T.sig)) + '</div>' + dock(0);
var trackers = ST + tb('Seguimiento', 'track', { end: NEWBTN }) + tabs(['Hoy', 'Ánimo'], 0) + trackersBody() + dock(1);
var year = ST + tb('Seguimiento', 'track', { end: '<small>2027</small>' }) + tabs(['Hoy', 'Ánimo'], 1) +
  '<div class="body">' + months() + detail() + moodLegend() + '</div>' + dock(1);
var pets = ST + tb('Mascotas', 'pet', { end: btn('ico', '+', 'Añadir') }) + tabs(['Nube', 'Calendario'], 0) + '<div class="body">' + record(PET) +
  '<p class="cap">Cuidados</p>' + row(gl('food', T.sig), 'Limpiar fuente', 'Hecho hace 2 días', check(false)) +
  row(gl('set', T.sig), 'Cambiar filtro', 'Toca hoy', check(false)) +
  '<p class="cap">Fuente limpia, últimos 21 días</p>' + axis(21) + strip(2, 21, T.sig) +
  '<p class="cap">Próximo</p>' + entry('3 oct', 'Veterinario', 'Domingo, 17:30', '') + '</div>' + dock(2);
function form(time) {
  return ST + tb('Nuevo tracker', 'track', { back: true }) + '<div class="body form">' + NAME(time ? 'Pantalla' : 'Leer') + TYPE(time ? 1 : 0) +
    (time ? LIMIT() : '') + picks(time ? 3 : 0) + colors(time ? 3 : 0) + (time ? '' : REMIND) + '</div><div class="foot">' + btn('pri wide', 'Guardar') + '</div>';
}
var sheet = trackers + '<div class="scrim"></div><div class="bsheet" role="dialog" aria-label="Pantalla, hoy"><b>Pantalla · hoy</b><p class="help" style="margin:4px 0 12px">Límite diario: 2 h</p>' +
  duration('Tiempo de hoy', '1<span class="caret"></span>', '20', '', 'foc') +
  '<div class="flow" style="margin-top:12px">' + btn('sec', '+15 min') + btn('sec', '+30 min') + btn('sec', '+1 h') + '</div>' +
  '<div class="acts">' + btn('txt', 'Cancelar') + btn('pri', 'Guardar') + '</div></div>';

var names = ['Leer', 'Sin azúcar', 'Estirar', 'Pantalla 1:20', 'Meditar'];
var landTrk = dock('L') + '<div style="width:708px;padding:0 12px">' + tb('Seguimiento', 'track', { end: NEWBTN }).replace('class="tb"', 'class="tb" style="height:48px;padding:0"') +
  '<div style="margin-left:168px">' + axis(29) + '</div>' + [0,1,2,3,4].map(function (i) {
    return '<div class="lr"><span class="nm">' + gl(TR[i][0], T.trk[i]) + names[i] + '</span>' + strip(STRIP[i], 29, T.trk[i]) + endCtl(i) + '</div>'; }).join('') + '</div>';
var landForm = tb('Nuevo tracker', 'track', { back: true, end: btn('pri', 'Guardar') }) + '<div class="two"><div class="form">' + NAME('Pantalla') + TYPE(1) + LIMIT() +
  '</div><div class="form">' + picks(3) + colors(3) + '</div></div>';

/* ---------- component sheet ---------- */
function panel(title, body) { return '<section class="panel"><h3>' + title + '</h3>' + body + '</section>'; }
function lab(t) { return '<p class="lab">' + t + '</p>'; }
function flow(a) { return '<div class="flow">' + a + '</div>'; }
function opt(ctl, text) { return '<span class="opt">' + ctl + '<span>' + text + '</span></span>'; }
var TICK = '&#10003;';
var atoms =
  panel('Text styles', '<p style="font:200 40px Oxanium,sans-serif">Display 40</p><p style="font:400 20px Oxanium,sans-serif">Title 20: Seguimiento</p><p style="font:400 16px Oxanium,sans-serif">Item 16: Sin azúcar</p><p>Body 14: ¿Qué tal? ¡Muy bien! á é í ó ú ñ ü</p><p class="help">Helper 12: texto de ayuda</p><p class="mono" style="font-size:13px">Data 13: 1 h 20 min · 0123456789</p>') +
  panel('Buttons', lab('Primary: default, pressed, focused, disabled') + flow(btn('pri', 'Guardar') + btn('pri press', 'Guardar') + btn('pri focus', 'Guardar') + btn('pri dis', 'Guardar')) +
    lab('Secondary: default, pressed, disabled') + flow(btn('sec', 'Editar') + btn('sec press', 'Editar') + btn('sec dis', 'Editar')) +
    lab('Text and destructive') + flow(btn('txt', 'Cancelar') + btn('txt press', 'Cancelar') + btn('des', 'Borrar') + btn('des press', 'Borrar')) +
    lab('Icon only: default, pressed, focused, disabled') + flow(btn('ico', '+', 'Añadir') + btn('ico press', '+', 'Añadir') + btn('ico focus', '+', 'Añadir') + btn('ico dis', '+', 'Añadir'))) +
  panel('Text input', field('Vacío', 'Nombre del tracker', 'ph') + field('Con foco', 'Le<span class="caret"></span>', 'foc') + field('Relleno', 'Leer') +
    field('Error', 'Escribe un nombre', 'err ph', '&#9888; El nombre es obligatorio.', 'err') + field('Deshabilitado', 'Leer', 'dis')) +
  panel('Multi-line, number, duration', field('Notas', 'Capítulo 4. Seguir mañana por la noche.', 'area') + field('Número', '<span>12</span><span class="help">páginas</span>') +
    duration('Duración', '1', '20') + duration('Duración con error', '30', '00', 'Máximo 24 h.', 'err')) +
  panel('Checkbox, radio, switch', lab('Checkbox: off, on, focused, disabled') + flow(opt('<span class="box"></span>', 'Apagado') + opt('<span class="box on">' + TICK + '</span>', 'Marcado') +
    opt('<span class="box focus"></span>', 'Con foco') + opt('<span class="box dis"></span>', 'No disponible')) +
    lab('Radio (diamond, so it is not mistaken for a checkbox)') + flow(opt('<span class="rad on"></span>', 'Diario') + opt('<span class="rad"></span>', 'Semanal') + opt('<span class="rad dis"></span>', 'Mensual')) +
    lab('Switch: off, on, disabled') + flow(opt('<span class="sww"><i></i></span>', 'No') + opt('<span class="sww on"><i></i></span>', 'Sí') + opt('<span class="sww dis"><i></i></span>', 'Bloqueado'))) +
  panel('Tabs and segmented', lab('Tabs') + '<div style="margin:0 -15px">' + tabs(['Hoy', 'Ánimo'], 0) + '</div>' + lab('Segmented selector') + seg(['Sí o no', 'Tiempo', 'Número'], 0) +
    lab('Disabled') + '<div class="seg dis"><span>Semana</span><span>Mes</span></div>') +
  panel('Dropdown, chip, divider', field('Frecuencia', '<span style="flex:1">Cada día</span><span>&#9662;</span>') + field('Con foco', '<span style="flex:1">Cada día</span><span>&#9662;</span>', 'foc') +
    lab('Chips: default, selected, disabled (48 px touch area)') + flow('<span class="hit"><span class="chip">Salud</span></span><span class="hit"><span class="chip on">' + TICK + ' Casa</span></span><span class="hit"><span class="chip dis">Ocio</span></span>') +
    lab('Divider') + '<hr class="rule">') +
  panel('Slider, stepper, progress', lab('Slider') + '<div class="sld" role="slider" aria-label="Intensidad"><i></i><b></b></div>' + lab('Stepper') + flow(btn('ico', '&minus;', 'Restar') + '<b style="font:400 22px Oxanium;width:56px;text-align:center">12</b>' + btn('ico', '+', 'Sumar')) +
    lab('Progress (blocks): 6 de 10') + '<div class="blocks">' + '<i class="on"></i>'.repeat(6) + '<i></i>'.repeat(4) + '</div>' + lab('Loading (blocks light up in turn)') + '<div class="blocks" aria-label="Cargando"><i></i><i class="on"></i><i class="on"></i><i></i><i></i></div>') +
  panel('Pixel cell and glyph', habitLegend() + '<div class="leg" style="margin-top:6px"><span>' + ic('future') + 'Futuro</span><span>' + svg(16, 16, cell(2, 2, 12, 'done', T.trk[0]) + ring(2, 2, 12)) + 'Hoy</span><span>' + svg(16, 16, cell(2, 2, 12, 'done', T.trk[0]) + ring(2, 2, 12, T.sig)) + 'Elegido</span></div>' +
    lab('Glyphs 7x7: home, trackers, pets, food, sport, leisure, games, settings') + flow(['home','track','pet','food','sport','leisure','board','set'].map(function (g) { return gl(g, T.sig); }).join('')));
var molecules =
  panel('Section toolbar', '<div style="margin:0 -15px">' + tb('Mascotas', 'pet', { back: true, end: btn('ico', '+', 'Añadir') }) + tb('Seguimiento', 'track', { end: '<small>2027</small>' }) + '</div>') +
  panel('Bottom dock', '<div style="margin:0 -15px">' + dock(1) + '</div>') +
  panel('Record card (list of label and value)', record(PET)) +
  panel('Tracker row', '<div style="width:328px">' + tracker(0) + tracker(3) + '</div>') +
  panel('Report entry and list row', entry('MAS', 'Mascotas', 'Nube: cambiar filtro hoy', gl('pet', T.sig)) + row(gl('set', T.sig), 'Ajustes', 'Copia de seguridad', '<span>&#8250;</span>')) +
  panel('Form field (label, input, help or error)', field('Nombre', 'Leer', '', 'Máximo 30 caracteres.') + field('Nombre', 'Leer', 'err', '&#9888; Ya existe un tracker con ese nombre.', 'err')) +
  panel('Dropdown open', field('Frecuencia', '<span style="flex:1">Cada día</span><span>&#9652;</span>', 'foc') + '<div class="menu"><span class="on">Cada día <b>' + TICK + '</b></span><span>Entre semana</span><span>Fines de semana</span></div>') +
  panel('Date selector', '<div class="dates">' + btn('ico', '&#8249;', 'Día anterior') + '<span>Mié 15 sep 2027<br><small class="help">Hoy</small></span>' + btn('ico dis', '&#8250;', 'Día siguiente') + '</div>') +
  panel('Dialog', '<div class="over" role="dialog" aria-label="Borrar tracker"><b>¿Borrar &laquo;Leer&raquo;?</b><p>Se perderá su historial. No se puede deshacer.</p><div class="acts">' + btn('txt', 'Cancelar') + btn('des', 'Borrar') + '</div></div>') +
  panel('Bottom sheet', '<div style="position:relative;height:230px;margin:0 -15px -15px;background:rgba(0,0,0,.4)"><div class="bsheet"><b>Ánimo de hoy</b><div class="flow" style="margin-top:12px">' + btn('sec', 'Bien') + btn('sec', 'Triste') + btn('sec', 'Ira') + '</div><div class="acts">' + btn('txt', 'Cancelar') + btn('pri', 'Guardar') + '</div></div></div>') +
  panel('Snackbar', '<div class="snack" role="status"><span>Tracker guardado</span>' + btn('txt', 'Deshacer') + '</div>') +
  panel('Empty state', '<div class="state">' + gl('track', T.mut) + '<b>Aún no hay trackers</b><span class="help">Crea el primero para empezar el registro.</span>' + btn('pri', 'Nuevo tracker') + '</div>') +
  panel('Error state', '<div class="state"><span style="font-size:28px;color:var(--danger)">&#9888;</span><b>No se ha podido cargar</b><span class="help">Tus datos siguen guardados.</span>' + btn('sec', 'Reintentar') + '</div>') +
  panel('Month block, section title, stat, legend', '<div style="width:93px">' + month(8) + '</div><p class="cap">Cuidados</p>' + flow('<div class="stat"><span class="help">Racha</span><b>12</b><span class="help">días</span></div><div class="stat"><span class="help">Cumplido</span><b>76 %</b><span class="help">septiembre</span></div>') + '<div style="margin-top:10px">' + moodLegend() + '</div>');

/* ---------- page ---------- */
function swatches(a, n) { return a.map(function (c, i) { return '<div class="sw"><i style="background:' + c + '"></i>' + (n ? n[i] + '<br>' : '') + c + '</div>'; }).join(''); }
function pixels(a) { var o = ''; for (var i = 0; i < 12 * 5; i++) o += sq((i % 12) * 14, Math.floor(i / 12) * 14, 12, 'fill="' + a[(i * 7 + Math.floor(i / 12) * 3 + (i % 5)) % a.length] + '"'); return svg(166, 68, o, 'Muestra de píxeles'); }
var grey = function (h) { return '<div style="filter:grayscale(1);margin-top:6px">' + h + '</div>'; };
var identity =
  panel('Interface', flow(swatches([T.bg, T.surf, T.line, T.out, T.mut, T.tx, T.sig, T.danger], ['bg', 'surface', 'divider', 'state line', 'muted', 'text', 'signature', 'alert'])) + '<p class="help" style="margin-top:8px">' + T.contrast + '</p>') +
  panel('Mood (placeholders)', flow(swatches(T.mood, MN)) + lab('As pixels, then in greyscale') + pixels(T.mood) + grey(pixels(T.mood))) +
  panel('Tracker colours (8)', flow(swatches(T.trk, T.names || CN)) + lab('As pixels, then in greyscale') + pixels(T.trk) + grey(pixels(T.trk))) +
  panel('Type', '<p style="font:200 36px Oxanium">09:41 · 76 %</p><p style="font:400 18px Oxanium">Oxanium: á é í ó ú ñ ü ¿ ¡</p><p>IBM Plex Sans: Ánimo, pingüino, año.</p><p class="mono">IBM Plex Mono: 15.09.2027</p>');

document.getElementById('app').innerHTML =
  '<h2>A. Identity</h2><div class="sheet">' + identity + '</div>' +
  '<h2>B. Components: atoms</h2><div class="sheet">' + atoms + '</div>' +
  '<h2>B. Components: molecules</h2><div class="sheet">' + molecules + '</div>' +
  '<h2>C. Portrait, 360 x 780</h2><div class="screens">' +
    fig('', home, 'Home: report of the day.') +
    fig('', trackers, 'Trackers: shared day axis, one colour per tracker.') +
    fig('', year, 'Mood year: pure colour. The second cue is the word in the selected-day detail and in the legend.') +
    fig('', pets, 'Pets: record card.') +
    fig('', form(false), 'New tracker, yes/no type.') +
    fig('', form(true), 'New tracker, time type: the limit field appears.') +
    fig('', sheet, 'Entering today\'s time in a bottom sheet.') +
  '</div><h2>D. Landscape, 780 x 360</h2><div class="screens">' +
    fig('land', landTrk, 'Trackers: dock at the side, 29 days.') +
    fig('land col', landForm, 'New tracker: two columns, save stays in the toolbar.') +
  '</div>';
})();
