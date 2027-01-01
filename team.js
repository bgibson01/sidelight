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
const PARTS = [['Matchup', '', '#ff8a3c'], ['Schedule', 'The full season', '#4da3ff'], ['Standings', 'Your division', '#ffc23c'], ['Roster', 'With photos', '#b78cff'], ['Settings', 'Brightness, Wi-Fi\nand more', '#b9bec4']];   // the icons have the same colors for every team
function wheel(c, T, turn) {   // turn = which part is at the top; may be between two
  const near = ((Math.round(turn) % 5) + 5) % 5, step = TAU / 5;
  for (let i = 0; i < 5; i++) {
    const mid = (i - turn) * step - Math.PI / 2, on = i === near;
    const back = on ? css(T.fill) : '#171c1f'; c.fillStyle = back; c.beginPath(); c.arc(240, 240, 200, mid - step / 2, mid + step / 2); c.arc(240, 240, 90, mid + step / 2, mid - step / 2, true); c.fill();
    c.strokeStyle = '#000'; c.lineWidth = 7; c.beginPath(); c.moveTo(240 + 90 * Math.cos(mid + step / 2), 240 + 90 * Math.sin(mid + step / 2)); c.lineTo(240 + 202 * Math.cos(mid + step / 2), 240 + 202 * Math.sin(mid + step / 2)); c.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const mid = (i - turn) * step - Math.PI / 2, on = i === near, ink = on ? inkOn(T.fill) : PARTS[i][2], x = 240 + 149 * Math.cos(mid), y = 240 + 149 * Math.sin(mid);
    c.save(); c.translate(x, y - 11); c.fillStyle = c.strokeStyle = ink; c.hole = on ? css(T.fill) : '#171c1f'; ICONS[PARTS[i][0]](c); c.restore();
    text(c, PARTS[i][0], x, y + 21, 16, on ? inkOn(T.fill) : '#fff');
  }
  c.fillStyle = '#000'; c.beginPath(); c.arc(240, 240, 94, 0, TAU); c.fill(); ring(c, 92, 0, TAU, '#333', 5);
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(240, 127); c.lineTo(253, 147); c.lineTo(227, 147); c.fill();
  text(c, PARTS[near][0], 240, 211, 30); (PARTS[near][1] || `${T.other} at ${T.id}`).split('\n').forEach((l, i, all) => text(c, l, 240, 250 - (all.length - 1) * 8 + i * 17, 15.5, DIM));
  pill(c, 240, 297, 72, 33, '#2a2a2e'); c.strokeStyle = '#fff'; c.lineWidth = 2.8; c.beginPath(); c.moveTo(242, 290); c.lineTo(235, 297); c.lineTo(242, 304); c.stroke();
}
function delay(c, T, value, say, lit) {   // lit: + is being tapped
  c.strokeStyle = css(T.icon); c.lineWidth = 3.4; c.beginPath(); c.roundRect(223, 106, 34, 24, 3); c.moveTo(232, 136); c.lineTo(248, 136); c.stroke();
  text(c, value ? String(value) : 'Off', 240, 203, value ? 84 : 62); text(c, say, 240, 262, 24, DIM);
  for (const s of [-1, 1]) { pill(c, 240 + s * 136, 200, 72, 72, s > 0 && lit ? '#7f7f82' : '#2a2a2e'); c.fillStyle = value || s > 0 ? '#fff' : '#77777a'; c.fillRect(240 + s * 136 - 10, 198.5, 20, 3); if (s > 0) c.fillRect(240 + s * 136 - 1.5, 190, 3, 20) }
  pill(c, 240, 330, 181, 47, css(T.fill)); text(c, 'Match my TV', 240, 331, 18, inkOn(T.fill)); back(c);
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
    if (t < 2) { delay(c, T, 0, 'TV delay'); return finger(c, 300, 332, clamp((t - 1.5) * 5)) }
    if (t < 6.6) {
      const done = t > 4.9; text(c, '8:07 PM', 240, 65, 17, DIM); text(c, done ? 'MATCHED' : 'MATCH MY TV', 240, 96, 23, css(T.me)); text(c, done ? '24' : '17:30', 240, 193, 98);
      if (done) text(c, 'seconds of TV delay', 240, 277, 26); else { text(c, 'Tap when the clock', 240, 264, 25); text(c, 'on your TV shows this', 240, 291, 25) }
      back(c); return finger(c, 240, 320, done ? 1 - clamp((t - 5) * 4) : clamp((t - 4.5) * 5));
    }
    const more = t > 8.6; delay(c, T, more ? 25 : 24, 'seconds', more && t < 8.8); finger(c, 376, 206, Math.min(clamp((t - 8.1) * 5), 1 - clamp((t - 8.8) * 4)));   // + adds one second
  }],
  kaleidoscope: [48, 5, kaleidoscope]
};

function draw(box, T, t) {
  const c = box.getContext('2d'), [long, , paint] = SCENES[box.dataset.scene], k = box.width / 480;
  c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, 480, 480);
  c.fillStyle = '#1e2026'; c.beginPath(); c.arc(240, 240, 218, 0, TAU); c.fill(); ring(c, 218, 0, TAU, '#3a3d44', 1.5);
  c.save(); c.beginPath(); c.arc(240, 240, 205, 0, TAU); c.fillStyle = '#000'; c.fill(); c.clip(); paint(c, T, t % long); c.restore();
}

// ---- the film at the top of the page, about 42 seconds. drafts/posts/promo.html makes the promo videos from the same code.
const haze = (c, v) => v * c.canvas.width / 1080;   // a blur does not grow with the picture by itself
const GREY = '#a8a8a8', glow = (v, col) => css(v > .6 ? mix(col, WHITE, (v - .6) / .4 * .85) : col.map(x => x * v / .6));
const own = paint => (c, t) => { c.save(); c.translate(240, 240); c.scale(205 / 233, 205 / 233); paint(c, t); c.restore() };   // in the tracker's pixels, from the middle
const lamp = (c, a, r, size, v, col) => { if (v > .02) { c.fillStyle = glow(clamp(v), col); c.beginPath(); c.arc(r * Math.cos(a), r * Math.sin(a), size, 0, TAU); c.fill() } };
const bold = (c, s, x, y, size, col, k = 1, tilt = 0) => { c.save(); c.translate(x, y); c.rotate(tilt); c.scale(k, k); c.strokeStyle = col; c.lineWidth = size * .05; c.lineJoin = 'round'; for (const glows of c.shadowBlur ? [1, 0] : [0]) { if (!glows) c.shadowBlur = 0; text(c, s, 0, 0, size, col); c.strokeText(s, 0, 0) } c.restore() };
const widest = (c, s, size, room) => { c.font = `500 ${size}px Mont`; return Math.min(size, size * room / (c.measureText(s).width * 1.03)) };

const IDS = Object.keys(TEAMS);
const mark = (c, deg, now, col) => { const a = (deg - 90) / 360 * TAU; c.strokeStyle = now ? '#fff' : col; c.lineWidth = now ? 9 : 7; const [i, o] = now ? [202, 229] : [211, 226]; c.beginPath(); c.moveTo(i * Math.cos(a), i * Math.sin(a)); c.lineTo(o * Math.cos(a), o * Math.sin(a)); c.stroke() };
const choose = D => { const goal = IDS.indexOf(D.id), start = goal < 16 ? Math.min(31, goal + 23) : Math.max(0, goal - 23); return own((c, t) => {
  const done = t > 3, k = clamp((t - .35) / 2.1), at = Math.round(start + (goal - start) * (1 - (1 - k) ** 2.4)), id = IDS[at], m = TEAMS[id], f = done ? D.fill : null;
  IDS.forEach((n, i) => { if (i !== at) mark(c, -150 + i * 300 / 31, 0, css(f || rgb(TEAMS[n][3]))) }); mark(c, -150 + at * 300 / 31, 1);
  const s = (t - 3) / .55, over = done ? (s >= 1 ? 1 : 1 + 2.7 * (s - 1) ** 3 + 1.7 * (s - 1) ** 2) : 1;
  if (!done) text(c, 'PICK YOUR TEAM', 0, -158, 24, css(D.me));
  c.save(); c.translate(0, -42); c.scale(.35 + .65 * over, .35 + .65 * over); text(c, id, 0, 6, 150, css(rgb(m[2])), 'center', true); c.restore();
  text(c, done ? "Let's go," : m[0], 0, 56, 24, GREY); text(c, done ? m[1] + '!' : m[1], 0, 92, 36, done ? css(D.me) : '#fff');
  if (!done) { text(c, 'Slide round the edge', 0, 136, 18, GREY); text(c, 'Tap to choose', 0, 157, 18, GREY) }
  if (t > 2.75 && t < 3.1) finger(c, 0, -42, clamp((t - 2.75) * 6) * clamp((3.1 - t) * 12));
}); };
// Records and places before the games of December 26, 2026: team, won, lost, lost in overtime, points, place in the conference
const DIVISIONS = {"Atlantic":[["OTT",23,10,5,51,3],["FLA",21,11,5,47,4],["TBL",20,12,5,45,5],["MTL",18,12,8,44,6],["BUF",19,13,5,43,7],["BOS",19,17,1,39,10],["DET",14,18,5,33,14],["TOR",12,21,6,30,16]],"Central":[["MIN",24,8,7,55,2],["COL",22,9,5,49,3],["DAL",22,12,2,46,5],["NSH",19,10,8,46,6],["STL",21,14,4,46,7],["UTA",20,14,5,45,8],["WPG",19,15,5,43,9],["CHI",13,21,2,28,15]],"Metropolitan":[["CAR",27,6,3,57,1],["NJD",27,11,0,54,2],["NYI",18,12,7,43,8],["NYR",19,16,3,41,9],["WSH",19,15,0,38,11],["CBJ",18,17,1,37,12],["PHI",15,17,7,37,13],["PIT",15,19,3,33,15]],"Pacific":[["EDM",27,8,4,58,1],["VGK",20,9,9,49,4],["SJS",19,18,3,41,10],["ANA",18,18,3,39,11],["SEA",15,14,7,37,12],["LAK",15,17,3,33,13],["CGY",14,20,4,32,14],["VAN",8,29,2,18,16]]};
const REAL = {shooter: 'Jarvis', goalie: 'Silovs', scorer: 'A. Svechnikov'};   // the usual team shows its real game of that evening; the others an example
const homeOf = id => Object.keys(DIVISIONS).find(k => DIVISIONS[k].some(t => t[0] === id));
const schedule = D => {
  const [, won, lost, late] = DIVISIONS[homeOf(D.id)].find(t => t[0] === D.id), played = won + lost + late, nick = id => TEAMS[id][1], next = DIVISIONS[homeOf(D.id)].map(t => t[0]).filter(id => id !== D.id && id !== D.other), other = D.other;
  let done = 'LLWWWWWWWLWLWWWWLWWWWLWWWWWLWWWWWLWL', G = [[other, 'vs ' + nick(other), 'Sat, Dec 26', '7:00 PM', 'Mon, Dec 21  at VGK   Lost 1-4', 'Mon, Dec 28  vs TBL'], ['TBL', 'vs Lightning', 'Mon, Dec 28', '7:00 PM', 'Sat, Dec 26  vs PIT', 'Tue, Dec 29  at PIT'], ['PIT', 'at Penguins', 'Tue, Dec 29', '7:00 PM', 'Mon, Dec 28  vs TBL', 'Thu, Dec 31  at DET']];
  if (D.id !== USUAL) {   // the right number of wins, in a made-up order, and rivals from the division
    const order = [...Array(played - 1).keys()].sort((a, b) => noise(a + 300) - noise(b + 300)), wins = new Set(order.slice(0, won)); done = [...Array(played).keys()].map(i => wins.has(i) ? 'W' : 'L').join('');
    G = [[other, 'vs ' + nick(other), 'Sat, Dec 26', '7:00 PM', `Wed, Dec 23  vs ${next[2]}   Lost 2-3`, 'Mon, Dec 28  vs ' + next[0]], [next[0], 'vs ' + nick(next[0]), 'Mon, Dec 28', '7:00 PM', 'Sat, Dec 26  vs ' + other, 'Wed, Dec 30  at ' + next[1]], [next[1], 'at ' + nick(next[1]), 'Wed, Dec 30', '7:00 PM', 'Mon, Dec 28  vs ' + next[0], 'Sat, Jan 2  at ' + next[3]]];
  }
  return own((c, t) => {
    const k = Math.min(2, Math.floor(t / .6)), n = played + k, [id, who, when, res, before, after] = G[k];
    for (let i = 0; i < 84; i++) if (i !== n) mark(c, -150 + i * 300 / 83, 0, done[i] === 'W' ? css(D.fill) : done[i] === 'L' ? '#74747a' : '#34343a'); mark(c, -150 + n * 300 / 83, 1);
    text(c, `GAME ${n + 1} OF 84`, 0, -158, 24, css(D.me)); text(c, before, 0, -128, 18, GREY); text(c, id, 0, -36, 130, css(rgb(TEAMS[id][2])), 'center', true);
    fit(c, who, 0, 48, 36, 380); text(c, when, 0, 82, 24, GREY); text(c, res, 0, 118, 36); text(c, after, 0, 160, 18, GREY);
  });
};
const standings = D => own((c, t) => {
  const home = homeOf(D.id), place = DIVISIONS[home].find(t => t[0] === D.id)[5], th = place > 3 && place < 21 ? 'th' : ['th', 'st', 'nd', 'rd'][place % 10] || 'th';
  text(c, home.toUpperCase(), 0, -168, 28, css(D.me)); text(c, 'W - L - OT', 24, -134, 18, GREY); text(c, 'PTS', 132, -134, 18, GREY);
  DIVISIONS[home].forEach(([id, w, l, o, p], i) => { const y = -104 + i * 34, col = id === D.id ? css(D.me) : '#fff'; text(c, `${i + 1}  ${id}`, -112, y, 28, col); text(c, `${w}-${l}-${o}`, 24, y, 28, col); text(c, String(p), 132, y, 28, col) });
  text(c, `${place}${th} in the ${home[0] === 'M' || home[0] === 'A' ? 'East' : 'West'}`, 0, 172, 20, GREY);
});
const countdown = D => own((c, t) => {   // the hour before the game, sped up
  const left = Math.max(1, Math.round(60 - 59 * clamp((t - .5) / 2.6) ** .85)), breathe = .5 + .5 * Math.sin(t / 4 * TAU);
  for (let i = 0; i < 60; i++) lamp(c, i / 60 * TAU - Math.PI / 2, 223, 6, i >= left ? 0 : i === left - 1 ? (t * 2 % 1 < .5 ? 1 : .35) : .42 + .33 * breathe, i % 2 ? D.b : D.a);
  text(c, left === 60 ? '6:00 PM' : `6:${String(60 - left).padStart(2, '0')} PM`, 0, -183, 20, GREY); text(c, 'NEXT GAME', 0, -147, 27, css(D.me));
  text(c, D.other, -99, -48, 88, css(D.them), 'center', true); text(c, 'at', 0, -54, 28, GREY); text(c, D.id, 102, -48, 88, css(D.me), 'center', true);
  text(c, 'Sat, Dec 26', 0, 50, 34); text(c, '7:00 PM', 0, 100, 47); text(c, left === 60 ? 'in 1h 0m' : `in ${left} min`, 0, 150, 28, css(D.me));
});


const CHANT = {ANA: "LET'S GO|DUCKS!", BOS: "LET'S GO|BRUINS!", BUF: "LET'S GO|BUFFALO!", CGY: 'GO FLAMES|GO!', CAR: "LET'S GO|CANES!", CHI: "LET'S GO|HAWKS!", COL: 'GO AVS|GO!', CBJ: "LET'S GO|JACKETS!", DAL: 'GO STARS|GO!', DET: "LET'S GO|RED WINGS!", EDM: "LET'S GO|OILERS!", FLA: "LET'S GO|PANTHERS!", LAK: 'GO KINGS|GO!', MIN: "LET'S GO|WILD!", MTL: 'GO HABS|GO!', NSH: "LET'S GO|PREDS!", NJD: "LET'S GO|DEVILS!", NYI: "LET'S GO|ISLANDERS!", NYR: "LET'S GO|RANGERS!", OTT: 'GO SENS|GO!', PHI: "LET'S GO|FLYERS!", PIT: "LET'S GO|PENS!", SJS: "LET'S GO|SHARKS!", SEA: "LET'S GO|KRAKEN!", STL: "LET'S GO|BLUES!", TBL: "LET'S GO|BOLTS!", TOR: 'GO LEAFS|GO!', UTA: "LET'S GO|MAMMOTH!", VAN: 'GO CANUCKS|GO!', VGK: 'GO KNIGHTS|GO!', WSH: "LET'S GO|CAPS!", WPG: 'GO JETS|GO!'};
const noise = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) };
function puck(c, x, y, R, tilt, roll, D) {   // tilt: 0 = looking on its face, 90 degrees = on its edge
  const h = R * .32, ry = Math.max(R * Math.abs(Math.cos(tilt)), 1), d = h * Math.abs(Math.sin(tilt)); c.save(); c.translate(x, y); c.rotate(roll);
  const body = c.createLinearGradient(-R, 0, R, 0); for (const [k, col] of [[0, '#08090b'], [.2, '#2b2f36'], [.38, '#596069'], [.55, '#24272d'], [.85, '#101216'], [.95, css(mix(D.a, [20, 20, 24], .35))], [1, css(D.a)]]) body.addColorStop(k, col);
  c.beginPath(); c.ellipse(0, d, R, ry, 0, 0, Math.PI); c.lineTo(-R, -d); c.ellipse(0, -d, R, ry, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = body; c.fill();
  c.save(); c.clip(); c.lineWidth = 1.6; c.strokeStyle = 'rgba(190,200,212,.26)';   // the grip round the edge
  for (let i = 0; i < 40; i++) for (const s of [-1, 1]) { const a = i / 40 * Math.PI, b = a + s * .13; c.beginPath(); c.moveTo(R * Math.cos(a), -d * .75 + ry * Math.sin(a)); c.lineTo(R * Math.cos(b), d * .75 + ry * Math.sin(b)); c.stroke() } c.restore();
  const top = c.createLinearGradient(-R, -ry, R * .8, ry); top.addColorStop(0, '#6b737d'); top.addColorStop(.45, '#343941'); top.addColorStop(1, '#17191d');
  c.beginPath(); c.ellipse(0, -d, R, ry, 0, 0, TAU); c.fillStyle = top; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(225,232,240,.55)'; c.stroke();
  c.beginPath(); c.ellipse(0, -d, R * .8, ry * .8, 0, 0, TAU); c.lineWidth = 3.5; c.strokeStyle = css(D.a, .95); c.stroke(); c.restore();
}
const puckDrop = D => own((c, t) => {
  const HIT = .7, s = t - HIT, REST = 1.22, ICE = 124, R = 84, [one, two] = CHANT[D.id].split('|'), beat = .5, CH = 2.4;
  const pulse = t > CH + .5 ? Math.exp(-5.5 * ((t - CH - .5) % beat) / beat) : 0;
  const shake = s > 0 && s < .35 ? 9 * (1 - s / .35) : 0;
  for (let i = 0; i < 48; i++) {   // the ring: holds its breath, then a wave, then it claps along
    let v = s < 0 ? .15 * (1 - .6 * t / HIT) : .15; const up = Math.abs(i / 48 - .5) * 2, w = s * 1.3 - up;
    if (s >= 0 && w >= 0) v = Math.max(1 - w * 1.1, .42 + .12 * Math.sin(s * 5));
    if (t > CH + .5) v = .32 + .62 * pulse;
    lamp(c, i / 48 * TAU - Math.PI / 2, 218, 10, v, i % 2 ? D.b : D.a);
  }
  c.save(); c.beginPath(); c.arc(0, 0, 204, 0, TAU); c.clip(); c.translate(shake * Math.sin(t * 95), shake * Math.cos(t * 71));
  const lit = s < 0 ? .25 * t / HIT : .5 + .5 * Math.exp(-s * 2.5) + .12 * pulse;   // the ice
  c.save(); c.translate(0, ICE + 26); c.scale(1, .34); const g = c.createRadialGradient(0, 0, 10, 0, 0, 215); g.addColorStop(0, `rgba(206,232,246,${.85 * lit})`); g.addColorStop(.45, `rgba(110,160,190,${.42 * lit})`); g.addColorStop(1, 'rgba(40,70,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 215, 0, TAU); c.fill();
  if (s > 0) {
    c.lineCap = 'round'; for (let i = 0; i < 13; i++) {   // cracks
      let a = i / 13 * TAU + noise(i) * .3, x = 70 * Math.cos(a), y = 70 * Math.sin(a), far = (55 + 85 * noise(i + 40)) * ease(s / .18); c.strokeStyle = `rgba(240,250,255,${.75 * clamp(1.5 - s * .28)})`; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x, y);
      for (let k = 1; k <= 4; k++) { a += (noise(i * 7 + k) - .5) * .5; x += far / 4 * Math.cos(a); y += far / 4 * Math.sin(a); c.lineTo(x, y); if (k === 2) { c.lineTo(x + far * .22 * Math.cos(a + .8), y + far * .22 * Math.sin(a + .8)); c.moveTo(x, y) } } c.stroke();
    }
    for (const late of [0, .12]) { const q = (s - late) / .6; if (q > 0 && q < 1) { c.strokeStyle = css(mix(D.a, WHITE, .35), 1 - q); c.lineWidth = 16 * (1 - q) + 2; c.beginPath(); c.arc(0, 0, 70 + 170 * ease(q), 0, TAU); c.stroke() } }
  } c.restore();
  if (s < 0) {
    const k = t / HIT, y = -262 + (ICE + 262) * k * k, z = 1.75 - .75 * k; for (let i = 7; i > 0; i--) { const q = clamp(k - i * .028); c.fillStyle = css(D.a, .07 * (8 - i) * k); c.beginPath(); c.ellipse(0, -262 + (ICE + 262) * q * q, R * z * (.9 - i * .07), R * z * .5, 0, 0, TAU); c.fill() }
    puck(c, 0, y, R * z, REST + (1 - k) * 7.2, (1 - k) * .55, D);
  } else {
    let up = 0; for (const [from, len, high] of [[0, .36, 34], [.36, .2, 9]]) if (s >= from && s < from + len) { const q = (s - from) / len; up = high * 4 * q * (1 - q) } up += 13 * pulse;
    c.fillStyle = `rgba(0,0,0,${.55 - up * .008})`; c.beginPath(); c.ellipse(0, ICE + 34, R * (1 - up * .003), 26, 0, 0, TAU); c.fill();
    puck(c, 0, ICE - up, R, REST, s < .36 ? .1 * Math.sin(s / .36 * Math.PI) : 0, D);
    for (let i = 0; i < 46; i++) {   // ice chips
      const life = .55 + .6 * noise(i + 9), q = s / life; if (q >= 1) continue; const a = -Math.PI * (.06 + .88 * noise(i)), v = 260 + 330 * noise(i + 80), x = 60 * Math.cos(a) + v * Math.cos(a) * s, y = ICE + 20 + v * Math.sin(a) * s + 620 * s * s, z = 3 + 7 * noise(i + 30);
      c.save(); c.translate(x, y); c.rotate(i + s * (6 + 10 * noise(i + 3))); c.fillStyle = i % 5 ? `rgba(226,243,252,${1 - q})` : css(D.a, 1 - q); c.beginPath(); c.moveTo(-z, z * .5); c.lineTo(0, -z); c.lineTo(z, z * .4); c.fill(); c.restore();
    }
    if (s < .16) { c.fillStyle = `rgba(255,255,255,${.75 * (1 - s / .16)})`; c.fillRect(-240, -240, 480, 480) }
  }
  const slam = from => { const q = clamp((t - from) / .16); return [1 + .9 * (1 - q) ** 2, q] }, word = (s, y, size, col, from, k = 1, x = 0) => { const [z, q] = slam(from); if (t >= from) bold(c, s, x, y, size, col, z * k) };
  if (t < CH) { const gone = clamp((t - CH + .14) / .14); c.save(); c.globalAlpha = 1; if (gone) c.scale(1 + gone * .25, 1 + gone * .25); if (gone < 1) { word('PUCK', -98, 96, '#fff', 1); word('DROP!', -6, 96, css(D.me), 1.25) } c.restore() }
  else { const words = one.split(' '), big = 1 + .075 * pulse, s1 = widest(c, one, 70, 300), s2 = widest(c, two, two.length < 5 ? 128 : 112, 352); c.font = `500 ${s1}px Mont`; const all = c.measureText(one).width, first = c.measureText(words[0]).width, second = c.measureText(words[1]).width, soft = 1 + .035 * pulse;
    word(words[0], -98, s1, '#fff', CH, soft, -all / 2 + first / 2); word(words[1], -98, s1, '#fff', CH + .25, soft, all / 2 - second / 2);
    if (t >= CH + .5) { c.save(); c.shadowColor = css(D.a, .85); c.shadowBlur = haze(c, 10 + 50 * pulse); word(two, -8, s2, css(mix(D.me, WHITE, .3 * pulse)), CH + .5, big); c.restore() } }
  c.restore();
});

const chips = (c, s, x0, y0, D, n, fast, from, wide, seed = 0, fall = 620, spread = 0) => { if (s < 0) return; for (let i = seed; i < seed + n; i++) {
  const q = s / (.5 + .6 * noise(i + 9)); if (q >= 1) continue; const a = from + wide * noise(i), v = fast * (.45 + .55 * noise(i + 80)), z = 3 + 7 * noise(i + 30);
  c.save(); c.translate(x0 + spread * (noise(i + 60) * 2 - 1) + v * Math.cos(a) * s, y0 + v * Math.sin(a) * s + fall * s * s); c.rotate(i + s * (6 + 10 * noise(i + 3))); c.fillStyle = i % 3 ? `rgba(226,243,252,${1 - q})` : css(D.a, 1 - q); c.beginPath(); c.moveTo(-z, z * .5); c.lineTo(0, -z); c.lineTo(z, z * .4); c.fill(); c.restore() } };
const shock = (c, s, x, y, far, col, long = .55) => { const q = s / long; if (q > 0 && q < 1) { c.strokeStyle = css(mix(col, WHITE, .3), 1 - q); c.lineWidth = 18 * (1 - q) + 2; c.beginPath(); c.arc(x, y, 20 + far * ease(q), 0, TAU); c.stroke() } };
const GOAL_LONG = 7.6;
const bigGoal = D => own((c, t) => {
  const HIT = .5, s = t - HIT, hx = 42, hy = -30, WORD = 1.05, GAP = .13, DOWN = WORD + 4 * GAP + .16, CARD = 3.7, beat = .5;
  const pulse = t > CARD ? Math.exp(-5.5 * ((t - CARD) % beat) / beat) : t > DOWN ? Math.exp(-5.5 * ((t - DOWN) % beat) / beat) : 0;
  for (let i = 0; i < 48; i++) {   // the ring holds its breath, then two beams chase each other
    let v = .15 * (1 - .6 * t / HIT), second = 0;
    if (s >= 0) { let b = s / 1.15 * 2 - i / 48 * 2; second = Math.floor(b) & 1; b -= Math.floor(b); v = Math.max(b < .75 ? (1 - b / .75) ** 1.6 : 0, .13, 1 - s * 3.2) }
    lamp(c, i / 48 * TAU - Math.PI / 2, 218, 10, v, second ? D.b : D.a);
  }
  let shake = s > 0 && s < .35 ? 9 * (1 - s / .35) : 0; if (t > CARD && t < CARD + .25) shake = 5 * (1 - (t - CARD) / .25);
  c.save(); c.beginPath(); c.arc(0, 0, 204, 0, TAU); c.clip(); c.translate(shake * Math.sin(t * 95), shake * Math.cos(t * 71));
  const behind = s < 0 ? 0 : Math.exp(-s * 1.6) * .5 + .16 + .16 * pulse, g = c.createRadialGradient(0, 0, 10, 0, 0, 210); g.addColorStop(0, css(D.a, behind)); g.addColorStop(1, css(D.a, 0)); c.fillStyle = g; c.fillRect(-240, -240, 480, 480);
  const net = (t < WORD - .1 ? 1 : clamp(1 - (t - WORD + .1) / .3)) * clamp(t / .1 + .35);
  if (net > 0) {   // the net, seen by the shooter
    c.save(); c.globalAlpha = net; const give = s < 0 ? 0 : .8 * Math.exp(-s * 3.2) * Math.cos(s * 11), L = -150, R = 150, T0 = -112, B = 122, l = -112, r = 112, u = -78, d = 92;
    const at = (x, y) => { const f = give * Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / 8000); return [x + (hx - x) * f, y + (hy - y) * f + 14 * f] };
    c.lineWidth = 1.7; c.strokeStyle = 'rgba(214,226,236,.62)'; const thread = (x1, y1, x2, y2) => { c.beginPath(); for (let k = 0; k <= 16; k++) c.lineTo(...at(x1 + (x2 - x1) * k / 16, y1 + (y2 - y1) * k / 16)); c.stroke() };
    for (let i = 0; i <= 14; i++) thread(l + (r - l) * i / 14, u, l + (r - l) * i / 14, d); for (let i = 0; i <= 11; i++) thread(l, u + (d - u) * i / 11, r, u + (d - u) * i / 11);
    c.strokeStyle = 'rgba(214,226,236,.36)'; for (let i = 0; i <= 14; i++) thread(L + (R - L) * i / 14, T0, l + (r - l) * i / 14, u); for (let i = 1; i <= 11; i++) for (const [a, b] of [[L, l], [R, r]]) thread(a, T0 + (B - T0) * i / 11, b, u + (d - u) * i / 11);
    c.lineCap = c.lineJoin = 'round'; for (const [w, col] of [[15, '#8d1420'], [9, '#e8273a'], [2.5, 'rgba(255,205,205,.75)']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(L, B); c.lineTo(L, T0); c.lineTo(R, T0); c.lineTo(R, B); c.stroke() }
    c.fillStyle = 'rgba(190,225,242,.13)'; c.fillRect(-240, B, 480, 130); c.fillStyle = '#e8273a'; c.fillRect(L, B, R - L, 4); c.restore();
  }
  if (s < 0) {   // the shot: from in front of you into the net
    const k = clamp(t / HIT), at = q => [-150 + (hx + 150) * q, 250 + (hy - 250) * (1.35 * q - .35 * q * q), 150 - 112 * ease(q) ** .8];
    for (let i = 9; i > 0; i--) { const [x, y, R] = at(clamp(k - i * .03)); c.fillStyle = css(D.a, .05 * (10 - i)); c.beginPath(); c.arc(x, y, R * (.95 - i * .05), 0, TAU); c.fill() }
    const [x, y, R] = at(k); puck(c, x, y, R, .5 + k * 6.6, .5 - k * .8, D);
  } else {
    if (net > 0) { const q = clamp((s - .12) / .3); c.save(); c.globalAlpha = net; puck(c, hx - 8 * q, hy + 112 * q * q, 38, .85 + q * .4, -.3 * (1 - q), D); c.restore() }
    shock(c, s, hx, hy, 260, D.a); shock(c, s - .12, hx, hy, 260, D.b); chips(c, s, hx, hy, D, 50, 620, 0, TAU);
    if (s < .16) { c.fillStyle = css(mix(D.a, WHITE, .55), .75 * (1 - s / .16)); c.fillRect(-240, -240, 480, 480) }
  }
  const slam = from => { const q = clamp((t - from) / .16); return 1 + 1.1 * (1 - q) ** 2 };
  if (t < CARD) {   // GOAL!, letter by letter, then all of it on the beat
    const gone = clamp((t - CARD + .14) / .14), size = 124, all = 1 + .09 * pulse + gone * .3, W = 'GOAL!'; c.font = `500 ${size}px Mont`; const w = [...W].map(l => c.measureText(l).width), sum = w.reduce((a, b) => a + b, 0), fitted = Math.min(1, 372 / sum); let x = -sum / 2;
    c.save(); c.scale(all * fitted, all * fitted); if (t > DOWN) { c.shadowColor = css(D.a, .9); c.shadowBlur = haze(c, 14 + 50 * pulse) }
    if (gone < 1) [...W].forEach((l, i) => { const from = WORD + i * GAP, wave = t > DOWN && (Math.floor((t - DOWN) / .11) + 5 - i) % 6 < 2; if (t >= from) bold(c, l, x + w[i] / 2, 4, size, wave ? css(D.me) : '#fff', slam(from)); x += w[i] });
    c.restore(); chips(c, t - DOWN, 0, 52, D, 34, 420, Math.PI, Math.PI, 60, 620, 165);
  } else {   // the card: team, the new score, who
    shock(c, t - CARD, 0, -66, 260, D.a, .5); chips(c, t - CARD, 0, -20, D, 34, 520, 0, TAU, 100);
    c.save(); c.translate(0, -58); const z = slam(CARD) * (1 + .05 * pulse); c.scale(z, z); c.shadowColor = css(D.a, .85); c.shadowBlur = haze(c, 8 + 40 * pulse); text(c, D.id, 0, 0, 182, css(D.me), 'center', true); c.shadowBlur = 0; text(c, D.id, 0, 0, 182, css(D.me), 'center', true); c.restore();
    const u = t - CARD, NEW = .6; if (u > .25) { const a = ease((u - .25) / .2); c.save(); c.globalAlpha = a; c.font = '500 46px Mont'; const left = `${D.other} 1   ${D.id} `, w1 = c.measureText(left).width, w2 = c.measureText('2').width, x = -(w1 + w2) / 2; text(c, left, x, 49, 46, '#fff', 'left'); c.restore();
      if (u < NEW) { c.save(); c.globalAlpha = a; text(c, '1', x + w1 + w2 / 2, 49, 46); c.restore() } else { const q = clamp((u - NEW) / .2); bold(c, '2', x + w1 + w2 / 2, 49, 46, u < NEW + 1.4 ? css(D.me) : '#fff', 1 + 1.6 * (1 - q) ** 2) } }
    if (u > .95) { c.save(); c.globalAlpha = ease((u - .95) / .25); fit(c, D.scorer, 0, 98, 34, 330); text(c, 'Power play goal', 0, 133, 24, css(D.me)); text(c, '2nd  9:02', 0, 164, 26); c.restore() }
  }
  c.restore();
});
const HELLO_LONG = 3.7;
const bigHello = D => own((c, t) => {   // a light races round, throws sparks and switches on the name
  const ms = t * 1000, RING = 48, APART = TAU * 218 / RING, LINE = 2 * 218 / APART, START = -1.25 * RING, ON = 1750, s = (ms - ON) / 1000, out = clamp((3700 - ms) / 450);
  const headAt = m => { const k = m / 1000; return k < 1 ? START * (1 - k * (.45 + .55 * k)) : (m - 1000) / 420 * LINE }, spot = h => h < 0 ? [218 * Math.cos(Math.PI + h / RING * TAU), 218 * Math.sin(Math.PI + h / RING * TAU)] : [h * APART - 218, 0];
  const head = headAt(ms), beat = s > .5 ? Math.exp(-4 * (s - .5)) : 0;
  if (s > 0) { const g = c.createRadialGradient(0, 0, 20, 0, 0, 215); g.addColorStop(0, css(D.a, (.62 * Math.exp(-s * 2.2) + .13 + .16 * beat) * out)); g.addColorStop(1, css(D.a, 0)); c.fillStyle = g; c.fillRect(-233, -233, 466, 466) }
  for (let i = 0; i < RING; i++) {
    if (ms >= ON) { const side = 1 - Math.abs(Math.cos(i / RING * TAU - Math.PI / 2)), w = s * 3.2 - side - .25; lamp(c, i / RING * TAU - Math.PI / 2, 218, 10, Math.max(w < 0 ? 0 : Math.max(1 - w * .75, .26), .26 + .6 * beat * (s > .5)) * out, i % 2 ? D.b : D.a); continue }
    const h = head - i * .8, v = (1 - i / RING) ** 2.2; if (h < START || h > LINE || i > 34 || v < .02) continue; const [x, y] = spot(h); c.fillStyle = glow(v, D.a); c.beginPath(); c.arc(x, y, 10 * (.45 + .55 * v), 0, TAU); c.fill();
  }
  c.save(); c.beginPath(); c.arc(0, 0, 229, 0, TAU); c.clip();
  for (let i = 0; i < 150; i++) {   // sparks: thrown off by the light on its way
    const born = 60 + 1360 * i / 150, age = (ms - born) / 1000, life = .25 + .4 * noise(i + 5), q = age / life; if (age < 0 || q >= 1) continue; const h = headAt(born), [x, y] = spot(h), [x2, y2] = spot(headAt(born - 8)), dir = Math.atan2(y - y2, x - x2);
    const a = h < 0 ? dir + .25 + 1.1 * noise(i) : (i % 2 ? 1 : -1) * (.5 + 1.5 * noise(i)), v = 170 + 240 * noise(i + 50), px = x + v * Math.cos(a) * age, py = y + v * Math.sin(a) * age + 420 * age * age, k = .05;
    c.strokeStyle = css(mix(D.a, WHITE, .75 * (1 - q)), 1 - q); c.lineWidth = 4.5 * (1 - q) + 1.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, py); c.lineTo(px - v * Math.cos(a) * k, py - (v * Math.sin(a) + 840 * age) * k); c.stroke();
  }
  shock(c, s, 0, 0, 215, D.a, .5); chips(c, s, 0, 0, D, 34, 520, 0, TAU, 200, 300, 170); c.restore();
  if (ms < 1420 && ms > 30) { const [x, y] = spot(head), g = c.createRadialGradient(x, y, 2, x, y, 46); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.25, css(mix(D.a, WHITE, .5), .7)); g.addColorStop(1, css(D.a, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, 46, 0, TAU); c.fill() }
  const size = 118, bf = `italic 700 ${size}px Side`, lf = `italic 300 ${size}px Side`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.save(); const hit = s > 0 ? 1 + .1 * Math.exp(-s * 9) + .035 * beat : 1; c.scale(hit, hit);
  c.font = bf; const w1 = c.measureText('SIDE').width; c.font = lf; const w2 = c.measureText('LIGHT').width, gap = 5, x0 = -(w1 + gap + w2) / 2, reached = head < 0 ? -233 : head * APART - 218;
  c.save(); c.beginPath(); c.rect(-233, -100, reached + 233, 200); c.clip(); c.globalAlpha = out; c.font = bf; c.fillStyle = '#fff'; c.fillText('SIDE', x0, 4); c.restore();
  c.font = lf; let x = x0 + w1 + gap; for (const l of 'LIGHT') { const w = c.measureText(l).width, d = (reached - x - w / 2) / APART / LINE * 420, v = d < 0 ? 0 : d < 70 ? .75 : d < 190 ? .3 : Math.min(.3 + (d - 190) / 130, 1);
    if (v * out > 0) { c.save(); c.globalAlpha = v * out; for (const [b, a] of [[60 + 40 * beat, 1], [24, 1], [8, .9]]) { c.shadowColor = css(D.a, a); c.shadowBlur = haze(c, b); c.fillStyle = '#fff'; c.fillText(l, x, 4) } c.restore() } x += w }
  c.restore();
});
const SHOWS = {puck: [puckDrop, 5.4], goal: [bigGoal, GOAL_LONG], hello: [bigHello, HELLO_LONG]};

const firstShot = D => (c, t) => {   // the real first shot of the game: 18:40 left, Jarvis, saved by Silovs
  const [x, y] = along(t, [[0, 240, 256], [.35, 240, 256], [1.05, 99, 261], [9, 99, 261]]), shot = t > 1.05, saved = t > 1.65, head = t * .95 - 1.2;
  ring(c, 197, 0, TAU, css(D.a, .22), 3); for (let i = 0; i < 12; i++) ring(c, 197, head - .75 + i * .0625, head - .75 + (i + 1) * .0625 + .004, css(D.a, (i + 1) / 12), 4); ring(c, 197, head, head + .09, '#fff', 5);
  rink(c, D, [x, y, D.a], {top: '1st', clock: '18:' + (41 - Math.floor(t)), score: [0, 0], zone: clamp((t - .5) * 2.5), shots: shot ? '0 - 1' : '0 - 0'});
  if (saved) { fit(c, 'Save by ' + D.goalie, 240, 351, 28, 270); fit(c, 'Shot: ' + D.shooter, 240, 380, 21, 220) } else if (shot) { text(c, 'Shot!', 240, 351, 28, css(D.me)); fit(c, D.shooter, 240, 380, 21, 220) }
};
const film = id => {   // [seconds, what, caption]
  const D = Object.assign(sides(id), id === USUAL ? REAL : {}), START = bigHello(D), play = (scene, from, speed = 1) => (c, t) => SCENES[scene][2](c, D, from + t * speed);
  return [[2.7, (c, t) => START(c, t * 1.2), ''], [4.4, choose(D), 'Pick your team'],
    [2.9, (c, t) => { const i = Math.min(2, Math.floor(t / .95)), k = clamp((t - i * .95 - .15) / .6); wheel(c, D, -(i + k * k * (3 - 2 * k))) }, 'Spin the wheel'],
    [1.9, schedule(D), 'The whole schedule'], [1.6, standings(D), 'Standings'], [2, play('match', 3.9), 'In step with your TV'], [2, play('kaleidoscope', 5, 1.3), 'For the intermission'],
    [3.8, countdown(D), 'Game time'], [5.4, puckDrop(D), ''], [3.4, firstShot(D), 'Every shot, where it happened'], [1.9, play('goal', .3, 1.3), 'And when they score...'], [7, bigGoal(D), ''],
    [3.2, (c, t) => START(c, Math.min(t * 1.2, 3.2)), 'Free for all 32 teams']];
};
const FADE = .14, spare = document.createElement('canvas');
function screen(c, paint, t, a = 1) {   // through a second canvas, so scenes can fade into each other
  const w = c.canvas.width; if (spare.width !== w) spare.width = spare.height = w;
  const o = spare.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.shadowBlur = 0; o.fillStyle = '#000'; o.fillRect(0, 0, w, w); o.setTransform(w / 480, 0, 0, w / 480, 0, 0); o.save(); paint(o, t); o.restore();
  c.save(); c.globalAlpha = a; c.beginPath(); c.arc(240, 240, 205, 0, TAU); c.clip(); c.drawImage(spare, 0, 0, 480, 480); c.restore();
}
function filmAt(c, story, t) {   // draws it, and tells which part it is and how far
  c.fillStyle = '#1e2026'; c.beginPath(); c.arc(240, 240, 218, 0, TAU); c.fill(); ring(c, 218, 0, TAU, '#3a3d44', 1.5); c.fillStyle = '#000'; c.beginPath(); c.arc(240, 240, 205, 0, TAU); c.fill();
  let i = 0; while (i < story.length - 1 && t >= story[i][0]) t -= story[i++][0];
  const k = clamp(t / FADE); if (i && k < 1) screen(c, story[i - 1][1], story[i - 1][0] + t); screen(c, story[i][1], t, i ? k : 1); return [i, t];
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
  began = performance.now(); if (own) stills(); run(); filmFor(id);
}
// The film plays once, stops when it is out of sight, and ends on the name. Without motion it is a still picture until somebody presses Play.
const box = document.getElementById('film'), pane = box && box.querySelector('canvas'), said = box && box.querySelector('.say'), key = box && box.querySelector('button'), CARD = 35.4;
let story = null, long = 0, at = 0, on = false, inView = true, ready = false, filmFrame = 0, last = 0, slow = 0;
function filmDraw() {
  const c = pane.getContext('2d'), k = pane.width / 480; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, pane.width, pane.width); c.setTransform(k, 0, 0, k, 0, 0);
  const [i, t] = filmAt(c, story, Math.min(at, long - .01)), end = i === story.length - 1; if (said.textContent !== story[i][2] && story[i][2]) said.textContent = story[i][2];
  said.style.opacity = story[i][2] ? ease(t / .25) * (end ? 1 : clamp((story[i][0] - t) / .15)) : 0;
}
function filmKey() { key.textContent = on ? 'Pause' : at >= long ? 'Watch again' : 'Play' }
function filmRun() { if (ready && on && inView && !filmFrame) { last = 0; filmFrame = requestAnimationFrame(filmTick) } }
function filmTick(now) {
  filmFrame = 0; if (!on || !inView) return; const gap = last ? (now - last) / 1000 : 0; last = now; at += Math.min(gap, .1);
  slow = gap > .034 && gap < .5 ? slow + 1 : Math.max(0, slow - 1); if (slow > 20 && pane.width > 480) { pane.width = pane.height = Math.max(480, Math.round(pane.width * .7)); slow = 0 }   // a slow phone gets a smaller picture
  if (at >= long) { at = long; on = false } filmDraw(); filmKey(); if (on) filmFrame = requestAnimationFrame(filmTick);
}
function filmFor(id) { if (!box) return; story = film(id); long = story.reduce((s, x) => s + x[0], 0); on = !still.matches; at = on ? 0 : CARD; if (ready) filmDraw(); filmKey(); filmRun() }
if (box) {
  const wide = () => Math.min(960, Math.max(480, Math.round((box.clientWidth || 460) * Math.min(devicePixelRatio || 1, 2)))); pane.width = pane.height = wide();
  key.onclick = () => { if (on) on = false; else { if (at >= long || still.matches && at === CARD) at = 0; on = true } filmKey(); filmRun() };
  if (watch) new IntersectionObserver(l => { inView = l[l.length - 1].isIntersecting; filmRun() }).observe(pane);
  const go = () => { if (ready) return; ready = true; box.querySelector('picture').hidden = true; pane.hidden = said.hidden = key.hidden = false; pane.width = pane.height = wide(); filmDraw(); filmRun() };
  Promise.all(['500 20px Mont', 'italic 700 20px Side', 'italic 300 20px Side'].map(f => document.fonts.load(f))).then(go, go); setTimeout(go, 2500);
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
