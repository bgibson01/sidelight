// The page in the colors of the visitor's team. The scenes are drawn here, so one small file covers all 32 teams.
// The team is remembered in this browser only. Nothing is sent anywhere.
(() => {
const TEAMS = {   // city, name, text, fill, icons, goal light A and B
ANA:['Anaheim','Ducks','FF4800','FF4800','FF4800','FC4C02','C9A45C'],BOS:['Boston','Bruins','FFB618','FFB618','FFB618','FFB000','FFB000'],
BUF:['Buffalo','Sabres','6EA0FF','0A3FB5','FFBA00','0A48E6','FFB000'],CGY:['Calgary','Flames','EE0429','EE0429','FFBE39','E0101E','FFA814'],
CAR:['Carolina','Hurricanes','EE0429','EE0429','EE0429','F00E20','F00E20'],CHI:['Chicago','Blackhawks','E7122E','D8112B','D8112B','E80E26','E80E26'],
COL:['Colorado','Avalanche','E0527E','A41C39','4F9BD9','B0083C','1470C8'],CBJ:['Columbus','Blue Jackets','6EA0FF','0B3C93','EE0429','0A3CDC','E80E26'],
DAL:['Dallas','Stars','00994A','00994A','00994A','00A050','00A050'],DET:['Detroit','Red Wings','E61831','E61831','E61831','F00E20','F00E20'],
EDM:['Edmonton','Oilers','F64010','F64010','F64010','FF4C00','0A48E6'],FLA:['Florida','Panthers','E7122E','CD1029','C9A25F','E80E26','D0A24A'],
LAK:['Los Angeles','Kings','A4AAAC','A4AAAC','A4AAAC','A2AAB4','A2AAB4'],MIN:['Minnesota','Wild','008658','00704A','E6CAA4','00804A','D8142C'],
MTL:['Montreal','Canadiens','E61330','C51029','D5112C','E01028','0A48E6'],NSH:['Nashville','Predators','FFBA31','FFBA31','FFBA31','FFB000','FFB000'],
NJD:['New Jersey','Devils','EE0000','EE0000','EE0000','F00E20','F00E20'],NYI:['New York','Islanders','FF8A45','0055A8','FF6910','0A5AE6','FF6A14'],
NYR:['New York','Rangers','6EA0FF','0050B0','E61829','0A48E6','E80E26'],OTT:['Ottawa','Senators','EE0429','EE0429','C59952','E0101E','C9A45C'],
PHI:['Philadelphia','Flyers','F64000','F64000','F64000','FF4C00','FF4C00'],PIT:['Pittsburgh','Penguins','FFBA00','FFBA00','FFBA00','FFB000','FFB000'],
SJS:['San Jose','Sharks','00859E','00859E','00859E','00929E','00929E'],SEA:['Seattle','Kraken','31A1BD','31A1BD','6ADADE','4CC4CC','E8203C'],
STL:['St. Louis','Blues','0078C8','0071BD','FFB618','0A5AE6','FFB000'],TBL:['Tampa Bay','Lightning','6EA0FF','0A48C8','FFFFFF','0A48E6','0A48E6'],
TOR:['Toronto','Maple Leafs','6EA0FF','0048A8','FFFFFF','0A48E6','0A48E6'],UTA:['Utah','Mammoth','7BB2E6','7BB2E6','7BB2E6','3C96DC','3C96DC'],
VAN:['Vancouver','Canucks','5CA4FF','0050A0','00994A','0A5AE6','00A050'],VGK:['Vegas','Golden Knights','C59952','C59952','C59952','C89632','C89632'],
WSH:['Washington','Capitals','E7122E','CD1029','D5112B','E0101E','0A48E6'],WPG:['Winnipeg','Jets','6EA0FF','0050A8','A4AEAC','0A48E6','E0101E']};
const NAMES = {"ANA":["C. Gauthier","Sennecke","Dostal"],"BOS":["M. Geekie","Pastrnak","Swayman"],"BUF":["T. Thompson","Quinn","Luukkonen"],"CGY":["M. Gridin","Farabee","Wolf"],"CAR":["A. Svechnikov","Stankoven","Kochetkov"],"CHI":["R. Kantserov","Nazar","Knight"],"COL":["A. Lehkonen","Makar","Blackwood"],"CBJ":["M. Knies","Werenski","Talbot"],"DAL":["W. Johnston","Robertson","Oettinger"],"DET":["V. Arvidsson","DeBrincat","Gibson"],"EDM":["L. Draisaitl","McDavid","Levi"],"FLA":["S. Reinhart","Tkachuk","Markstrom"],"LAK":["A. Kempe","Laferriere","Kuemper"],"MIN":["K. Kaprizov","Boldy","Wallstedt"],"MTL":["Z. Bolduc","Caufield","Fowler"],"NSH":["S. Stamkos","Josi","Saros"],"NJD":["N. Hischier","Hughes","Hellebuyck"],"NYI":["B. Horvat","Schaefer","Sorokin"],"NYR":["A. Lafreniere","Cuylle","Garand"],"OTT":["D. Batherson","Stutzle","Ullmark"],"PHI":["M. Michkov","Foerster","Woll"],"PIT":["R. Rakell","Karlsson","Silovs"],"SJS":["M. Celebrini","Smith","Askarov"],"SEA":["J. Eberle","McMann","Grubauer"],"STL":["J. Snuggerud","Holloway","Hofer"],"TBL":["N. Kucherov","Carlson","Vasilevskiy"],"TOR":["A. Matthews","Raddysh","Bobrovsky"],"UTA":["N. Schmaltz","Keller","Vejmelka"],"VAN":["E. Pettersson","Karlsson","Merilainen"],"VGK":["T. Hertl","Eichel","Hart"],"WSH":["R. Leonard","Tuch","Thompson"],"WPG":["K. Connor","Perfetti","Skinner"]};   // scorer, shooter, goalie; from the rosters of 2026-12-28, by drafts/site-names.py
// A first guess from the time zone: right for many, wrong for some. The eastern US has too many teams, so it keeps the usual page.
const NEAR = {Toronto:'TOR',Montreal:'MTL',Halifax:'MTL',Winnipeg:'WPG',Regina:'WPG',Edmonton:'EDM',Vancouver:'VAN',Detroit:'DET',Chicago:'CHI',Denver:'COL',Los_Angeles:'LAK'};
const USUAL = 'CAR';     // its pictures on the page are real recordings

const rgb = h => [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16));
const css = (c, a = 1) => `rgba(${c.map(Math.round)},${a})`;
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = k => 1 - (1 - clamp(k)) ** 3;
const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04 ? v / 12.9 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b };
const inkOn = c => light(c) > .3 ? '#14181d' : '#fff';
const apart = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0);
const WHITE = [255, 255, 255], DIM = '#a4a6a8';

function sides(id) {      // the opponent gives way if its color looks like yours
  const t = TEAMS[id], other = id === 'PIT' ? 'CAR' : 'PIT', me = rgb(t[2]);
  const them = [2, 4, 6].map(i => rgb(TEAMS[other][i])).find(c => apart(c, me) > 170) || [221, 228, 236];
  const [scorer, shooter] = NAMES[id];
  return {id, scorer, shooter, goalie: NAMES[other][2], me, fill: rgb(t[3]), icon: rgb(t[4]), a: rgb(t[5]), b: rgb(t[6]), other, them};
}

// ---- drawing, on a 480 x 480 picture with the screen in the middle
const TAU = Math.PI * 2;
function text(c, s, x, y, size, color = '#fff', align = 'center', side = false) {
  c.font = side ? `italic 700 ${size}px Side,"Arial Narrow",sans-serif` : `500 ${size}px Mont,Montserrat,"Segoe UI",sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(s, x, y);
}
function fit(c, s, x, y, size, wide, color) {   // long names get a little smaller
  c.font = `500 ${size}px Mont,Montserrat,"Segoe UI",sans-serif`; text(c, s, x, y, Math.min(size, size * wide / c.measureText(s).width), color);
}
function pill(c, x, y, w, h, color) { c.fillStyle = color; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fill() }
function back(c) { pill(c, 240, 420, 58, 27, '#282828'); c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(243, 414); c.lineTo(237, 420); c.lineTo(243, 426); c.stroke() }
function ring(c, r, from, to, color, w) { c.strokeStyle = color; c.lineWidth = w; c.beginPath(); c.arc(240, 240, r, from, to); c.stroke() }

function rink(c, T, puck, o) {
  text(c, o.top, 240, 80, 17, o.topColor || DIM);
  text(c, o.clock, 240, 117, 42, o.clockColor || '#fff');
  text(c, T.other, 113, 151, 35, css(T.them), 'center', true); text(c, T.id, 368, 151, 35, css(T.me), 'center', true);
  text(c, o.score[0], 164, 158, 40); text(c, o.score[1], 315, 158, 40);
  c.save(); c.beginPath(); c.roundRect(70, 184, 340, 143, 40); c.fillStyle = '#0f1e26'; c.fill(); c.clip();
  if (o.zone) { const g = c.createLinearGradient(70, 0, 192, 0); g.addColorStop(0, css(T.a, .62 * o.zone)); g.addColorStop(.6, css(T.a, .38 * o.zone)); g.addColorStop(1, css(T.a, 0)); c.fillStyle = g; c.fillRect(70, 184, 130, 143) }
  const line = (x, w, col) => { c.fillStyle = col; c.fillRect(x - w / 2, 184, w, 143) }, red = '#9c2434', blue = '#2560c0';
  line(89, 1.4, red); line(391, 1.4, red); line(197, 3, blue); line(283, 3, blue); line(240, 3, '#b32a3b');
  c.lineWidth = 1.5; c.strokeStyle = blue; c.beginPath(); c.arc(240, 256, 25, 0, TAU); c.stroke();
  for (const s of [-1, 1]) {
    c.strokeStyle = blue; c.beginPath(); c.arc(240 + s * 151, 256, 10, s < 0 ? -Math.PI / 2 : Math.PI / 2, s < 0 ? Math.PI / 2 : Math.PI * 1.5); c.stroke();
    c.strokeStyle = '#fff'; c.strokeRect(240 + s * 155 - 4, 249, 8, 14);
    for (const y of [218, 294]) { c.strokeStyle = red; c.beginPath(); c.arc(240 + s * 118, y, 23, 0, TAU); c.stroke(); c.fillStyle = red; for (const x of [118, 34]) { c.beginPath(); c.arc(240 + s * x, y, 2, 0, TAU); c.fill() } }
  }
  c.restore(); c.strokeStyle = '#8fa9b8'; c.lineWidth = 2.4; c.beginPath(); c.roundRect(70, 184, 340, 143, 40); c.stroke();
  const [x, y, col] = puck;
  c.fillStyle = css(col, .35); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); c.fillStyle = css(col); c.beginPath(); c.arc(x, y, 8, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 5.5, 0, TAU); c.fill();
  text(c, 'Shots  ' + o.shots, 240, 408, 20, DIM);
}
function along(t, path) {   // [seconds, x, y]
  let i = 0; while (i < path.length - 2 && t > path[i + 1][0]) i++;
  const [a, b] = [path[i], path[i + 1]], k = clamp((t - a[0]) / (b[0] - a[0])); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

function goalLight(c, T, t) {   // seconds since the goal
  for (let i = 0; i < 48; i++) {
    let behind = t / 1.15 * 2 - i / 48 * 2; const second = Math.floor(behind) & 1; behind -= Math.floor(behind);
    const v = behind < .75 ? (1 - behind / .75) ** 1.6 : 0, lamp = second ? T.b : T.a, a = i / 48 * TAU - Math.PI / 2;
    c.fillStyle = css(v > .6 ? mix(lamp, WHITE, (v - .6) / .4 * .85) : lamp.map(x => x * (.13 + .87 * v / .6)));
    c.beginPath(); c.arc(240 + 187 * Math.cos(a), 240 + 187 * Math.sin(a), 9.5, 0, TAU); c.fill();
  }
  if (t > 4 && t < 10) {
    c.save(); c.beginPath(); c.arc(240, 240, 176, 0, TAU); c.clip();
    text(c, T.id, 240 - 360 * (1 - ease((t - 4) / .6)), 186, 160, css(T.me), 'center', true); c.restore();
    text(c, `${T.other} 1   ${T.id} 2`, 240, 283, 42); fit(c, T.scorer, 240, 326, 30, 290); text(c, 'Power play goal', 240, 357, 21, css(T.me)); text(c, '2nd  9:02', 240, 384, 24);
    return;
  }
  const word = 'GOAL!', at = [-117, -38, 40, 103, 147];
  c.save(); c.beginPath(); c.arc(240, 240, 176, 0, TAU); c.clip(); c.lineJoin = 'round';
  for (let i = 0; i < 5; i++) {
    const from = .25 + i * .17; if (t < from) continue;
    const wave = t > 1.4 && (Math.floor(t / .11) + 5 - i) % 6 < 2, col = wave ? css(T.me) : '#fff', y = 243 - 223 * (1 - ease((t - from) / .3));
    text(c, word[i], 240 + at[i], y, 96, col); c.strokeStyle = col; c.lineWidth = 4.5; c.strokeText(word[i], 240 + at[i], y);
  }
  c.restore();
}

const ICONS = {   // around 0,0, about 34 wide
  Matchup(c) { c.lineWidth = 4; c.beginPath(); c.moveTo(-17, -14); c.lineTo(-17, 13); c.lineTo(17, 13); c.stroke(); for (const [x, h] of [[-9, 9], [-2, 16], [5, 12], [12, 19]]) c.fillRect(x - 2.5, 7 - h, 5, h) },
  Schedule(c) { c.beginPath(); c.roundRect(-16, -14, 32, 32, 4); c.fill(); c.fillRect(-10, -19, 5, 8); c.fillRect(5, -19, 5, 8); c.fillStyle = c.hole; c.fillRect(-16, -7, 32, 2.5); for (const y of [0, 9]) for (const x of [-10, -2.5, 5]) c.fillRect(x, y, 5, 5) },
  Standings(c) { c.beginPath(); c.moveTo(-10, -17); c.lineTo(10, -17); c.quadraticCurveTo(10, 3, 0, 5); c.quadraticCurveTo(-10, 3, -10, -17); c.fill(); c.lineWidth = 3.4; c.beginPath(); c.arc(-10, -9, 6, Math.PI * .5, Math.PI * 1.5); c.moveTo(10, -15); c.arc(10, -9, 6, -Math.PI / 2, Math.PI / 2); c.stroke(); c.fillRect(-2.5, 4, 5, 8); c.fillRect(-9, 11, 18, 5) },
  Roster(c) { for (const [x, y, r] of [[-12, -7, 4.5], [12, -7, 4.5], [0, -8, 6.5]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill() } for (const [x, w, y] of [[-13, 10, 0], [13, 10, 0]]) { c.beginPath(); c.roundRect(x - w / 2, y, w, 9, 4); c.fill() } c.beginPath(); c.roundRect(-10, 1, 20, 13, 6); c.fill() },
  Settings(c) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; for (const [d, r] of [[-.26, 12], [-.16, 17], [.16, 17], [.26, 12]]) c.lineTo(r * Math.cos(a + d), r * Math.sin(a + d)) } c.fill(); c.fillStyle = c.hole; c.beginPath(); c.arc(0, 0, 5.5, 0, TAU); c.fill() }
};
const PARTS = [['Matchup', ''], ['Schedule', 'The full season'], ['Standings', 'Your division'], ['Roster', 'With photos'], ['Settings', 'Brightness, Wi-Fi\nand more']];
function wheel(c, T, turn) {   // turn = which part is at the top; may be between two
  const near = ((Math.round(turn) % 5) + 5) % 5, step = TAU / 5;
  for (let i = 0; i < 5; i++) {
    const mid = (i - turn) * step - Math.PI / 2, on = i === near;
    const back = on ? css(T.fill) : '#171c1f'; c.fillStyle = back; c.beginPath(); c.arc(240, 240, 200, mid - step / 2, mid + step / 2); c.arc(240, 240, 90, mid + step / 2, mid - step / 2, true); c.fill();
    c.strokeStyle = '#000'; c.lineWidth = 7; c.beginPath(); c.moveTo(240 + 90 * Math.cos(mid + step / 2), 240 + 90 * Math.sin(mid + step / 2)); c.lineTo(240 + 202 * Math.cos(mid + step / 2), 240 + 202 * Math.sin(mid + step / 2)); c.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const mid = (i - turn) * step - Math.PI / 2, on = i === near, ink = on ? inkOn(T.fill) : css(T.icon), x = 240 + 149 * Math.cos(mid), y = 240 + 149 * Math.sin(mid);
    c.save(); c.translate(x, y - 11); c.fillStyle = c.strokeStyle = ink; c.hole = on ? css(T.fill) : '#171c1f'; ICONS[PARTS[i][0]](c); c.restore();
    text(c, PARTS[i][0], x, y + 21, 16, on ? inkOn(T.fill) : '#fff');
  }
  c.fillStyle = '#000'; c.beginPath(); c.arc(240, 240, 94, 0, TAU); c.fill(); ring(c, 92, 0, TAU, '#333', 5);
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(240, 127); c.lineTo(253, 147); c.lineTo(227, 147); c.fill();
  text(c, PARTS[near][0], 240, 228, 30); (PARTS[near][1] || `${T.other} at ${T.id}`).split('\n').forEach((l, i) => text(c, l, 240, 264 + i * 18, 16, DIM));
  c.strokeStyle = DIM; c.lineWidth = 2.4; c.beginPath(); c.moveTo(243, 305); c.lineTo(237, 311); c.lineTo(243, 317); c.stroke();
}
function dial(c, T, value, say) {
  const from = Math.PI * .75, all = Math.PI * 1.5, k = value / 60, a = from + all * k; c.lineCap = 'round';
  ring(c, 171, from, from + all, '#262626', 36); if (value) ring(c, 171, from, a, css(T.fill), 36); c.lineCap = 'butt';
  c.fillStyle = '#fff'; c.beginPath(); c.arc(240 + 171 * Math.cos(a), 240 + 171 * Math.sin(a), 21, 0, TAU); c.fill();
  c.strokeStyle = css(T.icon); c.lineWidth = 3.4; c.beginPath(); c.roundRect(223, 160, 34, 24, 3); c.moveTo(232, 190); c.lineTo(248, 190); c.stroke();
  text(c, value ? String(value) : 'Off', 240, 241, 42); text(c, say, 240, 296, 22, DIM); pill(c, 240, 345, 178, 40, css(T.fill)); text(c, 'Match my TV', 240, 346, 19, inkOn(T.fill)); back(c);
}
// Glass in both goal light colors, seen between two mirrors. [distance, size, corners, turns, sway, color]
const GLASS = [[190,74,5,1,2,0],[128,66,4,-1,1,1],[70,58,5,1,-2,0],[165,52,3,-2,3,1],[105,46,4,2,-1,0],[205,44,4,-1,-3,1],[42,40,3,2,2,1],[150,34,5,-2,-2,0],[84,30,3,3,3,1],[186,24,5,2,1,2],[122,20,4,-3,-2,2],[56,17,3,-2,-3,2],[20,15,4,1,1,0]];
function kaleidoscope(c, T, t) {
  const step = TAU / 12, turn = t / 48 * TAU, two = apart(T.a, T.b) > 60 ? T.b : mix(T.a, WHITE, .38), hue = [T.a, two, [232, 238, 250]];
  c.fillStyle = css(T.a.map(v => v * .16)); c.fillRect(0, 0, 480, 480); c.lineJoin = 'round';
  for (let m = 0; m < 12; m++) {
    c.save(); c.translate(240, 240); c.rotate((m % 2 ? m + 1 : m) * step + turn); if (m % 2) c.scale(1, -1);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(230, -1); c.lineTo(230 * Math.cos(step), 230 * Math.sin(step) + 1); c.clip();
    GLASS.forEach(([far, size, corners, spin, sway, color], i) => {
      const a = step / 2 + .42 * Math.sin(sway * turn * 2 + i * 1.7), r = far + 14 * Math.cos(sway * turn * 3 + i), x = r * Math.cos(a), y = r * Math.sin(a), at = spin * turn * 2 + i;
      c.beginPath(); for (let k = 0; k < corners; k++) c.lineTo(x + size * Math.cos(at + k * TAU / corners), y + size * Math.sin(at + k * TAU / corners)); c.closePath();
      const shine = c.createLinearGradient(x - size, y - size, x + size, y + size), base = hue[color]; shine.addColorStop(0, css(mix(base, WHITE, .28))); shine.addColorStop(.5, css(base)); shine.addColorStop(1, css(base.map(v => v * .5)));
      c.fillStyle = shine; c.fill(); c.strokeStyle = 'rgba(0,0,0,.75)'; c.lineWidth = 4; c.stroke();
    });
    c.restore();
  }
}
function finger(c, x, y, k) { if (k > 0) { c.fillStyle = `rgba(200,205,210,${.42 * k})`; c.beginPath(); c.arc(x, y, 31, 0, TAU); c.fill() } }

const SCENES = {   // length in seconds, the still picture, and what to draw
  goal: [15.4, 8.2, (c, T, t) => {
    if (t >= 2.9) return goalLight(c, T, t - 2.9);
    const [x, y] = along(t, [[0, 212, 232], [.7, 143, 266], [1.5, 146, 262], [1.85, 87, 256], [9, 87, 256]]), left = 64 - Math.floor(t), inNet = t > 1.85;
    ring(c, 197, -Math.PI / 2 - TAU * left / 120, -Math.PI / 2, css(T.a), 4);
    rink(c, T, [x, y, T.a], {top: inNet ? '2nd' : `POWER PLAY  1:0${left - 60}`, topColor: inNet ? DIM : css(T.me), clock: '9:0' + (inNet ? 2 : 4 - Math.floor(t)), clockColor: '#f0b43c', score: inNet ? [1, 2] : [1, 1], zone: clamp(t * 2), shots: inNet ? '10 - 15' : '10 - 14'});
    if (inNet) { text(c, 'GOAL!', 240, 351, 28, css(T.me)); fit(c, T.scorer.slice(3), 240, 380, 21, 220) }
  }],
  rink: [12.4, 7.5, (c, T, t) => {
    const [x, y] = along(t, [[0, 287, 319], [3, 287, 319], [4.2, 214, 283], [5.4, 128, 262], [5.7, 126, 258], [5.95, 97, 271], [11.6, 97, 271], [12.4, 120, 240]]), shot = t > 5.8, saved = t > 6.3 && t < 11.4, s = 35 - Math.floor(t);
    ring(c, 197, 0, TAU, css(T.a, .22), 3); const head = t * .95 - .6; for (let i = 0; i < 12; i++) ring(c, 197, head - .75 + i * .0625, head - .75 + (i + 1) * .0625 + .004, css(T.a, (i + 1) / 12), 4); ring(c, 197, head, head + .09, '#fff', 5);
    rink(c, T, [x, y, t < 3.4 ? T.them : T.a], {top: '3rd', clock: '16:' + s, score: [2, 3], zone: clamp((t - 4.6) * 2), shots: shot ? '13 - 19' : '13 - 18'});
    if (shot && !saved && t < 7) { text(c, 'Shot!', 240, 351, 28, css(T.me)); fit(c, T.shooter, 240, 380, 21, 220) } else if (saved) { fit(c, 'Save by ' + T.goalie, 240, 351, 28, 270); fit(c, 'Shot: ' + T.shooter, 240, 380, 21, 220) }
  }],
  wheel: [12, 3.2, (c, T, t) => {
    if (t < 2.4) {
      text(c, '2:00 PM', 240, 65, 17, DIM); text(c, 'NEXT GAME', 240, 96, 23, css(T.me)); text(c, T.other, 153, 184, 76, css(T.them), 'center', true); text(c, 'at', 240, 178, 25, DIM); text(c, T.id, 330, 184, 76, css(T.me), 'center', true);
      text(c, 'Saturday', 240, 270, 30); text(c, '7:00 PM', 240, 314, 41); text(c, 'in 3d 5h', 240, 361, 23, css(T.me)); pill(c, 240, 400, 108, 27, '#282828'); text(c, 'Matchup', 240, 401, 18); return finger(c, 240, 350, clamp((t - 1.9) * 4));
    }
    const q = t - 2.4, stops = [0, -1, -2, -3, -4, -5], i = Math.min(5, Math.floor(q / 1.7)), k = clamp((q - i * 1.7 - .8) / .9), s = k * k * (3 - 2 * k); wheel(c, T, i >= 5 ? 0 : stops[i] - s);
  }],
  match: [11, 3.6, (c, T, t) => {
    if (t < 2) { dial(c, T, 0, 'TV delay'); return finger(c, 300, 345, clamp((t - 1.5) * 5)) }
    if (t < 6.6) {
      const done = t > 4.9; text(c, '8:07 PM', 240, 65, 17, DIM); text(c, done ? 'MATCHED' : 'MATCH MY TV', 240, 96, 23, css(T.me)); text(c, done ? '24' : '17:30', 240, 193, 98);
      if (done) text(c, 'seconds of TV delay', 240, 277, 26); else { text(c, 'Tap when the clock', 240, 264, 25); text(c, 'on your TV shows this', 240, 291, 25) }
      back(c); return finger(c, 240, 320, done ? 1 - clamp((t - 5) * 4) : clamp((t - 4.5) * 5));
    }
    dial(c, T, 24, 'seconds');
  }],
  kaleidoscope: [48, 5, kaleidoscope]
};

function draw(box, T, t) {
  const c = box.getContext('2d'), [long, , paint] = SCENES[box.dataset.scene], k = box.width / 480;
  c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, 480, 480);
  c.fillStyle = '#1e2026'; c.beginPath(); c.arc(240, 240, 218, 0, TAU); c.fill(); ring(c, 218, 0, TAU, '#3a3d44', 1.5);
  c.save(); c.beginPath(); c.arc(240, 240, 205, 0, TAU); c.fillStyle = '#000'; c.fill(); c.clip(); paint(c, T, t % long); c.restore();
}

// ---- the page
const root = document.documentElement, pics = [...document.querySelectorAll('[data-scene]')], pick = document.getElementById('team'), still = matchMedia('(prefers-reduced-motion:reduce)');
let T = null, frame = 0, began = 0; const seen = new Set();
const watch = 'IntersectionObserver' in window ? new IntersectionObserver(l => { l.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); run() }) : null;
function run() { if (!frame && T && T.id !== USUAL && seen.size && !still.matches) frame = requestAnimationFrame(tick) }
function tick(now) { frame = 0; for (const box of seen) draw(box, T, (now - began) / 1000); run() }
function stills() { for (const p of pics) { const b = p.querySelector('canvas'); if (b) draw(b, T, SCENES[p.dataset.scene][1]) } }
function show(id) {
  const t = TEAMS[id]; T = sides(id);
  const own = id !== USUAL, look = {'--red': css(T.a), '--ink': light(T.a) > .22 ? '#14181d' : '#fff', '--glow': css(mix(T.me, WHITE, .25)), '--lamp': css(T.me)};
  for (const k in look) own ? root.style.setProperty(k, look[k]) : root.style.removeProperty(k);
  document.querySelectorAll('[data-team]').forEach(e => { e.dataset.first ??= e.textContent; e.textContent = own ? e.dataset.team.replace('#', t[1]) : e.dataset.first });
  if (pick) pick.value = id;
  document.querySelectorAll('[data-usual]').forEach(e => { e.hidden = own }); document.querySelectorAll('[data-sample]').forEach(e => { e.hidden = !own });
  for (const p of pics) {
    let b = p.querySelector('canvas');
    if (own && !b) { b = document.createElement('canvas'); b.width = b.height = p.dataset.scene === 'kaleidoscope' ? 320 : 960; b.dataset.scene = p.dataset.scene; b.setAttribute('role', 'img'); b.setAttribute('aria-label', p.querySelector('img').alt); p.append(b); watch ? watch.observe(b) : seen.add(b) }
    p.querySelector('img').hidden = own; if (b) b.hidden = !own;
  }
  began = performance.now(); if (own) stills(); run();
}
const saved = () => { try { return localStorage.getItem('team') } catch { return null } };
if (pick) {
  document.getElementById('choose').hidden = false;
  Object.entries(TEAMS).sort((a, b) => a[1][0].localeCompare(b[1][0]) || a[1][1].localeCompare(b[1][1])).forEach(([id, t]) => pick.add(new Option(`${t[0]} ${t[1]}`, id)));
  pick.onchange = () => { try { localStorage.setItem('team', pick.value) } catch {} show(pick.value) };
}
let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop() } catch {}
const asked = (new URLSearchParams(location.search).get('team') || '').toUpperCase();
show([asked, saved(), NEAR[zone], USUAL].find(id => Object.hasOwn(TEAMS, id || '')));
document.fonts?.load('500 20px Mont').then(() => document.fonts.ready).then(() => { if (T.id !== USUAL) stills() });
still.addEventListener?.('change', () => { stills(); run() });
})();
