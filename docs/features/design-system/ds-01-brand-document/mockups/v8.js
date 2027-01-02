/* DS-01 brand document renderer. Invented data; example date Wednesday 15 September 2027 (day 258). */
(function () {
var C = { bg: '#1A1D1F', surf: '#23272A', line: '#363C40', out: '#6F777D', mut: '#A6ADB2', tx: '#E8ECEE', sig: '#63BDB2', sigp: '#4F978E', danger: '#E8706F' };
var MN = ['Very good', 'Good', 'Unstable', 'Sad', 'Angry', 'Awful'];
/* one data palette for trackers and mood: name, value, contrast on the background (estimate), mood state that uses it */
var DATA = [
  ['Red', '#D4655F', '4.7:1', 'Angry'], ['Orange', '#D98752', '6.1:1', ''], ['Gold', '#D3AE5C', '8.1:1', 'Unstable'], ['Olive', '#A3A84F', '6.7:1', ''], ['Green', '#8FBF7A', '8.0:1', 'Good'],
  ['Forest', '#4FA873', '5.8:1', ''], ['Teal', '#57C7C0', '8.4:1', 'Very good'], ['Blue', '#5B8FD0', '5.1:1', 'Sad'], ['Purple', '#9A74C4', '4.6:1', 'Awful'], ['Orchid', '#C877B8', '5.5:1', '']];
var CN = DATA.map(function (c) { return c[0]; });
var TRK = DATA.map(function (c) { return c[1]; });
/* Very good, Good, Unstable, Sad, Angry, Awful */
var MOODI = [6, 4, 2, 7, 0, 8];
var MOOD = MOODI.map(function (i) { return TRK[i]; });

/* ---------- data ---------- */
var TODAY = 258, END = 262, SEL = 251;
function rnd(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
var H = [];
[.8, .55, .7, .4].forEach(function (p, i) {
  var r = rnd(1009 + i * 7919), a = [0];
  for (var k = 0; k < 20; k++) r();
  for (var d = 1; d <= 365; d++) a.push(r() < p ? 1 : 0);
  a[TODAY] = [1, 0, 1, 0][i];
  H.push(a);
});
/* mood, fixed runs per month up to today: G very good, g good, u unstable, s sad, a angry, w awful, . no record */
var YEAR = [
  'g5 G2 g4 u3 g6 .2 g3 G4 g2',
  'g6 u2 s3 g4 G3 g5 a1 g4',
  'G4 g6 G8 g5 u1 g4 G3',
  'g5 u4 w3 u3 s2 g6 .3 g4',
  'g7 G3 g5 a1 g6 u2 g4 G3',
  'G5 g4 G6 g5 s1 g5 G4',
  'g4 .4 G7 g5 u3 g4 a2 g2',
  'g3 s3 u2 g6 G4 g5 w2 u2 g4',
  'G2 g3 .1 g1 u1 s2 g3 G1 g1'
];
var CODE = { G: 0, g: 1, u: 2, s: 3, a: 4, w: 5, '.': null };
var M = [null];
YEAR.forEach(function (month) {
  month.split(' ').forEach(function (run) { for (var k = 0; k < +run.slice(1); k++) M.push(CODE[run[0]]); });
});
/* screen time in minutes from 22 Aug (day 234) to today */
var MIN = [90, 100, 70, 85, 120, 145, 80, 95, 80, 75, 90, 115, 125, 150, 160, null, 85, 70, 100, 120, 95, 65, 140, 90, 80];
var S = {};
MIN.forEach(function (v, i) { S[234 + i] = v; });
/* second limit tracker, only for the limit example: w within, n near, o over, . no record; days 242 to 258 */
var COFFEE = 'wwnwownw.wwnwowwn';

/* ---------- glyphs, icons, cells ---------- */
var G = {
  home: '0001000 0011100 0111110 1111111 0110110 0110110 0110110',
  track: '1101101 1101101 0000000 1101101 1101101 0000000 1101101',
  pet: '0100010 1110111 0100010 0011100 0111110 1111111 0110110',
  food: '0001000 0011100 0001000 0000000 1111111 0111110 0011100',
  sport: '0000000 0001000 0011000 1110101 0000111 0000010 0000000',
  leisure: '0100000 0110000 0111100 0111110 0111100 0110000 0100000',
  board: '1111111 1000001 1010001 1001001 1000101 1000001 1111111',
  set: '0010000 1111111 0010000 0000000 0000100 1111111 0000100',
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
function gl(name, color, small) {
  var b = G[name].split(' ').join(''), o = '', p = small ? 2 : 4, q = small ? 1.8 : 3.4;
  for (var i = 0; i < 49; i++) if (b[i] === '1') o += '<rect x="' + (i % 7) * p + '" y="' + Math.floor(i / 7) * p + '" width="' + q + '" height="' + q + '"/>';
  return '<span class="gl"' + (color ? ' style="color:' + color + '"' : '') + '>' + svg(7 * p, 7 * p, '<g fill="currentColor">' + o + '</g>') + '</span>';
}
var I = {
  back: 'M13 4L7 10L13 16', next: 'M7 4L13 10L7 16', down: 'M5 8L10 13L15 8', up: 'M5 12L10 7L15 12',
  plus: 'M10 4V16M4 10H16', minus: 'M4 10H16', check: 'M3 10L8 15L17 5', edit: 'M4 16H7L16 7L13 4L4 13Z',
  close: 'M5 5L15 15M15 5L5 15', search: 'M4 4H13V13H4ZM13 13L17 17', warn: 'M10 3L18 17H2ZM10 8V12M10 14V15'
};
function ico(n, color) { return svg(20, 20, '<path d="' + I[n] + '" fill="none" stroke="' + (color || 'currentColor') + '" stroke-width="2" stroke-linecap="square"/>'); }
function rad(s) { return Math.max(2, Math.min(3, Math.round(s * .22))); }
function sq(x, y, s, a) { return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="' + rad(s) + '" ' + a + '/>'; }
function hollow(x, y, s, c) { return sq(x + .5, y + .5, s - 1, 'fill="none" stroke="' + (c || C.out) + '"'); }
function path(p, c, w) { return '<path d="' + p + '" stroke="' + c + '" stroke-width="' + w + '" fill="none"/>'; }
/* lower part of a cell, h high, keeping the bottom corners */
function low(x, y, s, h, c) {
  var r = rad(s), t = y + s - h;
  return '<path fill="' + c + '" d="M' + x + ' ' + t + 'H' + (x + s) + 'V' + (y + s - r) + 'Q' + (x + s) + ' ' + (y + s) + ' ' + (x + s - r) + ' ' + (y + s) + 'H' + (x + r) + 'Q' + x + ' ' + (y + s) + ' ' + x + ' ' + (y + s - r) + 'Z"/>';
}
/* States: done, miss (not done), none (no record), within, near, over, future.
   Limit states keep the tracker color: full, outlined and half full, outlined and empty with a cross. */
function cell(x, y, s, st, c) {
  var m = x + s / 2, n = y + s / 2;
  if (st === 'done' || st === 'within') return sq(x, y, s, 'fill="' + c + '"');
  if (st === 'miss') return hollow(x, y, s);
  if (st === 'none') return hollow(x, y, s) + '<circle cx="' + m + '" cy="' + n + '" r="' + (s * .14) + '" fill="' + C.out + '"/>';
  if (st === 'near') return hollow(x, y, s, c) + low(x, y, s, s / 2, c);
  if (st === 'over') {
    var a = s * .27;
    return hollow(x, y, s, c) + path('M' + (x + a) + ' ' + (y + a) + 'L' + (x + s - a) + ' ' + (y + s - a) + 'M' + (x + s - a) + ' ' + (y + a) + 'L' + (x + a) + ' ' + (y + s - a), c, 2);
  }
  return '<circle cx="' + m + '" cy="' + n + '" r="1.2" fill="' + C.out + '"/>';
}
/* accessibility symbols as blocks [x, y, width, height] on an 8 x 8 grid, never overlapping:
   plus, peak, steps, valley, two upright bars, one flat bar. No cross: it means "over". */
var SYM = [
  [[3,0,2,8],[0,3,3,2],[5,3,3,2]],
  [[0,4,2,2],[2,2,4,2],[6,4,2,2]],
  [[0,4,2,2],[2,2,2,2],[4,4,2,2],[6,2,2,2]],
  [[0,2,2,2],[2,4,4,2],[6,2,2,2]],
  [[1,0,2,8],[5,0,2,8]],
  [[0,3,8,2]]];
/* grid unit and margin are whole pixels at density 3 */
function symPath(x, y, s, v) {
  var u = Math.floor(s * 2.1 / 8) / 3, m = Math.floor((s * 3 - u * 24) / 2) / 3;
  return SYM[v].map(function (r) { return 'M' + (x + m + r[0] * u) + ' ' + (y + m + r[1] * u) + 'h' + (r[2] * u) + 'v' + (r[3] * u) + 'h' + (-r[2] * u) + 'Z'; }).join('');
}
function rrect(x, y, s, r) {
  var l = s - 2 * r, arc = 'a' + r + ' ' + r + ' 0 0 1 ';
  return 'M' + (x + r) + ' ' + y + 'h' + l + arc + r + ' ' + r + 'v' + l + arc + (-r) + ' ' + r + 'h' + (-l) + arc + (-r) + ' ' + (-r) + 'v' + (-l) + arc + r + ' ' + (-r) + 'Z';
}
/* acc: false plain color; true symbol cut out of the cell */
function moodCell(x, y, s, v, acc) {
  if (v === null) return cell(x, y, s, 'none');
  if (!acc) return sq(x, y, s, 'fill="' + MOOD[v] + '"');
  return '<path fill="' + MOOD[v] + '" fill-rule="evenodd" d="' + rrect(x, y, s, rad(s)) + symPath(x, y, s, v) + '"/>';
}
function dayCell(x, y, s, d, acc) { return d > TODAY ? cell(x, y, s, 'future') : moodCell(x, y, s, M[d], acc); }
function ring(x, y, s, c) { return '<rect x="' + (x - 1.5) + '" y="' + (y - 1.5) + '" width="' + (s + 3) + '" height="' + (s + 3) + '" rx="' + (rad(s) + 1) + '" fill="none" stroke="' + (c || C.tx) + '" stroke-width="' + (c ? 2 : 1) + '"/>'; }
function ic(st, c) { return svg(16, 16, cell(2, 2, 12, st, c)); }
function moodIc(v, acc, s) { s = s || 12; return svg(s + 4, s + 4, moodCell(2, 2, s, v, acc)); }

/* ---------- trackers ---------- */
var TR = [['book', 'Read', 'Done'], ['sugar', 'No sugar', 'Not marked'], ['stretch', 'Stretch', 'Done'], ['phone', 'Screen time', '1 h 20 min · limit 2 h'], ['calm', 'Meditate', 'Not marked']];
/* teal, blue, gold, orchid, green: the examples do not use red */
var TC = [TRK[6], TRK[7], TRK[2], TRK[9], TRK[4]];
function lim(v) { return v === null || v === undefined ? 'none' : v <= 105 ? 'within' : v <= 135 ? 'near' : 'over'; }
function state(t, d) {
  if (d > TODAY) return 'future';
  if (t === 3) return lim(S[d]);
  if (t === 4) return d < 249 ? 'none' : H[3][d] ? 'done' : 'miss'; /* Meditate was created on 6 Sep */
  if (t === 5) return { w: 'within', n: 'near', o: 'over', '.': 'none' }[COFFEE[d - 242]];
  return H[t][d] ? 'done' : 'miss';
}
function strip(t, n, color) {
  var o = '';
  for (var j = 0; j < n; j++) {
    var d = END - n + 1 + j, x = 2 + j * 15.5;
    o += cell(x, 2, 13, state(t, d), color || TC[t]);
    if (d === TODAY) o += ring(x, 2, 13);
  }
  return svg(n * 15.5 + 1.5, 17, o, 'History of ' + n + ' days');
}
function axis(n) {
  var o = '';
  for (var j = 0; j < n; j++) {
    var d = END - n + 1 + j, wd = (d + 3) % 7, x = 2 + j * 15.5 + 6.5, f = d === TODAY ? C.tx : C.mut;
    o += '<text x="' + x + '" y="11" text-anchor="middle" fill="' + f + '">' + 'MTWTFSS'[wd] + '</text>';
    if (wd === 0) o += '<text x="' + x + '" y="25" text-anchor="middle" fill="' + C.mut + '">' + (d > 243 ? d - 243 : d - 212) + '</text>';
  }
  return svg(n * 15.5 + 1.5, 29, o, 'Days');
}
/* a marked tracker is a solid block with the check cut out of it */
function check(on, color) {
  return '<span class="chk' + (on ? ' done' : '') + '" role="checkbox" aria-checked="' + on + '" aria-label="Mark as done">' +
    (on ? svg(48, 48, '<path fill="' + color + '" fill-rule="evenodd" d="' + rrect(0, 0, 48, 6) + 'M12 24l4-4 5 5 11-11 4 4-15 15Z"/>') : ico('check')) + '</span>';
}
function editCtl() { return '<span class="chk" role="button" aria-label="Edit value" style="color:' + C.tx + '">' + ico('edit') + '</span>'; }
function endCtl(t) { return t === 3 ? editCtl() : check(t === 0 || t === 2, TC[t]); }
function tracker(t) {
  return '<div class="trk"><div class="h">' + gl(TR[t][0], TC[t]) + '<div class="t"><b>' + TR[t][1] + '</b><span class="s">' + TR[t][2] + '</span></div>' + endCtl(t) + '</div>' + strip(t, 21) + '</div>';
}
function limitRow(t, glyph, name, sub, color) {
  return '<div class="trk"><div class="h">' + gl(glyph, color) + '<div class="t"><b>' + name + '</b><span class="s">' + sub + '</span></div>' + editCtl() + '</div>' + strip(t, 21, color) + '</div>';
}
function habitLegend() {
  return '<div class="leg"><span>' + ic('done', TC[0]) + 'Done</span><span>' + ic('miss') + 'Not done</span><span>' + ic('none') + 'No record</span>' +
    '<span>' + ic('within', TC[3]) + 'Within</span><span>' + ic('near', TC[3]) + 'Near</span><span>' + ic('over', TC[3]) + 'Over</span><span>' + ic('future') + 'Future</span></div>';
}

/* ---------- mood ---------- */
var LEN = [31,28,31,30,31,30,31,31,30,31,30,31];
var NM = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
function month(mi, acc, cls) {
  var start = 1, j; for (j = 0; j < mi; j++) start += LEN[j];
  var off = (start + 3) % 7, o = '', rows = Math.ceil((off + LEN[mi]) / 7);
  for (j = 0; j < LEN[mi]; j++) {
    var d = start + j, p = off + j, x = 2 + (p % 7) * 14, y = 2 + Math.floor(p / 7) * 14;
    o += dayCell(x, y, 12, d, acc);
    if (d === TODAY) o += ring(x, y, 12);
    if (d === SEL) o += ring(x, y, 12, C.sig);
  }
  return '<div class="mb ' + (cls || '') + '" role="button" aria-label="Open ' + NM[mi] + ' 2027"><p>' + NM[mi] + '</p>' + svg(100, rows * 14 + 2, o, NM[mi]) + '</div>';
}
function months(acc) { var o = ''; for (var i = 0; i < 12; i++) o += month(i, acc); return '<div class="months">' + o + '</div>'; }
function moodLegend(acc, one) {
  var o = MN.map(function (n, i) { return '<span>' + moodIc(i, acc) + n + '</span>'; }).join('');
  return '<div class="leg' + (one ? ' one' : '') + '">' + o + '<span>' + ic('none') + 'No record</span><span>' + ic('future') + 'Future</span></div>';
}
function dayName(d) { return ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][(d + 3) % 7] + ' ' + (d - 243) + ' Sep'; }
function detail(acc, noBtn) {
  return '<div class="detail">' + moodIc(M[SEL], acc, 24) + '<div><b>' + MN[M[SEL]] + '</b><span class="s">Selected day: ' + dayName(SEL) + '</span></div>' + (noBtn ? '' : btn('txt', 'Open month')) + '</div>';
}
function calendar(acc, pressed) {
  var o = '<div class="cal" role="grid" aria-label="September 2027">' + 'MTWTFSS'.split('').map(function (l) { return '<span>' + l + '</span>'; }).join('') + '<i></i><i></i>';
  for (var j = 1; j <= 30; j++) {
    var d = 243 + j, cls = (d === TODAY ? ' today' : '') + (d === SEL ? ' sel' : '') + (d > TODAY ? ' fut' : '') + (pressed && j === 2 ? ' press' : '');
    var lbl = j + ' September, ' + (d > TODAY ? 'future' : M[d] === null ? 'no record' : MN[M[d]]) + (d === TODAY ? ', today' : '') + (d === SEL ? ', selected' : '');
    o += '<div class="day' + cls + '" role="gridcell" aria-label="' + lbl + '"><em>' + j + '</em>' + svg(18, 18, dayCell(1, 1, 16, d, acc)) + '</div>';
  }
  return o + '</div>';
}
function monthHead() { return '<div class="dates">' + btn('ico', ico('back'), 'Previous month') + '<span>September 2027</span>' + btn('ico', ico('next'), 'Next month') + '</div>'; }

/* ---------- atoms and molecules ---------- */
function btn(cls, text, label) { return '<button class="b ' + cls + '"' + (label ? ' aria-label="' + label + '"' : '') + '>' + text + '</button>'; }
/* error messages: alert color, weight 500 and a small warning icon, so they look as red as the field bar */
function errText(t) {
  return '<p class="help err">' + svg(14, 14, '<g transform="scale(.7)"><path d="' + I.warn + '" fill="none" stroke="' + C.danger + '" stroke-width="2.4" stroke-linecap="square"/></g>') + '<span>' + t + '</span></p>';
}
function helpText(help, isError) { return !help ? '' : isError ? errText(help) : '<p class="help">' + help + '</p>'; }
function field(label, value, cls, help, helpCls) {
  return '<div class="field"><span class="l">' + label + '</span><div class="in ' + (cls || '') + '">' + value + '</div>' + helpText(help, helpCls === 'err') + '</div>';
}
function duration(label, h, m, help, cls) {
  return '<div class="field"><span class="l">' + label + '</span><div class="dur"><div class="in ' + (cls || '') + '"><span>' + h + '</span><span class="help">h</span></div>' +
    '<div class="in"><span>' + m + '</span><span class="help">min</span></div></div>' + helpText(help, cls === 'err') + '</div>';
}
function drop(label, value, cls, icon, help) { return field(label, '<span class="grow">' + value + '</span>' + ico(icon || 'down'), cls, help, 'err'); }
function search(value, cls, clear) { return '<div class="in ' + (cls || '') + '" role="search">' + ico('search') + '<span class="grow">' + value + '</span>' + (clear ? ico('close') : '') + '</div>'; }
function seg(items, on, cls, press) { return '<div class="seg ' + (cls || '') + '" role="radiogroup">' + items.map(function (t, i) { return '<span class="' + (i === on ? 'on' : i === press ? 'press' : '') + '">' + t + '</span>'; }).join('') + '</div>'; }
/* every tab is cut at the bottom on the sides that touch another tab, so its shape depends only on its position */
function tabs(items, on, extra, cls) {
  return '<div class="tabs ' + (cls || '') + '" role="tablist">' + items.map(function (t, i) {
    var cut = i === 0 ? 'cut-r' : i === items.length - 1 ? 'cut-l' : 'cut-b';
    return '<span role="tab" aria-selected="' + (i === on) + '" class="' + cut + ' ' + (i === on ? 'on' : (extra || '')) + '">' + t + '</span>';
  }).join('') + '</div>';
}
function tb(title, glyph, o) {
  o = o || {};
  return '<div class="tb">' + (o.back ? btn('txt back', ico('back'), 'Back') : '') + gl(glyph) + '<b>' + title + '</b>' + (o.mid || '') + '<span class="end">' + (o.end || '') + '</span></div>';
}
/* dock codes are never translated; the spoken name is the full word in the app language */
var DOCK = [['home', 'HOM', 'Home'], ['track', 'TRK', 'Trackers'], ['pet', 'PET', 'Pets'], ['set', 'SYS', 'System']];
function dock(on, side, press) {
  return '<nav class="dk' + (side ? ' side' : '') + '">' + DOCK.map(function (a, i) {
    return '<button class="' + (i === on ? 'on' : i === press ? 'press' : '') + '" aria-label="' + a[2] + '"' + (i === on ? ' aria-current="page"' : '') + '>' + gl(a[0], '', true) + '<span aria-hidden="true">' + a[1] + '</span></button>';
  }).join('') + '</nav>';
}
function record(list) { return '<dl class="rec">' + list.map(function (p) { return '<dt>' + p[0] + '</dt><dd>' + p[1] + '</dd>'; }).join('') + '</dl>'; }
function row(lead, title, sub, end, cls) { return '<div class="row ' + (cls || '') + '">' + lead + '<div class="t"><b>' + title + '</b><span class="s">' + sub + '</span></div>' + (end || '') + '</div>'; }
function entry(code, title, sub, end, cls) { return row('<span class="code" aria-hidden="true">' + code + '</span>', title, sub, end, cls); }
var PET = [['Species', 'Cat'], ['Age', '4 years'], ['Vaccine', 'Next: 3 Oct'], ['Parasites', 'Last: 28 Aug']];
function picks(sel) {
  var label = ['Book', 'Sugar', 'Stretch', 'Phone', 'Calm', 'Sport'];
  return '<div class="field"><span class="l">Icon</span><div class="picks" role="radiogroup">' + ['book', 'sugar', 'stretch', 'phone', 'calm', 'sport'].map(function (g, i) {
    return '<span role="radio" aria-label="' + label[i] + '" aria-checked="' + (i === sel) + '"' + (i === sel ? ' class="on"' : '') + '>' + gl(g) + '</span>'; }).join('') + '</div></div>';
}
function colors(sel) {
  return '<div class="field"><span class="l">Color: ' + CN[sel] + '</span><div class="cols" role="radiogroup">' + TRK.map(function (c, i) {
    return '<span role="radio" aria-label="' + CN[i] + '" aria-checked="' + (i === sel) + '" style="background:' + c + '"' + (i === sel ? ' class="on">' + ico('check') : '>') + '</span>'; }).join('') + '</div></div>';
}
function NAME(n) { return field('Name', n); }
function TYPE(on) { return '<div class="field"><span class="l">Type</span>' + seg(['Yes / no', 'Time', 'Number'], on) + '</div>'; }
function LIMIT() { return duration('Daily limit', '2', '00', 'Days above the limit are marked as over.'); }
var REMIND = '<div class="opt" style="justify-content:space-between"><span>Daily reminder</span><span class="sww" role="switch" aria-checked="false" aria-label="Daily reminder"><i></i></span></div>';
var NEWBTN = btn('ico', ico('plus'), 'New tracker');
function emptyState(cls) { return '<div class="state ' + (cls || '') + '">' + gl('track', C.mut) + '<b>No trackers yet</b><span class="help">Create the first one to start logging.</span>' + btn('pri', 'New tracker') + '</div>'; }
function errorState(cls) { return '<div class="state ' + (cls || '') + '" role="alert">' + ico('warn', C.danger) + '<b>Could not load</b><span class="help">Your data is still saved.</span>' + btn('sec', 'Retry') + '</div>'; }
function loading(cls) { return '<div class="state ' + (cls || '') + '" role="status"><div class="blocks run" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><span class="help">Loading trackers</span></div>'; }
/* time picker: large digits without a box. typing: the hour has been tapped and its first digit typed. */
function timePicker(typing) {
  var up = function (l) { return btn('ico', ico('up'), 'Increase ' + l); }, down = function (l) { return btn('ico', ico('down'), 'Decrease ' + l); };
  var num = function (content, label, editing) { return '<span class="num' + (editing ? ' ed' : '') + '" role="button" aria-label="' + label + '">' + content + '</span>'; };
  return '<div class="over tpd" role="dialog" aria-label="Reminder time"><b>Reminder time</b><div class="tp">' + up('hour') + '<i></i>' + up('minutes') +
    num(typing ? '2<span class="caret"></span>' : '21', 'hour', typing) + '<span>:</span>' + num('30', 'minutes', false) + down('hour') + '<i></i>' + down('minutes') +
    '</div><div class="acts">' + btn('txt', 'Cancel') + btn('pri', 'OK') + '</div></div>';
}

/* ---------- animated text ---------- */
/* per kind of text, in ms: total duration aimed at and hard limit. minStep is one frame. */
var AT = { minStep: 16, record: { aim: 1400, limit: 1500 }, long: { aim: 2400, limit: 2500 } };
/* the fewest letters per step that fit in the limit, and even steps that add up to about the aim */
function pace(total, kind) {
  var t = AT[kind], letters = Math.max(1, Math.round(total * AT.minStep / t.limit)), steps = Math.ceil(total / letters);
  return { letters: letters, steps: steps, step: Math.max(AT.minStep, Math.round(t.aim / steps)), limit: t.limit };
}
/* two copies: the visible one is animated and hidden from assistive technology; the other holds the whole text */
function animated(html, id, kind) { return '<div class="anim" id="' + id + '" data-kind="' + (kind || 'record') + '"><div class="anim-v" aria-hidden="true">' + html + '</div><div class="sr">' + html + '</div></div>'; }
var GEN = 'You logged 5 of the last 7 days. Reading held every day until Friday, and screen time went over the limit twice, both times in the evening. Miso\'s fountain was cleaned on Monday and the filter is due today. For next week, try moving the stretching to the morning, which is when you have kept it most often.';
function reducedMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
function animator(box) {
  var walk = document.createTreeWalker(box.querySelector('.anim-v'), 4), nodes = [], node, total = 0, timer = null, guard = null;
  while ((node = walk.nextNode())) nodes.push(node);
  var parts = nodes.map(function (t) {
    var p = { text: t.nodeValue, done: document.createTextNode(t.nodeValue), cur: document.createElement('i'), rest: document.createElement('span') };
    p.cur.className = 'cur';
    p.rest.style.visibility = 'hidden';
    t.parentNode.insertBefore(p.done, t);
    t.parentNode.insertBefore(p.cur, t);
    t.parentNode.insertBefore(p.rest, t);
    t.parentNode.removeChild(t);
    total += p.text.length;
    return p;
  });
  function show(k) {
    var left = k, marked = false;
    parts.forEach(function (p) {
      var m = Math.max(0, Math.min(left, p.text.length)), here = timer !== null && !marked && m < p.text.length;
      p.done.nodeValue = p.text.slice(0, m);
      p.rest.textContent = p.text.slice(m);
      p.cur.className = here ? 'cur on' : 'cur';
      marked = marked || here;
      left -= p.text.length;
    });
  }
  function finish() {
    clearInterval(timer);
    clearTimeout(guard);
    timer = null;
    show(total);
  }
  function play() {
    finish();
    if (reducedMotion()) return false;
    try {
      var start = Date.now(), p = pace(total, box.getAttribute('data-kind'));
      timer = setInterval(function () {
        var k = Math.round((Date.now() - start) / p.step) * p.letters;
        if (k >= total) finish(); else show(k);
      }, p.step);
      guard = setTimeout(finish, p.limit);
      show(0);
    } catch (e) { finish(); }
    return true;
  }
  return { play: play, finish: finish, hold: function () { show(0); } };
}
/* wires the Play buttons, and plays the Pets screen once, the first time it is seen */
function startAnimatedText() {
  var status = document.getElementById('at-status');
  Array.prototype.forEach.call(document.querySelectorAll('[data-play]'), function (button) {
    var box = document.getElementById(button.getAttribute('data-play')), a = animator(box);
    box.addEventListener('click', a.finish);
    button.addEventListener('click', function () {
      status.textContent = a.play() ? '' : 'Reduce motion is on in the system, so the whole text appears at once.';
    });
  });
  var screen = document.getElementById('at-screen');
  if (!window.IntersectionObserver || reducedMotion()) return;
  var once = animator(screen), seen = false;
  var observer = new IntersectionObserver(function (entries) {
    if (seen) return;
    var e = entries[entries.length - 1];
    if (e.intersectionRatio >= 0.6) { seen = true; observer.disconnect(); once.play(); }
    /* the observer works, so the text can wait, empty, until it is seen */
    else if (!e.isIntersecting) once.hold();
  }, { threshold: [0, 0.6] });
  screen.addEventListener('click', function () { seen = true; observer.disconnect(); once.finish(); });
  observer.observe(screen);
}

/* ---------- screens ---------- */
var ST = '<div class="st"><span>09:41</span><span>15 SEP 2027</span></div>';
function fig(cls, inner, caption) { return '<figure><div class="phone ' + cls + '" lang="en">' + inner + '</div><figcaption>' + caption + '</figcaption></figure>'; }
var HEAD = tb('Trackers', 'track', { end: NEWBTN });
var home = ST + tb('Today\'s report', 'home', { end: '<small>WED</small>' }) + '<div class="body">' +
  entry('TRK', 'Trackers', '2 of 4 habits · screen 1 h 20', gl('track', C.sig)) +
  entry('MND', 'Mood: ' + MN[M[TODAY]], 'Logged at 08:30', moodIc(M[TODAY], false, 24)) +
  entry('PET', 'Pets', 'Miso: change the filter today', gl('pet', C.sig)) +
  entry('BIO', 'Food and bathroom', '2 entries, the last at 08:10', gl('food', C.sig)) +
  entry('SPT', 'Sport', 'Last session: Monday, 5 km', gl('sport', C.sig)) +
  entry('FUN', 'Leisure', '3 in the list', gl('leisure', C.sig)) +
  entry('BRD', 'Board games', '12 in the collection', gl('board', C.sig)) + '</div>' + dock(0);
var trkBody = '<div class="body"><p class="cap" style="margin-top:0">Last 3 weeks</p>' + axis(21) + [0,1,2,3,4].map(tracker).join('') + '<div style="margin-top:10px">' + habitLegend() + '</div></div>';
var trackers = ST + HEAD + tabs(['Today', 'Mood'], 0) + trkBody + dock(1);
function year(acc) {
  return ST + tb('Trackers', 'track', { end: '<small>2027</small>' }) + tabs(['Today', 'Mood'], 1) +
    '<div class="body">' + months(acc) + detail(acc) + moodLegend(acc) + '</div>' + dock(1);
}
var past = ST + tb('Mood', 'track', { back: true }) + '<div class="body" style="padding:8px 12px">' + monthHead() + calendar(false) + detail(false, true) +
  '<p class="cap">Change state</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + MN.map(function (n, i) {
    return btn('sec' + (i === M[SEL] ? ' sel' : ''), moodIc(i, false) + n + (i === M[SEL] ? ico('check') : '')); }).join('') + '</div></div>' + dock(1);
var pets = ST + tb('Pets', 'pet', { end: btn('ico', ico('plus'), 'Add') }) + tabs(['Miso', 'Calendar'], 0) + '<div class="body">' + animated(record(PET), 'at-screen') +
  '<p class="cap">Care</p>' + row(gl('food', C.sig), 'Clean the fountain', 'Done 2 days ago', check(false)) +
  row(gl('set', C.sig), 'Change the filter', 'Due today', check(false)) +
  '<p class="cap">Fountain cleaned, last 3 weeks</p>' + axis(21) + strip(2, 21, C.sig) +
  '<p class="cap">Next up</p>' + entry('3 Oct', 'Vet', 'Sunday, 17:30') + '</div>' + dock(2);
function form(time) {
  return ST + tb('New tracker', 'track', { back: true }) + '<div class="body form">' + NAME(time ? 'Screen time' : 'Read') + TYPE(time ? 1 : 0) +
    (time ? LIMIT() : '') + picks(time ? 3 : 0) + colors(time ? 9 : 6) + (time ? '' : REMIND) + '</div><div class="foot">' + btn('pri wide', 'Save') + '</div>';
}
var sheet = trackers + '<div class="scrim"></div><div class="bsheet" role="dialog" aria-label="Screen time, today"><b>Screen time · today</b><p class="help" style="margin-bottom:12px">Daily limit: 2 h</p>' +
  duration('Today\'s time', '1<span class="caret"></span>', '20', '', 'foc') +
  '<div class="flow" style="margin-top:12px">' + btn('sec', '+15 min') + btn('sec', '+30 min') + btn('sec', '+1 h') + '</div><div class="acts">' + btn('txt', 'Cancel') + btn('pri', 'Save') + '</div></div>';
function stateScreen(body) { return ST + HEAD + tabs(['Today', 'Mood'], 0) + '<div class="body">' + body + '</div>' + dock(1); }
var skeleton = [0,1,2].map(function () { return '<div class="trk"><div class="h"><div class="skel" style="width:28px;height:28px"></div><div class="t"><div class="skel" style="width:120px;margin-bottom:6px"></div><div class="skel" style="width:80px"></div></div></div><div class="skel" style="margin-bottom:4px"></div></div>'; }).join('');

var names = ['Read', 'No sugar', 'Stretch', 'Screen 1:20', 'Meditate'];
/* in landscape the Today / Mood tabs sit in the toolbar row, to save height */
var landTrk = dock(1, true) +'<div style="width:716px;padding:0 12px;display:flex;flex-direction:column">' + tb('Trackers', 'track', { mid: tabs(['Today', 'Mood'], 0), end: NEWBTN }) +
  '<div class="body" style="padding:0 0 8px"><div style="margin-left:184px">' + axis(29) + '</div>' +
  [0,1,2,3,4].map(function (t) { return '<div class="lr"><span class="nm">' + gl(TR[t][0], TC[t]) + names[t] + '</span>' + strip(t, 29) + endCtl(t) + '</div>'; }).join('') +
  '<div style="margin-top:10px">' + habitLegend() + '</div></div></div>';
var landYear = dock(1, true) +'<div style="width:716px;padding:0 12px;display:flex;flex-direction:column">' + tb('Trackers', 'track', { mid: tabs(['Today', 'Mood'], 1), end: '<small>2027</small>' }) +
  '<div style="display:flex;gap:16px;flex:1;min-height:0;padding-top:4px"><div style="width:448px;overflow-y:auto">' +
  months(false).replace('class="months"', 'class="months" style="grid-template-columns:repeat(4,100px)"') +
  '</div><div style="width:228px">' + detail(false, true) + moodLegend(false, true) + '<div style="margin-top:4px">' + btn('txt', 'Open month') + '</div></div></div></div>';
var landForm = tb('New tracker', 'track', { back: true, end: btn('pri', 'Save') }) + '<div class="two"><div class="form">' + NAME('Screen time') + TYPE(1) + LIMIT() +
  '</div><div class="form">' + picks(3) + colors(9) + '</div></div>';

var bigForm = ST + tb('New tracker', 'track', { back: true }) + '<div class="body form">' + NAME('Screen time') + TYPE(1) + LIMIT() + picks(3) + colors(9) + '</div><div class="foot">' + btn('pri wide', 'Save') + '</div>';
var bigPicker = ST + tb('New tracker', 'track', { back: true }) + '<div class="scrim"></div><div class="mid">' + timePicker(false) + '</div>';
var bigTrk = ST + HEAD + tabs(['Today', 'Mood'], 0) + '<div class="body"><p class="cap" style="margin-top:0">30 Aug to 19 Sep</p>' +
  [0,1,2,3,4].map(tracker).join('') + '</div>' + dock(1);

/* ---------- identity ---------- */
function panel(title, body, wide) { return '<section class="panel' + (wide ? ' wide' : '') + '"><h3>' + title + '</h3>' + body + '</section>'; }
function table(head, rows) {
  return '<table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
    rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
}
function chipc(h) { return '<i style="background:' + h + '"></i>' + h; }
function lab(t) { return '<p class="lab">' + t + '</p>'; }
function flow(a) { return '<div class="flow">' + a + '</div>'; }
function pixels(a) { var o = ''; for (var i = 0; i < 60; i++) o += sq((i % 12) * 14, Math.floor(i / 12) * 14, 12, 'fill="' + a[(i * 7 + Math.floor(i / 12) * 3 + (i % 5)) % a.length] + '"'); return svg(168, 68, o, 'Pixel sample'); }
function blocks(a) { var o = ''; a.forEach(function (c, i) { o += sq(i * 28, 0, 24, 'fill="' + c + '"'); }); return svg(164, 24, o, 'The six colors in order'); }

var identity =
  panel('Interface colors', table(['Token', 'Value', 'Use', 'Contrast (estimate)'], [
    ['background', chipc(C.bg), 'screens, dock', '-'],
    ['surface', chipc(C.surf), 'fields, cards, sheets, disabled tab', '-'],
    ['divider', chipc(C.line), 'decorative lines, pressed fill, unselected tab', 'muted text on it about 4.9:1'],
    ['state line', chipc(C.out), 'control outlines, empty cells, field bar', '3.7:1 on background, 3.3:1 on surface'],
    ['muted text', chipc(C.mut), 'labels, help, inactive', '7.4:1, 6.4:1'],
    ['text', chipc(C.tx), 'text, today', '14:1, 12.6:1'],
    ['signature', chipc(C.sig), 'primary action, selected tab and dock entry, bar of the focused field, lit line', '7.6:1'],
    ['signature pressed', chipc(C.sigp), 'pressed primary button', 'about 5:1 with background text'],
    ['alert', chipc(C.danger), 'errors and destructive actions only, always with text; an error also has an icon', '5.6:1'],
    ['scrim', '#000000 at 60 %', 'behind sheets and dialogs', '-']]), true) +
  panel('Data colors: trackers and mood', table(['Name', 'Value', 'Contrast (estimate)', 'Mood state'], DATA.map(function (c) { return [c[0], chipc(c[1]), c[2], c[3] || '-']; })) + '<p class="doc" style="margin-top:8px">One palette: a tracker can use any of the ten, red included. Red as a data color never means error, because an error always has an icon and text. The same ratio applies on the background and to the cut-out on top of the color.</p>' + lab('As pixels') + pixels(TRK)) +
  panel('Mood states', table(['State', 'Color', 'Symbol'], MN.map(function (n, i) { return [n, CN[MOODI[i]], moodIc(i, true, 16)]; })) +
    lab('Legend') + moodLegend(false) + lab('In order, then in greyscale') + blocks(MOOD) + '<div style="filter:grayscale(1);margin-top:6px">' + blocks(MOOD) + '</div>' +
    '<p class="doc" style="margin-top:6px">Days are pure colors. In greyscale there are only two bands, so the legend and the selected day give the word. The symbols of the table appear only with "improve accessibility" on (see Pixel cell in section 3).</p>') +
  panel('Type', table(['Style', 'Font, size / line (sp), weight', 'Sample'], [
    ['Display', 'Oxanium 40/48, 200', '<span style="font:200 40px/48px var(--title)">1 h 20</span>'],
    ['Number', 'Oxanium 30/36, 300', '<span style="font:300 30px/36px var(--title)">76 %</span>'],
    ['Title', 'Oxanium 20/28, 400', '<span style="font:400 20px/28px var(--title)">Trackers</span>'],
    ['Subtitle', 'Oxanium 18/24, 400', '<span style="font:400 18px/24px var(--title)">Delete “Read”?</span>'],
    ['Item', 'Oxanium 16/22, 400', '<span style="font:400 16px/22px var(--title)">No sugar</span>'],
    ['Button', 'Oxanium 15/20, 400 (primary 600). Also the segmented selector, 600 when selected','<span style="font:600 15px/20px var(--title)">Save</span>'],
    ['Tab', 'Oxanium 13/18, 400 (selected 600), uppercase, 0.1 em','<span style="font:600 13px/18px var(--title);letter-spacing:.1em">MOOD</span>'],
    ['Calendar day', 'Oxanium 13/19, 400', '<span style="font:400 13px/19px var(--title)">10 20 30</span>'],
    ['Field label', 'Oxanium 12/18, 400, muted text', '<span style="font:400 12px/18px var(--title);color:var(--mut)">Daily limit</span>'],
    ['Caption: section captions, weekday letters, day axis', 'Oxanium 12/18, 400, muted text', '<span style="font:400 12px/18px var(--title);color:var(--mut)">Last 3 weeks · M T W T F S S</span>'],
    ['Month name', 'Oxanium 12/17, 400, muted text', '<span style="font:400 12px/17px var(--title);color:var(--mut)">SEP</span>'],
    ['Code: short codes, dock, status bar, toolbar end, badge', 'Oxanium 12/18, 400 (dock 0.08 em)', '<span style="font:400 12px/18px var(--title)">TRK · 15 SEP 2027 · 09:41</span>'],
    ['Body', 'Chakra Petch 14/20, 400', '<span class="app">Small steps, every day.</span>'],
    ['Record (label and value)', 'Chakra Petch 13/19, 400', '<span class="d13">Next: 30 Oct</span>'],
    ['Secondary line of a row', 'Chakra Petch 12/16, 400, muted text', '<span class="d12">1 h 20 min · 08:30</span>'],
    ['Helper', 'Chakra Petch 12/16, 400', '<span class="help">30 characters at most.</span>'],
    ['Error message', 'Chakra Petch 12/16, 500, alert color, 14 dp warning icon', errText('The name is required.')],
    ['Spanish characters', 'both fonts', '<span lang="es" style="font-family:var(--title)">á é í ó ú ñ ü ¿ ¡</span><br><span lang="es" class="app">á é í ó ú ñ ü ¿ ¡</span>']]) +
    '<p class="doc" style="margin-top:8px">The annotations of this document use the font of the system. It is not part of the app.</p>', true) +
  panel('Spacing (dp)', table(['Token', 'Value', 'Typical use'], [['xs', '4', 'icon to code in the dock, gap between tabs'], ['sm', '8', 'between related controls'], ['md', '12', 'inside cards and fields, between form fields'], ['lg', '16', 'screen margin, sheet padding'], ['xl', '24', 'between groups'], ['xxl', '32', 'around empty and error states']]) + '<p class="doc" style="margin-top:8px">The month calendar uses a 12 dp margin so that seven 48 dp days fit in 360 dp.</p>') +
  panel('Sizes (dp)', table(['Element', 'Value'], [['Touch target, minimum', '48 x 48'], ['Button, field, segmented, tab', '48 high (segmented 50)'], ['Multi-line field', '88 high, grows'], ['Section toolbar', '64 portrait, 48 landscape'], ['Bottom dock / side dock', '56 high / 64 wide'], ['Dock entry (selected block)', '80 x 48 portrait, 55 x 56 in the side dock'], ['Action icon in an error message', '14'], ['Color picker swatch', '59 x 48, five per row'], ['Time picker digits', 'Display 40 sp, 80 x 56 touch area'], ['Accessibility symbol', '8 in cells of 12 and 13, 10.7 in 16'],['List row / tracker row', '64 / 73 (52 + cells 17 + 4)'], ['Checkbox, radio / switch', '22 / 48 x 28'], ['Chip', '32 high, 48 touch'], ['Slider thumb', '20'], ['Cell: tracker / year / calendar', '13 / 12 / 16, gaps 2.5 / 2 dp'], ['Calendar day', '48 x 52'], ['Glyph: toolbar and rows / dock', '28 / 14'], ['Action icon', '20']])) +
  panel('Shapes (dp)', table(['Element', 'Corner'], [['Controls, fields, cards, sheets (top), menus', '6'], ['Selected dock entry', '6, never cut'], ['Cells 12 to 16 dp', '3'], ['Badge, switch knob', '3'], ['Tab, first in the row (selected or not)', '6, with a 10 dp cut at the bottom right'], ['Tab, last in the row', '6, with a 10 dp cut at the bottom left'], ['Tab, in the middle', '6, with a 10 dp cut at both bottom corners'], ['Pixels of a glyph, blocks of an accessibility symbol', '0'],['Pill or circle shapes', 'not used (except the no-record and future dots)']])) +
  panel('Lines (dp)', table(['Line', 'Width'], [['Divider, toolbar line, secondary button border', '1'], ['Outline of empty, near and over cells', '1'], ['Cross of an over cell', '2'], ['Checkbox, radio, switch outline', '2'], ['Field bar: rest / focused, open and error', '2 / 3'], ['Lit line of the record card', '3, left'], ['Accessibility symbol stroke', '2 in cells of 12 and 13, 2.7 in 16'], ['Bar under the time digits being typed', '24 x 3'],['Today ring / selected ring on cells', '1 / 2'], ['Dashed or dotted lines', 'never']])) +
  panel('Component states and details (dp)', table(['Element', 'Value'], [
    ['Pressed: secondary, text, destructive and icon button, segment, chip, menu item, row', 'divider fill'],
    ['Pressed: primary button', 'signature pressed fill'],
    ['Pressed: tab', 'label in the text color'],
    ['Pressed: checkbox, radio, switch, slider thumb', '8 halo in divider color'],
    ['Disabled: button, field, checkbox, radio, switch, chip', 'surface fill, 1 divider border or field bar, muted text'],
    ['Disabled: tab / slider', 'surface fill with state line label / state line'],
    ['Selected: secondary button', '2 signature border and a check'],
    ['Selected: menu item', '3 signature bar on the left, signature text and a check'],
    ['Selected: icon in the picker', '2 text-color border'],
    ['Selected: color swatch', '2 text-color outline, offset 2, and a check'],
    ['Bottom sheet top line', '2, signature'],
    ['Slider track', '4 high'],
    ['Switch knob', '18 x 18'],
    ['Segmented selector, error border', '2, alert'],
    ['Loading and progress blocks', '14 x 14, gap 3, corner 3; loading loops every 1 s'],
    ['Badge / dot', '18 high, 18 wide at least / 8 x 8'],
    ['Accessibility symbol in a 24 cell', '16, stroke 4']]), true) +
  panel('Icon style', '<ul><li>Section and tracker glyphs: 7 x 7 square pixels in one color, no outline, no gradient. 28 dp (pixel 3.4, pitch 4), 14 dp in the dock (1.8, 2).</li><li>Action icons: 20 dp, 2 dp strokes, square ends, straight segments.</li><li>Every icon-only control has a spoken name. Decorative glyphs are skipped.</li></ul>' + lab('Glyphs: home, trackers, pets, food, sport, leisure, games, system') + flow(['home','track','pet','food','sport','leisure','board','set'].map(function (g) { return gl(g, C.sig); }).join('')) + lab('Actions') + flow(Object.keys(I).map(function (n) { return ico(n); }).join('')));

var effects =
  panel('Allowed', '<ul><li><b>Loading:</b> pixel blocks that light up in turn.</li><li><b>Entering a section:</b> one line of pixels fills once under 250 ms, without delaying any touch.</li><li><b>Empty and error states:</b> the section glyph or a warning, still.</li><li><b>Flavor text:</b> short codes (TRK, HOM) and the date, in Oxanium.</li><li><b>Animated text:</b> the record card when a detail is opened, such as a pet, and long texts generated by the app. It runs once when the screen is opened, not when scrolling or coming back. It takes up to 1.5 s for a record card and up to 2.5 s for a long text. Never in lists, forms, buttons, errors, dialogs or any text needed to act quickly. TalkBack reads the whole text at once. See Animated text in section 4.</li></ul>') +
  panel('Not allowed', '<ul><li>Anything behind text, fields, cells or charts.</li><li>Scanlines, grain, noise, glitch, glow or gradients.</li><li>Loops, except while loading.</li><li>Effects that delay input or move content being read.</li><li>Dashed or dotted lines, device casings, screws.</li><li>With "reduce motion" on in the system, everything stays still.</li></ul>') +
  panel('Two examples', lab('1. Loading (loops only while waiting)') + '<div class="blocks run"><i></i><i></i><i></i><i></i><i></i></div>' + lab('2. Section entry, final frame') + '<div class="blocks"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div><p class="help" style="margin-top:6px;font-family:var(--title)">TRK · ready</p>');

/* ---------- tracker types ---------- */
/* each legend of this section lists only the states of one tracker, in its color */
function typeLegend(states, color) {
  var name = { done: 'Done', miss: 'Not done', within: 'Within', near: 'Near', over: 'Over', none: 'No record', future: 'Future' };
  return '<div class="leg" style="margin:10px 0">' + states.map(function (s) { return '<span>' + ic(s, color) + name[s] + '</span>'; }).join('') + '</div>';
}
var LIMIT_STATES = ['within', 'near', 'over', 'none', 'future'];
var types = panel('Regular tracker', lab('Yes / no') + axis(21) + tracker(0) + typeLegend(['done', 'miss', 'none', 'future'], TC[0])) +
  panel('Limit trackers', axis(21) +
    lab('Time with a daily limit') + limitRow(3, 'phone', 'Screen time', '1 h 20 min · limit 2 h', TC[3]) + typeLegend(LIMIT_STATES, TC[3]) +
    lab('Number with a daily limit') + limitRow(5, 'food', 'Coffee', '3 cups · limit 3', TRK[1]) + typeLegend(LIMIT_STATES, TRK[1])) +
  panel('The shapes', table(['State', 'Cell', 'Shape'], [
    ['Done', ic('done', TC[0]), 'full, tracker color'],
    ['Within', ic('within', TC[3]), 'full, tracker color'],
    ['Near', ic('near', TC[3]), 'outlined in the tracker color, lower half full'],
    ['Over', ic('over', TC[3]), 'outlined in the tracker color, empty, with a cross'],
    ['Not done', ic('miss'), 'grey outline, empty'],
    ['No record', ic('none'), 'grey outline with a center dot'],
    ['Future', ic('future'), 'small grey dot']]) +
    '<p class="doc" style="margin-top:8px">Done, Within, Near and Over, filled or outlined, always use the color of their own tracker. Not done, No record and Future are grey.</p>');

/* ---------- accessibility symbols, by size ---------- */
function symbolSizes() {
  return [12, 13, 16].map(function (s) {
    return lab('Accessibility symbols, ' + s + ' dp') + '<div class="leg">' + MN.map(function (n, i) { return '<span>' + moodIc(i, true, s) + n + '</span>'; }).join('') + '</div>';
  }).join('');
}
function symbolsEnlarged() {
  var o = ''; MN.forEach(function (n, i) { o += moodCell(i * 14 + 1, 1, 12, i, true); });
  return lab('Enlarged, in the same order') + svg(84, 14, o, 'Accessibility symbols enlarged').replace('width="84" height="14"', 'width="328" height="55"');
}

/* ---------- component sheet ---------- */
function opt(ctl, text) { return '<span class="opt">' + ctl + '<span>' + text + '</span></span>'; }
var TICK = ico('check');
function buttons(kind, text, label) { return flow(btn(kind, text, label) + btn(kind + ' press', text, label) + btn(kind + ' dis', text, label)); }
function full(html) { return '<div style="margin:0 -16px">' + html + '</div>'; }
var atoms1 =
  panel('Text styles', '<p style="font:200 40px/48px var(--title)">Display</p><p style="font:400 20px/28px var(--title)">Title</p><p style="font:400 16px/22px var(--title)">Item</p><p>Body</p><p class="help">Helper</p><p class="d13">Record 1 h 20 min</p><p class="d12">Secondary line 08:30</p><p style="font:12px/18px var(--title)">Code TRK · 15 SEP 2027</p>') +
  panel('Buttons (default, pressed, disabled)', lab('Primary') + buttons('pri', 'Save') + lab('Secondary') + buttons('sec', 'Edit') + lab('Secondary, selected') + btn('sec sel', 'Good' + ico('check')) +lab('Text') + buttons('txt', 'Cancel') + lab('Destructive') + buttons('des', 'Delete') + lab('Icon only') + buttons('ico', ico('plus'), 'Add')) +
  panel('Text input', field('Empty', 'Tracker name', 'ph') + field('Focused', 'Re<span class="caret"></span>', 'foc') + field('Filled', 'Read') + field('Error', 'Enter a name', 'err ph', 'The name is required.', 'err') + field('Disabled', 'Read', 'dis')) +
  panel('Multi-line text', field('Empty', 'Add a note', 'area ph') + field('Focused', 'Chapter 4<span class="caret"></span>', 'area foc') + field('Filled', 'Chapter 4. Continue tomorrow night.', 'area') + field('Error', 'Too long', 'area err', '500 characters at most.', 'err') + field('Disabled', 'No notes', 'area dis')) +
  panel('Number and duration', field('Empty number', '0', 'ph') + field('Focused number', '<span class="grow">12<span class="caret"></span></span><span class="help">pages</span>', 'foc') + duration('Duration', '1', '20') + duration('Focused duration', '1<span class="caret"></span>', '20', '', 'foc') + duration('Duration with error', '30', '00', '24 h at most.', 'err') + duration('Disabled', '0', '00', '', 'dis')) +
  panel('Search field', lab('Empty, focused with text, no results, disabled') + search('Search', 'ph') + lab('') + search('Rea<span class="caret"></span>', 'foc', true) + lab('') + search('xyz', '', true) + '<p class="help">No results.</p>' + lab('') + search('Search', 'dis')) +
  panel('Checkbox', flow(opt('<span class="box"></span>', 'Off') + opt('<span class="box on">' + TICK + '</span>', 'Checked') + opt('<span class="box press"></span>', 'Pressed') + opt('<span class="box dis"></span>', 'Unavailable') + opt('<span class="box" style="border-color:var(--danger)"></span>', 'Required')) + errText('Tick the box to continue.')) +
  panel('Radio button (diamond)', flow(opt('<span class="rad on"></span>', 'Daily') + opt('<span class="rad"></span>', 'Weekly') + opt('<span class="rad press"></span>', 'Pressed') + opt('<span class="rad dis"></span>', 'Monthly'))) +
  panel('Switch', flow(opt('<span class="sww"><i></i></span>', 'Off') + opt('<span class="sww on"><i></i></span>', 'On') + opt('<span class="sww press"><i></i></span>', 'Pressed') + opt('<span class="sww dis"><i></i></span>', 'Locked')) + lab('Setting agreed in the spec, off by default') + '<div class="opt" style="justify-content:space-between"><span>Improve accessibility</span><span class="sww"><i></i></span></div>') +
  panel('Segmented selector', lab('Selected and pressed') + seg(['Yes / no', 'Time', 'Number'], 0, '', 1) + lab('Error: nothing chosen') + seg(['Yes / no', 'Time', 'Number'], -1, 'err') + errText('Choose a type.') +lab('Disabled') + seg(['Week', 'Month'], -1, 'dis')) +
  panel('Tabs', '<p class="doc">The cut depends on the position, not on the selection.</p>' + lab('First selected') + full(tabs(['Day', 'Week', 'Month'], 0)) + lab('Middle selected') + full(tabs(['Day', 'Week', 'Month'], 1)) + lab('Last selected') + full(tabs(['Day', 'Week', 'Month'], 2)) + lab('Two tabs') + full(tabs(['Today', 'Mood'], 0) + tabs(['Today', 'Mood'], 1)) + lab('Pressed (second tab)') + full(tabs(['Today', 'Mood'], 0, 'press')) + lab('Disabled') + full(tabs(['Miso', 'Calendar'], -1, '', 'off'))) +
  panel('Dropdown', drop('Default', 'Every day') + drop('Open', 'Every day', 'open', 'up') +drop('Empty', 'Choose an option', 'ph') + drop('Error', 'Choose an option', 'err ph', 'down', 'Required field.') + drop('Disabled', 'Every day', 'dis')) +
  panel('Chip', lab('Default, selected, pressed, disabled (48 dp touch)') +flow('<span class="hit"><span class="chip">Health</span></span><span class="hit"><span class="chip on">' + TICK + 'Home</span></span><span class="hit"><span class="chip press">Leisure</span></span><span class="hit"><span class="chip dis">Travel</span></span>')) +
  panel('Slider', lab('Default') + '<div class="sld" role="slider" aria-label="Intensity" aria-valuenow="60"><i></i><b></b></div>' + lab('Pressed') + '<div class="sld press"><i></i><b></b></div>' + lab('Disabled') + '<div class="sld off"><i></i><b></b></div>') +
  panel('Stepper', lab('Default') + flow(btn('ico', ico('minus'), 'Subtract') + '<b style="font:400 20px/28px var(--title);width:56px;text-align:center">12</b>' + btn('ico', ico('plus'), 'Add')) + lab('At the minimum, minus disabled') + flow(btn('ico dis', ico('minus'), 'Subtract') + '<b style="font:400 20px/28px var(--title);width:56px;text-align:center">0</b>' + btn('ico press', ico('plus'), 'Add')));
var atoms2 =
  panel('Progress and loading', lab('Progress: 6 of 10') + '<div class="blocks" role="progressbar" aria-valuenow="6" aria-valuemax="10">' + '<i class="on"></i>'.repeat(6) + '<i></i>'.repeat(4) + '</div>' + lab('Loading') + '<div class="blocks run"><i></i><i></i><i></i><i></i><i></i></div>') +
  panel('Divider', '<p>Above</p><hr class="rule"><p>Below</p>') +
  panel('Badge', flow('<span class="badge">3</span> <span class="doc">pending</span> <span class="badge alert">1</span> <span class="doc">error</span> <span class="badge dot"></span> <span class="doc">new</span>') + lab('On a button; the name also says the count') + '<span style="position:relative;display:inline-block">' + btn('ico', gl('pet'), 'Pets, 1 pending') + '<span class="badge" style="position:absolute;top:-6px;right:-6px">1</span></span>') +
  panel('Pixel cell', habitLegend() + lab('Today and selected') + flow(svg(20, 20, cell(3, 3, 13, 'done', TC[0]) + ring(3, 3, 13)) + '<span class="doc">Today</span>' + svg(20, 20, cell(3, 3, 13, 'done', TC[0]) + ring(3, 3, 13, C.sig)) + '<span class="doc">Selected</span>') + lab('Mood and no record') + flow(MN.map(function (n, i) { return moodIc(i, false, 16); }).join('') + ic('none')) +
    '<p class="doc" style="margin-top:10px">With "improve accessibility" on, each symbol is cut out of its cell, showing the background. Square blocks, never a cross.</p>' + symbolSizes() + symbolsEnlarged()) +
  panel('Glyph and action icon', flow(['book','sugar','stretch','phone','calm'].map(function (g, i) { return gl(g, TC[i]); }).join('')) + lab('Dock size') + flow(DOCK.map(function (a) { return gl(a[0], '', true); }).join('')) + lab('Actions') + flow(Object.keys(I).map(function (n) { return ico(n); }).join('')));

var mol1 =
  panel('Section toolbar', '<div style="margin:0 -15px">' + tb('Trackers', 'track', { end: NEWBTN }) + tb('Pets', 'pet', { back: true, end: btn('ico press', ico('plus'), 'Add') }) + tb('Mood', 'track', { back: true, end: '<small>2027</small>' }) + '</div>') +
  panel('Form field', field('Name', 'Read', '', '30 characters at most.') + field('Name', 'Read', 'foc', '30 characters at most.') + field('Name', 'Read', 'err', 'A tracker with that name already exists.', 'err') + field('Name', 'Read', 'dis', 'It cannot be changed.')) +
  panel('Dropdown menu (open)', drop('Frequency', 'Every day', 'open', 'up') + '<div class="menu" role="listbox"><span class="on">Every day' + TICK + '</span><span class="press">Weekdays</span><span>Weekends</span><span style="color:var(--mut)">Custom (not available)</span></div>') +
  panel('Date selector', '<div class="dates">' + btn('ico', ico('back'), 'Previous day') + '<span>Wed 15 Sep 2027<br><small class="help">Today</small></span>' + btn('ico dis', ico('next'), 'Next day') + '</div>') +
  panel('Month calendar', '<div style="margin:0 -11px">' + monthHead() + calendar(false, true) + '</div><p class="doc">Selected: teal frame (8). Today: inverted number (15). Future: muted number and dot. Pressed: 2. No record: hollow with dot (6).</p>') +
  panel('Time picker', '<p class="doc">Large thin digits without a box, arrows, and a short bar under the part being typed. It is an accepted exception to the look of the text inputs, because it is a complex component. Tapping a number opens the numeric keyboard. The duration field stays a text input.</p>' +
    lab('At rest') + timePicker(false) + lab('Typing the hour') + timePicker(true) + '<p class="doc" style="margin-top:8px">With the largest font the digits grow to 80 sp and the columns widen.</p>') +
  panel('Dialog', '<div class="over" role="dialog" aria-label="Delete tracker"><b>Delete “Read”?</b><p>Its history will be lost. This cannot be undone.</p><div class="acts">' + btn('txt', 'Cancel') + btn('des', 'Delete') + '</div></div>') +
  panel('Bottom sheet', '<div style="position:relative;height:230px;margin:0 -15px -15px;background:rgba(0,0,0,.4)"><div class="bsheet"><b>Today\'s mood</b><div class="flow">' + btn('sec', 'Good') + btn('sec press', 'Sad') + btn('sec', 'Angry') + '</div><div class="acts">' + btn('txt', 'Cancel') + btn('pri', 'Save') + '</div></div></div>') +
  /* three tabs above and the dock below, to check that they are told apart */
  panel('Bottom dock', '<p class="doc">Selected entry: a solid block, never cut. The codes are the same in every app language; SYS is always the system entry. TalkBack reads the full name.</p>' + lab('Under three tabs: TRK selected, PET pressed') +
    '<div style="margin:0 -15px;border-top:1px solid var(--line)">' + tabs(['Day', 'Week', 'Month'], 1) + '<div style="height:32px"></div>' + dock(1, false, 2) + '</div>' +
    lab('Landscape side dock') + '<div style="display:flex;justify-content:center">' + dock(1, true) + '</div>');
var mol2 =
  panel('Record card (label and value list)', record(PET) + lab('With missing values') + record([['Species', 'Cat'], ['Vaccine', 'No record']])) +
  panel('Tracker row (done, pending, value, pressed)', tracker(0) + tracker(1) + tracker(3) + lab('Pressed') + '<div style="background:var(--line)">' + tracker(2) + '</div>') +
  panel('Report entry', entry('PET', 'Pets', 'Miso: change the filter today', gl('pet', C.sig)) + entry('TRK', 'Trackers', 'Pressed', gl('track', C.sig), 'press')) +
  panel('List row', row(gl('set', C.sig), 'Settings', 'Backup', ico('next')) + row(gl('pet', C.sig), 'Reminders', 'Pressed', '<span class="badge">2</span>', 'press') + row(gl('food', C.mut), 'Export', 'Not available', '', 'dis')) +
  panel('Month block (default, pressed)', flow(month(8) + month(8, false, 'press'))) +
  panel('Animated text',
    '<p class="doc">Writes a text letter by letter, very fast, like a terminal. Tap the text while it is being written to complete it. With "reduce motion" on, it appears at once. TalkBack reads the whole text once, never letter by letter.</p>' +
    lab('1. Record card, when a detail is opened') + '<button class="play" data-play="at-record">Play</button>' + animated(record(PET), 'at-record') + '<p class="cap">Care</p>' + row(gl('food', C.sig), 'Clean the fountain', 'Done 2 days ago') +
    lab('2. Long text generated by the app (invented, stands for a future AI text)') + '<button class="play" data-play="at-long">Play</button><div class="gen"><b>Weekly summary</b>' + animated('<p>' + GEN + '</p>', 'at-long', 'long') + '</div><p class="cap">Next up</p>' +
    '<p class="doc" id="at-status" role="status"></p>' +
    lab('Values') + table(['Value', 'Setting'], [
      ['Record card', 'about 1.4 s, never over 1.5 s; 1 letter every 24 ms in this example'],
      ['Long text', 'about 2.4 s, never over 2.5 s; 2 letters every 16 ms in this example'],
      ['Letters per step', 'the fewest that fit in the time, so a longer text writes more at once; a step is never shorter than 16 ms'],
      ['Cursor', '2 wide, 1 line of text high, signature color, steady; only while writing'],
      ['Space', 'the final size is reserved from the start'],
      ['Runs', 'once when the screen is opened']]) +
    lab('Where') + '<ul><li>Yes: the record card of an opened detail, and long texts generated by the app.</li><li>No: lists, forms, buttons, errors, dialogs and any text needed to act quickly.</li></ul>') +
  panel('Section title','<p class="cap">Care</p><hr class="rule"><p class="cap">Next up</p>') +
  panel('Legend', lab('Trackers') + habitLegend() + lab('Mood') + moodLegend(false)) +
  panel('Stat tile', flow('<div class="stat"><span class="help">Streak</span><b>12</b><span class="help">days</span></div><div class="stat"><span class="help">Completed</span><b>76 %</b><span class="help">September</span></div>') + lab('No data') + '<div class="stat"><span class="help">Streak</span><b>-</b><span class="help">no records</span></div>') +
  panel('Snackbar', '<div class="snack" role="status"><span>Tracker saved</span>' + btn('txt', 'Undo') + '</div>') +
  panel('Empty state', emptyState()) +
  panel('Loading state', loading()) +
  panel('Error state', errorState());

var LIST = table(['Type', 'Story group 1: buttons, selectors, inputs and what they need', 'Story group 2: the rest'], [
  ['Atoms', 'Text styles, action icons, button (primary, secondary, text, destructive, icon), text input, multi-line text, number and duration input, search field, checkbox, radio button, switch, segmented selector, tabs, dropdown, chip, slider, stepper', 'Progress and loading, divider, badge, pixel cell, glyph'],
  ['Molecules', 'Section toolbar, bottom dock, form field, dropdown menu, date selector, month calendar, time picker, dialog, bottom sheet', 'Record card, animated text, tracker row, report entry, list row, month block, section title, legend, stat tile, snackbar, empty state, loading state, error state']]);

document.getElementById('app').innerHTML =
  '<h2 id="identity">1. Identity</h2><div class="sheet">' + identity + '</div>' +
  '<h2 id="effects">2. Effects: where they are allowed</h2><div class="sheet">' + effects + '</div>' +
  '<h2 id="atoms">3. Atoms</h2><p class="note">Group 1: buttons, selectors and inputs. Only the fields where text is typed show a focused state; TalkBack and keyboard focus are drawn by the system.</p><div class="sheet">' + atoms1 + '</div><p class="note" style="margin-top:20px">Group 2: the rest.</p><div class="sheet">' + atoms2 + '</div>' +
  '<h2 id="molecules">4. Molecules</h2><p class="note">Group 1: frame and selection.</p><div class="sheet">' + mol1 + '</div><p class="note" style="margin-top:20px">Group 2: data and feedback.</p><div class="sheet">' + mol2 + '</div>' +
  '<h2 id="list">5. Component list</h2><div class="sheet">' + panel('Atoms and molecules', LIST, true) + '</div>' +
  '<h2 id="limits">6. Tracker types</h2><p class="note">Three types: yes / no, time with a daily limit and number with a daily limit. Done and the limit states keep the color of their tracker, and every state differs by shape. The alert red is not used here.</p><div class="sheet">' + types + '</div>' +
  '<h2 id="screens">7. Example screens, portrait 360 x 780</h2><p class="note">Scroll inside a frame when its content is longer. The report codes on Home (TRK, MND, PET, BIO, SPT, FUN, BRD) are never translated, like the dock codes.</p><div class="screens">' +
    fig('', home, 'Home: report of the day.') +
    fig('', trackers, 'Trackers: five trackers, current week included, so future days show.') +
    fig('', year(false), 'Mood year, improve accessibility off (default).') +
    fig('', year(true), 'Mood year, improve accessibility on.') +
    fig('', past, 'Past day: opened from a month block, then a 48 x 52 dp day.') +
    fig('', pets, 'Pets.') +
    fig('', form(false), 'New tracker, yes/no.') +
    fig('', form(true), 'New tracker, time: adds the daily limit.') +
    fig('', sheet, 'Entering today\'s time.') +
    fig('', stateScreen(emptyState('full')), 'Empty.') +
    fig('', stateScreen(skeleton + loading()), 'Loading.') +
    fig('', stateScreen(errorState('full')), 'Error.') +
  '</div><h2 id="land">8. Landscape, 780 x 360</h2><div class="screens">' +
    fig('land', landTrk, 'Trackers: tabs in the toolbar row, 29 days. The list scrolls down to the legend; toolbar and dock stay.') +
    fig('land', landYear, 'Mood year: tabs in the toolbar row. The months scroll; detail and legend stay.') +
    fig('land col', landForm, 'New tracker: save in the toolbar.') +
  '</div><h2 id="big">9. Largest font size, about 200 %</h2><p class="note">Text sizes are doubled by hand to approximate Android at its maximum; the system scales large text less, so the app should do no worse. Rules: rows and buttons grow, segments and duration fields stack, day letters give way to a date range, content scrolls.</p><div class="screens">' +
    fig('big', bigForm, 'Form. Scroll to reach every field; save stays fixed.') +
    fig('big', bigTrk, 'Tracker rows. Names and values wrap.') +
    fig('big', bigPicker, 'Time picker. Digits and buttons grow.') +
  '</div>';
startAnimatedText();
})();
