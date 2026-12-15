// Mirrorlight scenes: every picture is painted in code on a 520x390 canvas.
// Each chapter lists its differences; paint(ctx, twin) draws the Original when
// twin is false and the Twin when true, changing only the listed details.

export const W = 520, H = 390;

function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}
function circle(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ellipse(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}
function rrect(c, x, y, w, h, r, col) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, col, w = 3) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') {
  ellipse(c, x, y, 34 * s, 17 * s, col); ellipse(c, x - 26 * s, y + 5 * s, 24 * s, 13 * s, col);
  ellipse(c, x + 27 * s, y + 5 * s, 25 * s, 13 * s, col); ellipse(c, x + 2 * s, y - 11 * s, 24 * s, 15 * s, col);
}
function star(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
function flower(c, x, y, petal, centre = '#ffd166', s = 1) {
  line(c, x, y + 26 * s, x, y + 4 * s, '#2e8b57', 3 * s);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    ellipse(c, x + Math.cos(a) * 9 * s, y + Math.sin(a) * 9 * s, 8 * s, 6 * s, petal, a);
  }
  circle(c, x, y, 6 * s, centre);
}
function pine(c, x, y, s, col = '#1e6b4a') {
  rrect(c, x - 4 * s, y, 8 * s, 18 * s, 2, '#6b4423');
  tri(c, x, y - 62 * s, x - 26 * s, y + 4 * s, x + 26 * s, y + 4 * s, col);
  tri(c, x, y - 88 * s, x - 20 * s, y - 26 * s, x + 20 * s, y - 26 * s, col);
  tri(c, x, y - 108 * s, x - 14 * s, y - 56 * s, x + 14 * s, y - 56 * s, col);
}
function bird(c, x, y, s, col = '#33506b') {
  c.strokeStyle = col; c.lineWidth = 3 * s; c.lineCap = 'round'; c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
function windowPane(c, x, y, w, h, lit) {
  rrect(c, x - 3, y - 3, w + 6, h + 6, 4, '#5b3a1e');
  rrect(c, x, y, w, h, 3, lit ? '#ffd166' : '#9fd4e8');
  line(c, x + w / 2, y, x + w / 2, y + h, '#5b3a1e', 3);
  line(c, x, y + h / 2, x + w, y + h / 2, '#5b3a1e', 3);
  if (lit) { circle(c, x + w / 2, y + h / 2, Math.max(w, h) * .75, 'rgba(255,209,102,.20)'); }
}

/* ---------------- Chapter 1: Lantern Harbor ---------------- */
function paintHarbor(c, twin) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#7ec8f2'], [.55, '#cdeffd'], [.56, '#2e8fb8'], [1, '#17617d']]);
  c.fillRect(0, 0, W, H);
  // sun (difference: sun) — twin wears a crescent moon instead
  if (!twin) {
    circle(c, 74, 62, 40, 'rgba(255,209,102,.35)'); circle(c, 74, 62, 29, '#ffd166');
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      line(c, 74 + Math.cos(a) * 36, 62 + Math.sin(a) * 36, 74 + Math.cos(a) * 47, 62 + Math.sin(a) * 47, '#ffb340', 5);
    }
  } else {
    circle(c, 74, 62, 30, '#f4ecd8'); circle(c, 88, 54, 25, '#8fd0f4');
    star(c, 112, 38, 7, '#fff3b0'); star(c, 40, 108, 6, '#fff3b0');
  }
  cloud(c, 205, 52, .9); cloud(c, 345, 38, .7); cloud(c, 465, 78, .8);
  bird(c, 255, 92, 1); bird(c, 300, 74, .8);
  if (!twin) bird(c, 170, 118, .9); // difference: gull — twin loses this gull
  // distant hills + lighthouse rock
  ellipse(c, 40, 228, 150, 42, '#5aa469'); ellipse(c, 500, 232, 140, 46, '#4c9460');
  // lighthouse (difference: stripes — twin paints them teal)
  const stripe = twin ? '#15917b' : '#e63950';
  tri(c, 408, 232, 452, 232, 466, 262, '#7a6a58'); tri(c, 408, 232, 394, 262, 466, 262, '#8a7a66');
  c.save(); c.beginPath(); c.moveTo(416, 232); c.lineTo(422, 118); c.lineTo(440, 118); c.lineTo(446, 232); c.closePath(); c.clip();
  c.fillStyle = '#fff8ec'; c.fillRect(410, 112, 42, 124);
  c.fillStyle = stripe;
  c.fillRect(410, 138, 42, 20); c.fillRect(410, 176, 42, 20); c.fillRect(410, 214, 42, 20);
  c.restore();
  rrect(c, 418, 100, 26, 20, 3, '#33475b'); circle(c, 431, 110, 7, '#ffd166');
  tri(c, 412, 102, 431, 82, 450, 102, '#33475b');
  windowPane(c, 425, 196, 12, 16, true);
  // harbour houses
  const house = (x, y, wall, roof) => {
    rrect(c, x, y, 62, 52, 3, wall); tri(c, x - 6, y + 2, x + 31, y - 28, x + 68, y + 2, roof);
    rrect(c, x + 24, y + 24, 15, 28, 6, '#5b3a1e');
  };
  house(28, 196, '#ffe3b3', '#c75146'); house(102, 204, '#ffd6e0', '#7b4b9e'); house(176, 198, '#d8f3dc', '#17617d');
  windowPane(c, 40, 210, 16, 16, false); windowPane(c, 66, 210, 16, 16, true);
  // difference: window — twin lights the pink house window
  windowPane(c, 114, 218, 16, 16, twin); windowPane(c, 140, 218, 16, 16, false);
  windowPane(c, 188, 212, 16, 16, true); windowPane(c, 214, 212, 16, 16, false);
  // flag on the middle house (difference: flag colour)
  line(c, 133, 176, 133, 148, '#5b3a1e', 3);
  tri(c, 133, 148, 133, 162, 157, 155, twin ? '#2fd6a3' : '#ff5d73');
  // dock + barrels (difference: barrels — twin has one extra)
  c.fillStyle = '#8a5a33'; c.fillRect(0, 262, 300, 14);
  for (let x = 14; x < 300; x += 42) c.fillRect(x, 276, 9, 30);
  const barrel = (x) => {
    rrect(c, x, 232, 24, 32, 7, '#a9713d');
    line(c, x + 1, 242, x + 23, 242, '#6b4423', 3); line(c, x + 1, 254, x + 23, 254, '#6b4423', 3);
  };
  barrel(252); barrel(278); if (twin) barrel(226);
  // sailboat (difference: sail stripe — twin's sail is plain)
  line(c, 150, 300, 150, 222, '#5b3a1e', 4);
  tri(c, 156, 228, 156, 296, 208, 296, '#fff8ec');
  if (!twin) { c.save(); c.beginPath(); c.moveTo(156, 228); c.lineTo(156, 296); c.lineTo(208, 296); c.closePath(); c.clip();
    c.fillStyle = '#ff5d73'; c.fillRect(150, 258, 62, 13); c.restore(); }
  tri(c, 144, 240, 144, 296, 104, 296, '#ffe3b3');
  tri(c, 150, 222, 150, 234, 168, 228, '#ffb340');
  c.fillStyle = '#c75146'; c.beginPath();
  c.moveTo(96, 298); c.lineTo(216, 298); c.lineTo(196, 324); c.lineTo(116, 324); c.closePath(); c.fill();
  rrect(c, 96, 292, 120, 9, 4, '#8a3b32');
  // little rowboat + waves
  ellipse(c, 372, 330, 52, 14, '#7b4b9e'); rrect(c, 332, 312, 80, 12, 6, '#9b6bc4');
  line(c, 398, 314, 436, 292, '#8a5a33', 5);
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [x, y, w] of [[40, 336, 46], [240, 352, 60], [430, 300, 44], [330, 368, 70], [90, 368, 54], [460, 356, 48]]) {
    c.beginPath(); c.arc(x, y, w / 2, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  }
  // starfish on the dock (difference: starfish colour)
  star(c, 22, 248, 14, twin ? '#2fd6a3' : '#ff9046');
  circle(c, 22, 248, 3.5, '#fff3e0');
  // lanterns strung over the dock
  c.strokeStyle = '#5b3a1e'; c.lineWidth = 2; c.beginPath();
  c.moveTo(6, 150); c.quadraticCurveTo(150, 186, 300, 152); c.stroke();
  const lampCols = ['#ff5d73', '#ffd166', '#2fd6a3', '#59c2ff', '#ff9046', '#c77dff'];
  for (let i = 0; i < 6; i++) {
    const t = .08 + i * .17, x = 6 + 294 * t, y = 150 + 66 * t * (1 - t) * 2 - 0 + (i % 2) * 2;
    circle(c, x, y + 12, 9, lampCols[i]); circle(c, x - 3, y + 9, 3, 'rgba(255,255,255,.7)');
  }
}

/* ---------------- Chapter 2: The Clockwork Bakery ---------------- */
function paintBakery(c, twin) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#ffe8c9'], [.7, '#ffd9a8'], [.71, '#b07a45'], [1, '#8a5a33']]);
  c.fillRect(0, 0, W, H);
  // wallpaper dots + floorboards
  c.fillStyle = 'rgba(199,81,70,.16)';
  for (let x = 22; x < W; x += 44) for (let y = 20; y < 270; y += 40) circle(c, x + (y % 80 ? 12 : 0), y, 4, 'rgba(199,81,70,.16)');
  c.strokeStyle = 'rgba(90,50,20,.35)'; c.lineWidth = 2;
  for (let x = 0; x < W; x += 64) line(c, x, 278, x - 30, H, 'rgba(90,50,20,.3)', 2);
  // bunting (difference: bunting — twin swaps one flag to green)
  c.strokeStyle = '#7a4a2b'; c.lineWidth = 2.5; c.beginPath();
  c.moveTo(0, 26); c.quadraticCurveTo(260, 78, 520, 22); c.stroke();
  const bunt = ['#ff5d73', '#ffd166', '#59c2ff', '#c77dff', '#ff9046', '#ff5d73', '#ffd166', '#59c2ff', '#c77dff'];
  for (let i = 0; i < 9; i++) {
    const t = .06 + i * .11, x = 520 * t, y = 26 + 92 * t * (1 - t) - 6 * t;
    const col = (twin && i === 5) ? '#2fd6a3' : bunt[i];
    tri(c, x - 13, y, x + 13, y, x, y + 26, col);
  }
  // round window with awning (difference: awning stripe)
  circle(c, 108, 128, 62, '#7a4a2b'); circle(c, 108, 128, 54, '#bfe9ff');
  circle(c, 84, 106, 17, '#ffd166'); cloud(c, 132, 140, .55); ellipse(c, 108, 176, 56, 14, '#7fc97f');
  line(c, 108, 74, 108, 182, '#7a4a2b', 5); line(c, 54, 128, 162, 128, '#7a4a2b', 5);
  for (let i = 0; i < 6; i++) {
    const col = i % 2 ? '#fff8ec' : (twin && i === 2 ? '#15917b' : '#e63950');
    c.fillStyle = col; c.beginPath();
    c.moveTo(38 + i * 24, 66); c.lineTo(62 + i * 24, 66); c.lineTo(58 + i * 24, 92); c.lineTo(42 + i * 24, 92);
    c.closePath(); c.fill(); circle(c, 50 + i * 24, 92, 8, col);
  }
  // wall clock (difference: clock hands)
  circle(c, 416, 104, 46, '#5b3a1e'); circle(c, 416, 104, 39, '#fff8ec');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    circle(c, 416 + Math.cos(a) * 31, 104 + Math.sin(a) * 31, i % 3 ? 2 : 3.5, '#5b3a1e');
  }
  line(c, 416, 104, 416, 80, '#241a2e', 5);
  if (!twin) line(c, 416, 104, 438, 116, '#241a2e', 4); else line(c, 416, 104, 394, 118, '#241a2e', 4);
  circle(c, 416, 104, 5, '#e63950');
  // shelves with jars (difference: jar colour)
  const shelf = (y) => { rrect(c, 228, y, 150, 10, 4, '#8a5a33'); };
  const jar = (x, y, col, lid = '#c75146') => {
    rrect(c, x, y - 34, 28, 34, 7, 'rgba(255,255,255,.55)');
    rrect(c, x + 3, y - 24, 22, 21, 5, col); rrect(c, x - 2, y - 42, 32, 10, 4, lid);
  };
  shelf(150); jar(240, 150, '#ff9046'); jar(282, 150, twin ? '#59c2ff' : '#ff5d73'); jar(324, 150, '#ffd166');
  shelf(214); jar(240, 214, '#c77dff'); jar(282, 214, '#2fd6a3'); jar(324, 214, '#ff9046');
  // pretzels on hooks (difference: pretzels — twin hangs one fewer)
  const pretzel = (x, y) => {
    c.strokeStyle = '#b06a28'; c.lineWidth = 8; c.beginPath(); c.arc(x, y, 15, 0, 7); c.stroke();
    line(c, x - 11, y + 10, x + 11, y - 8, '#b06a28', 7); line(c, x + 11, y + 10, x - 11, y - 8, '#c47b33', 7);
    circle(c, x - 6, y - 12, 2, '#fff3e0'); circle(c, x + 8, y - 6, 2, '#fff3e0'); circle(c, x, y + 13, 2, '#fff3e0');
  };
  pretzel(452, 196); pretzel(492, 196); if (!twin) pretzel(472, 244);
  // counter with cakes
  rrect(c, 30, 292, 460, 66, 10, '#7a4a2b'); rrect(c, 22, 282, 476, 20, 9, '#a9713d');
  rrect(c, 52, 308, 90, 38, 6, '#8a5a33'); rrect(c, 380, 308, 90, 38, 6, '#8a5a33');
  const cake = (x, y, body, icing) => {
    ellipse(c, x, y + 4, 40, 8, '#e8e0d0'); rrect(c, x - 34, y - 30, 68, 34, 6, body);
    rrect(c, x - 34, y - 38, 68, 16, 8, icing);
    for (let i = -2; i <= 2; i++) circle(c, x + i * 14, y - 20, 4, '#fff8ec');
  };
  cake(110, 282, '#ff9fb2', '#fff0f4'); cake(410, 282, '#8a5a33', '#ffd166');
  // cupcake stand (difference: cherry — twin's cupcake is bare)
  line(c, 260, 282, 260, 238, '#9aa5b1', 6); ellipse(c, 260, 284, 34, 7, '#9aa5b1');
  ellipse(c, 260, 240, 52, 9, '#c8d2dc');
  const cupcake = (x, y, wrap, top, cherry) => {
    tri(c, x - 17, y, x + 17, y, x + 12, y + 24, wrap); tri(c, x - 17, y, x + 12, y + 24, x - 12, y + 24, wrap);
    circle(c, x - 10, y - 4, 11, top); circle(c, x + 10, y - 4, 11, top); circle(c, x, y - 14, 12, top);
    if (cherry) { circle(c, x, y - 26, 7, '#d90429'); line(c, x, y - 31, x + 7, y - 40, '#2e8b57', 3); }
  };
  cupcake(228, 214, '#59c2ff', '#fff0f4', true);
  cupcake(292, 214, '#ffd166', '#c77dff', true);
  cupcake(260, 196, '#ff5d73', '#ffe3b3', !twin);
  // cat asleep on a stool (difference: cat stripes)
  rrect(c, 440, 318, 52, 10, 4, '#5b3a1e'); line(c, 448, 328, 444, 360, '#5b3a1e', 6); line(c, 484, 328, 488, 360, '#5b3a1e', 6);
  ellipse(c, 466, 306, 30, 16, '#f2a65a'); circle(c, 440, 298, 14, '#f2a65a');
  tri(c, 430, 290, 434, 276, 440, 288, '#f2a65a'); tri(c, 442, 288, 450, 276, 452, 290, '#f2a65a');
  if (!twin) { line(c, 462, 292, 462, 306, '#c47b33', 4); line(c, 476, 294, 476, 308, '#c47b33', 4); }
  c.strokeStyle = '#f2a65a'; c.lineWidth = 7; c.beginPath(); c.arc(492, 300, 13, -.6, 2.2); c.stroke();
  line(c, 434, 300, 440, 300, '#241a2e', 2.5); circle(c, 432, 304, 2.5, '#ff5d73');
  // hanging lamp
  line(c, 260, 0, 260, 44, '#5b3a1e', 3); tri(c, 232, 72, 260, 42, 288, 72, '#15917b');
  circle(c, 260, 76, 10, '#ffd166'); circle(c, 260, 76, 24, 'rgba(255,209,102,.22)');
}

/* ---------------- Chapter 3: Moon Garden ---------------- */
function paintGarden(c, twin) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#1d2a5e'], [.6, '#3a4a8c'], [.61, '#1e5c3f'], [1, '#14402c']]);
  c.fillRect(0, 0, W, H);
  const stars = [[40, 40], [120, 70], [200, 34], [290, 60], [360, 30], [470, 120], [70, 130], [240, 110], [330, 130], [500, 44], [160, 150], [420, 160]];
  for (const [x, y] of stars) star(c, x, y, 5, 'rgba(255,243,176,.9)');
  // moon (difference: crater — twin's moon is smooth there)
  circle(c, 448, 66, 38, 'rgba(244,236,216,.25)'); circle(c, 448, 66, 31, '#f4ecd8');
  circle(c, 436, 56, 7, '#ddd2b8'); circle(c, 460, 80, 5, '#ddd2b8');
  if (!twin) circle(c, 452, 48, 6, '#d8cbae');
  cloud(c, 120, 56, .8, 'rgba(190,200,240,.5)'); cloud(c, 300, 84, .65, 'rgba(190,200,240,.45)');
  // hills, fence, path
  ellipse(c, 90, 268, 190, 52, '#256b47'); ellipse(c, 450, 272, 180, 56, '#1e5c3f');
  c.fillStyle = '#e8dcc0';
  c.beginPath(); c.moveTo(238, 390); c.quadraticCurveTo(252, 320, 244, 272); c.lineTo(282, 272);
  c.quadraticCurveTo(288, 330, 306, 390); c.closePath(); c.fill();
  // stepping stones (difference: stones — twin loses one)
  ellipse(c, 262, 300, 17, 7, '#b9c4cc'); ellipse(c, 270, 336, 20, 8, '#aab6bf');
  if (!twin) ellipse(c, 258, 366, 23, 9, '#b9c4cc');
  const picket = (x) => { rrect(c, x, 238, 12, 44, 3, '#f0e6d2'); tri(c, x, 240, x + 6, 228, x + 12, 240, '#f0e6d2'); };
  for (let x = 8; x < 226; x += 30) picket(x);
  for (let x = 306; x < 512; x += 30) picket(x);
  rrect(c, 0, 252, 232, 7, 3, '#e2d4b8'); rrect(c, 300, 252, 220, 7, 3, '#e2d4b8');
  // big tree with lanterns (difference: lantern — twin's is dark)
  c.strokeStyle = '#4a2f1d'; c.lineCap = 'round';
  line(c, 92, 286, 88, 196, '#4a2f1d', 17); line(c, 90, 214, 46, 166, '#4a2f1d', 10);
  line(c, 90, 206, 140, 158, '#4a2f1d', 10); line(c, 88, 196, 92, 140, '#4a2f1d', 9);
  circle(c, 92, 122, 56, '#1e6b4a'); circle(c, 44, 152, 38, '#256b47'); circle(c, 142, 150, 40, '#1e6b4a');
  circle(c, 92, 96, 40, '#2a7d55');
  const lantern = (x, y, lit) => {
    line(c, x, y - 22, x, y - 10, '#2b1c10', 2.5);
    rrect(c, x - 10, y - 10, 20, 24, 8, lit ? '#ffb340' : '#5a6270');
    if (lit) circle(c, x, y + 2, 22, 'rgba(255,179,64,.25)');
    line(c, x - 10, y + 2, x + 10, y + 2, 'rgba(90,50,20,.5)', 2);
  };
  lantern(46, 196, true); lantern(140, 192, !twin); lantern(92, 168, true);
  // owl in the tree
  ellipse(c, 118, 118, 15, 19, '#8a5a33'); circle(c, 112, 110, 6.5, '#fff8ec'); circle(c, 125, 110, 6.5, '#fff8ec');
  circle(c, 112, 110, 3, '#241a2e'); circle(c, 125, 110, 3, '#241a2e');
  tri(c, 115, 116, 122, 116, 118, 122, '#ffb340');
  // mushroom ring (difference: spots)
  const mushroom = (x, y, s, spots) => {
    rrect(c, x - 7 * s, y, 14 * s, 20 * s, 5 * s, '#f0e6d2');
    c.fillStyle = '#e63950'; c.beginPath(); c.arc(x, y + 2 * s, 20 * s, Math.PI, 0); c.fill();
    if (spots) { circle(c, x - 9 * s, y - 9 * s, 4 * s, '#fff8ec'); circle(c, x + 7 * s, y - 13 * s, 3.2 * s, '#fff8ec'); circle(c, x + 1 * s, y - 4 * s, 2.6 * s, '#fff8ec'); }
  };
  mushroom(392, 318, 1.15, !twin); mushroom(440, 332, .85, true); mushroom(352, 340, .7, true);
  // pond with frog (difference: frog — twin's pond is empty)
  ellipse(c, 428, 362, 78, 24, '#2e6fb8'); ellipse(c, 428, 358, 66, 18, '#3f8fd2');
  ellipse(c, 388, 356, 17, 7, '#2a9d6e'); ellipse(c, 466, 366, 14, 6, '#2a9d6e');
  flower(c, 466, 360, '#ff9fb2', '#ffd166', .55);
  if (!twin) {
    ellipse(c, 388, 348, 13, 10, '#57cc5e'); circle(c, 381, 339, 5.5, '#57cc5e'); circle(c, 395, 339, 5.5, '#57cc5e');
    circle(c, 381, 339, 2.4, '#14402c'); circle(c, 395, 339, 2.4, '#14402c');
    c.strokeStyle = '#1e6b4a'; c.lineWidth = 2; c.beginPath(); c.arc(388, 348, 6, .3, Math.PI - .3); c.stroke();
  }
  // flowers (difference: flower colour)
  flower(c, 52, 322, '#ff5d73'); flower(c, 96, 344, twin ? '#59c2ff' : '#c77dff');
  flower(c, 148, 326, '#ffd166'); flower(c, 196, 350, '#ff9046'); flower(c, 330, 306, '#ff9fb2');
  flower(c, 492, 306, '#c77dff'); flower(c, 30, 356, '#ffd166', '#ff5d73', .85);
  // butterfly (difference: wing colour)
  const wing = twin ? '#ff9046' : '#59c2ff';
  ellipse(c, 232, 150, 17, 11, wing, -.6); ellipse(c, 262, 150, 17, 11, wing, .6);
  ellipse(c, 236, 168, 12, 8, wing, .5); ellipse(c, 258, 168, 12, 8, wing, -.5);
  ellipse(c, 247, 158, 5, 15, '#241a2e');
  line(c, 245, 145, 234, 132, '#241a2e', 2.5); line(c, 249, 145, 260, 132, '#241a2e', 2.5);
  circle(c, 233, 131, 3.5, '#ffd166'); circle(c, 261, 131, 3.5, '#ffd166');
  // bee (difference: stripes)
  ellipse(c, 330, 196, 17, 13, '#ffd166');
  ellipse(c, 322, 182, 11, 7, 'rgba(255,255,255,.75)', -.5); ellipse(c, 340, 182, 11, 7, 'rgba(255,255,255,.75)', .5);
  if (!twin) { line(c, 326, 185, 326, 207, '#241a2e', 5); line(c, 338, 186, 338, 206, '#241a2e', 5); }
  circle(c, 314, 194, 2.6, '#241a2e');
  // fireflies + grass tufts
  for (const [x, y] of [[180, 240], [300, 250], [480, 220], [210, 300], [60, 300]]) {
    circle(c, x, y, 7, 'rgba(255,243,176,.25)'); circle(c, x, y, 2.6, '#fff3b0');
  }
  c.strokeStyle = '#2a9d6e'; c.lineWidth = 3; c.lineCap = 'round';
  for (const x of [24, 170, 320, 500, 120, 360]) {
    line(c, x, 382, x - 6, 364, '#2a9d6e', 3); line(c, x + 8, 382, x + 8, 362, '#2a9d6e', 3); line(c, x + 16, 382, x + 22, 366, '#2a9d6e', 3);
  }
}

/* ---------------- Chapter 4: Balloon Market ---------------- */
function paintMarket(c, twin) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#8fd8ff'], [.62, '#dff6ff'], [.63, '#f2d492'], [1, '#e0b96e']]);
  c.fillRect(0, 0, W, H);
  circle(c, 468, 54, 27, '#ffd166'); circle(c, 468, 54, 38, 'rgba(255,209,102,.3)');
  cloud(c, 96, 48, .85);
  if (!twin) cloud(c, 300, 40, .7); // difference: cloud — twin's sky is emptier
  cloud(c, 420, 110, .6);
  bird(c, 200, 84, .9); bird(c, 248, 66, .75);
  // big balloon (difference: balloon colour)
  const balloonCol = twin ? '#7b4b9e' : '#e63950';
  ellipse(c, 128, 104, 56, 66, balloonCol);
  c.save(); c.beginPath(); c.ellipse(128, 104, 56, 66, 0, 0, 7); c.clip();
  c.fillStyle = '#ffd166'; c.fillRect(106, 30, 15, 150); c.fillRect(140, 30, 15, 150);
  c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(121, 30, 14, 150);
  c.restore();
  ellipse(c, 104, 76, 14, 24, 'rgba(255,255,255,.4)', -.4);
  line(c, 98, 158, 112, 196, '#7a4a2b', 3); line(c, 158, 158, 144, 196, '#7a4a2b', 3);
  rrect(c, 108, 196, 40, 30, 5, '#a9713d');
  line(c, 108, 206, 148, 206, '#7a4a2b', 3); line(c, 108, 216, 148, 216, '#7a4a2b', 3);
  circle(c, 128, 190, 11, '#f2c29b'); rrect(c, 118, 178, 20, 8, 4, '#17617d'); // pilot + cap
  // small balloon (difference: basket — twin carries a flag instead of a passenger)
  ellipse(c, 392, 84, 36, 43, '#15917b');
  c.save(); c.beginPath(); c.ellipse(392, 84, 36, 43, 0, 0, 7); c.clip();
  c.fillStyle = '#fff8ec'; c.fillRect(384, 36, 16, 100); c.restore();
  line(c, 372, 118, 380, 146, '#7a4a2b', 2.5); line(c, 412, 118, 404, 146, '#7a4a2b', 2.5);
  rrect(c, 378, 146, 28, 21, 4, '#a9713d');
  if (!twin) { circle(c, 392, 141, 8.5, '#8a5a3b'); rrect(c, 384, 131, 16, 7, 3, '#e63950'); }
  else { line(c, 392, 146, 392, 122, '#5b3a1e', 3); tri(c, 392, 122, 392, 134, 410, 128, '#ffd166'); }
  // kite (difference: kite tail bows)
  tri(c, 282, 96, 310, 128, 282, 168, '#ff9046'); tri(c, 282, 96, 254, 128, 282, 168, '#ffd166');
  line(c, 254, 128, 310, 128, '#c75146', 2.5);
  c.strokeStyle = '#5b3a1e'; c.lineWidth = 2; c.beginPath();
  c.moveTo(282, 168); c.quadraticCurveTo(268, 206, 288, 238); c.stroke();
  const bow = (x, y, col) => { tri(c, x, y, x - 10, y - 6, x - 10, y + 6, col); tri(c, x, y, x + 10, y - 6, x + 10, y + 6, col); };
  bow(276, 192, '#ff5d73'); if (!twin) bow(280, 216, '#59c2ff'); bow(288, 238, '#c77dff');
  // market stalls
  const stall = (x, awnA, awnB) => {
    rrect(c, x, 292, 132, 62, 6, '#8a5a33');
    line(c, x + 8, 292, x + 8, 238, '#6b4423', 7); line(c, x + 124, 292, x + 124, 238, '#6b4423', 7);
    for (let i = 0; i < 6; i++) {
      const col = i % 2 ? awnB : awnA;
      c.fillStyle = col; c.beginPath();
      c.moveTo(x - 6 + i * 24, 238); c.lineTo(x + 18 + i * 24, 238);
      c.lineTo(x + 14 + i * 24, 264); c.lineTo(x - 2 + i * 24, 264); c.closePath(); c.fill();
      circle(c, x + 6 + i * 24, 264, 8, col);
    }
  };
  stall(26, '#e63950', '#fff8ec'); stall(362, '#15917b', '#fff8ec');
  // fruit crates (difference: fruit — twin's oranges become apples)
  const crate = (x, y, fruit) => {
    rrect(c, x, y, 56, 30, 4, '#a9713d'); line(c, x, y + 15, x + 56, y + 15, '#7a4a2b', 3);
    for (let i = 0; i < 4; i++) circle(c, x + 10 + i * 13, y - 3, 8.5, fruit);
    for (let i = 0; i < 3; i++) circle(c, x + 16 + i * 13, y - 15, 8.5, fruit);
  };
  crate(40, 318, twin ? '#d90429' : '#ff9046'); crate(104, 318, '#ffd166');
  crate(376, 318, '#c77dff'); crate(440, 318, '#ff5d73');
  // banner between stalls (difference: banner letters' star)
  c.strokeStyle = '#7a4a2b'; c.lineWidth = 3; c.beginPath();
  c.moveTo(158, 252); c.quadraticCurveTo(260, 292, 362, 252); c.stroke();
  rrect(c, 194, 262, 132, 34, 8, '#fff8ec');
  c.fillStyle = '#a12c4d'; c.font = '900 19px "Trebuchet MS", sans-serif'; c.textAlign = 'center';
  c.fillText('FAIR DAY', 260, 285);
  if (!twin) star(c, 208, 279, 8, '#ffb340'); else circle(c, 208, 279, 7, '#59c2ff');
  star(c, 312, 279, 8, '#ffb340');
  // ferris silhouette far right + bunting poles
  circle(c, 500, 300, 4, '#7a4a2b');
  // ground details: rug, jugs, cat
  ellipse(c, 260, 362, 92, 17, '#c75146'); ellipse(c, 260, 362, 70, 12, '#e88ca0'); ellipse(c, 260, 362, 46, 8, '#ffd166');
  const jug = (x, col) => { ellipse(c, x, 344, 15, 19, col); rrect(c, x - 6, 318, 12, 12, 4, col); };
  jug(196, '#59c2ff'); jug(324, '#c77dff');
  // striped pole flags (difference: flag colour)
  line(c, 170, 354, 170, 268, '#7a4a2b', 5);
  tri(c, 170, 268, 170, 286, 198, 277, twin ? '#2fd6a3' : '#ff5d73');
  line(c, 350, 354, 350, 268, '#7a4a2b', 5);
  tri(c, 350, 268, 350, 286, 322, 277, '#ffd166');
}

/* ---------------- Chapter 5: Snowy Observatory ---------------- */
function paintObservatory(c, twin) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#141c44'], [.58, '#2c3a75'], [.59, '#eef4fb'], [1, '#d7e6f5']]);
  c.fillRect(0, 0, W, H);
  const stars = [[36, 36], [96, 84], [170, 40], [250, 70], [330, 34], [410, 90], [486, 40], [60, 150], [210, 130], [470, 160]];
  for (const [x, y] of stars) star(c, x, y, 5, 'rgba(255,243,176,.95)');
  // constellation (difference: constellation star — twin loses the middle star)
  const cons = [[66, 196], [108, 168], [150, 182], [188, 148], [228, 164]];
  c.strokeStyle = 'rgba(159,212,232,.7)'; c.lineWidth = 2; c.beginPath();
  cons.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  cons.forEach(([x, y], i) => { if (!(twin && i === 2)) star(c, x, y, 8, '#fff3b0'); });
  // comet (difference: comet — twin's sky has none)
  if (!twin) {
    const g = grad(c, 330, 60, 420, 118, [[0, 'rgba(159,212,232,0)'], [1, 'rgba(159,212,232,.85)']]);
    c.fillStyle = g; c.beginPath();
    c.moveTo(330, 52); c.lineTo(424, 112); c.lineTo(414, 128); c.lineTo(322, 70); c.closePath(); c.fill();
    circle(c, 420, 120, 9, '#eaf7ff');
  }
  // moon (difference: moon phase)
  circle(c, 74, 64, 30, '#f4ecd8');
  if (twin) circle(c, 90, 56, 25, '#1b2656');
  circle(c, 64, 74, 6, '#ddd2b8');
  // snowy hills
  ellipse(c, 60, 268, 180, 48, '#f4f9ff'); ellipse(c, 470, 276, 170, 52, '#eaf3fd');
  // observatory dome + tower
  rrect(c, 196, 216, 128, 118, 8, '#8d99c9');
  rrect(c, 196, 216, 128, 16, 8, '#7785b8');
  for (let y = 248; y < 326; y += 26) line(c, 200, y, 320, y, 'rgba(60,70,120,.35)', 3);
  c.fillStyle = '#3d4a85'; c.beginPath(); c.arc(260, 218, 74, Math.PI, 0); c.fill();
  c.fillStyle = '#f4f9ff'; c.beginPath(); c.arc(260, 218, 74, Math.PI * 1.08, Math.PI * 1.62); c.lineTo(260, 218); c.fill();
  // dome slit + telescope (difference: telescope colour)
  rrect(c, 288, 152, 30, 66, 12, '#141c44');
  c.save(); c.translate(300, 196); c.rotate(-.62);
  rrect(c, -13, -86, 26, 92, 10, twin ? '#e63950' : '#ffb340');
  rrect(c, -16, -96, 32, 18, 6, '#33475b'); rrect(c, -8, 2, 16, 22, 5, '#33475b');
  c.restore();
  circle(c, 260, 140, 7, '#ffd166'); line(c, 260, 147, 260, 158, '#33475b', 4);
  // door with wreath (difference: wreath bow)
  rrect(c, 238, 272, 44, 62, 18, '#5b3a1e'); circle(c, 272, 306, 4, '#ffd166');
  c.strokeStyle = '#1e6b4a'; c.lineWidth = 9; c.beginPath(); c.arc(260, 292, 14, 0, 7); c.stroke();
  circle(c, 250, 282, 3.5, '#e63950'); circle(c, 270, 282, 3.5, '#e63950'); circle(c, 260, 306, 3.5, '#e63950');
  if (!twin) { tri(c, 260, 308, 248, 300, 248, 316, '#ff5d73'); tri(c, 260, 308, 272, 300, 272, 316, '#ff5d73'); }
  // windows (difference: window light)
  windowPane(c, 212, 244, 20, 24, true);
  windowPane(c, 290, 244, 20, 24, !twin);
  // pines with ornaments (difference: ornaments)
  pine(c, 96, 330, 1.25, '#17573c'); pine(c, 150, 344, .95, '#1e6b4a'); pine(c, 424, 336, 1.15, '#17573c'); pine(c, 472, 350, .85, '#1e6b4a');
  ellipse(c, 96, 262, 20, 8, '#f4f9ff'); ellipse(c, 424, 270, 18, 7, '#f4f9ff');
  const orn = (x, y, col) => circle(c, x, y, 5.5, col);
  orn(84, 300, '#ff5d73'); orn(108, 316, '#ffd166'); orn(96, 282, '#59c2ff');
  if (!twin) { orn(412, 306, '#ff5d73'); orn(436, 322, '#ffd166'); orn(424, 288, '#c77dff'); }
  star(c, 96, 224, 10, '#ffd166'); star(c, 424, 232, 9, '#ffd166');
  // snowman (difference: scarf colour)
  circle(c, 368, 340, 30, '#ffffff'); circle(c, 368, 296, 21, '#ffffff');
  circle(c, 361, 292, 3, '#241a2e'); circle(c, 375, 292, 3, '#241a2e');
  tri(c, 368, 296, 368, 303, 390, 300, '#ff9046');
  rrect(c, 346, 310, 44, 11, 5, twin ? '#59c2ff' : '#e63950');
  rrect(c, 378, 318, 12, 26, 5, twin ? '#59c2ff' : '#e63950');
  circle(c, 368, 334, 3.5, '#241a2e'); circle(c, 368, 350, 3.5, '#241a2e');
  line(c, 342, 330, 314, 308, '#6b4423', 5); line(c, 394, 330, 420, 312, '#6b4423', 5);
  rrect(c, 348, 264, 40, 8, 4, '#241a2e'); rrect(c, 356, 240, 24, 26, 4, '#241a2e');
  rrect(c, 356, 258, 24, 7, 3, '#e63950');
  // sled + lantern + footprints
  line(c, 52, 368, 118, 368, '#c75146', 6); line(c, 64, 368, 64, 356, '#8a3b32', 5); line(c, 106, 368, 106, 356, '#8a3b32', 5);
  rrect(c, 56, 348, 58, 9, 4, '#a9713d');
  rrect(c, 452, 356, 20, 26, 5, '#33475b'); rrect(c, 456, 361, 12, 15, 4, '#ffd166');
  circle(c, 462, 369, 24, 'rgba(255,209,102,.22)');
  c.fillStyle = 'rgba(140,170,210,.55)';
  for (const [x, y] of [[220, 356], [240, 366], [262, 358], [284, 368], [306, 360]]) ellipse(c, x, y, 8, 4.5, 'rgba(140,170,210,.55)', .4);
  // falling snow
  c.fillStyle = 'rgba(255,255,255,.85)';
  const flakes = [[30, 110], [140, 96], [300, 120], [380, 170], [500, 210], [180, 210], [40, 230], [340, 230], [120, 40], [440, 60]];
  for (const [x, y] of flakes) circle(c, x, y, 3.2, 'rgba(255,255,255,.85)');
}

export const CHAPTERS = [
  {
    id: 'harbor', name: 'Lantern Harbor', sub: 'Dawn over the little boats', seconds: 150, paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 74, y: 62, r: 44, label: 'the sun became a moon' },
      { id: 'gull', x: 170, y: 118, r: 30, label: 'a gull flew away' },
      { id: 'stripes', x: 431, y: 186, r: 42, label: 'the lighthouse changed its stripes' },
      { id: 'flag', x: 145, y: 155, r: 30, label: 'the house flag changed colour' },
      { id: 'window', x: 122, y: 226, r: 30, label: 'a window lit up' },
      { id: 'barrels', x: 238, y: 248, r: 34, label: 'an extra barrel appeared' },
      { id: 'sail', x: 178, y: 264, r: 40, label: 'the sail lost its stripe' },
      { id: 'starfish', x: 22, y: 248, r: 30, label: 'the starfish changed colour' },
    ],
  },
  {
    id: 'bakery', name: 'Clockwork Bakery', sub: 'Warm bread, sneaky details', seconds: 150, paint: paintBakery,
    diffs: [
      { id: 'bunting', x: 317, y: 57, r: 34, label: 'one bunting flag turned green' },
      { id: 'awning', x: 98, y: 80, r: 34, label: 'an awning stripe changed colour' },
      { id: 'clock', x: 416, y: 104, r: 46, label: 'the clock tells a different time' },
      { id: 'jar', x: 296, y: 130, r: 34, label: 'a jam jar changed flavour' },
      { id: 'pretzel', x: 472, y: 244, r: 34, label: 'a pretzel went missing' },
      { id: 'cherry', x: 260, y: 172, r: 34, label: 'the top cupcake lost its cherry' },
      { id: 'cat', x: 480, y: 302, r: 40, label: 'the cat lost its stripes' },
    ],
  },
  {
    id: 'garden', name: 'Moon Garden', sub: 'Fireflies and quiet changes', seconds: 165, paint: paintGarden,
    diffs: [
      { id: 'crater', x: 452, y: 48, r: 30, label: 'a moon crater vanished' },
      { id: 'lantern', x: 140, y: 194, r: 34, label: 'a lantern went dark' },
      { id: 'butterfly', x: 247, y: 156, r: 42, label: 'the butterfly changed its wings' },
      { id: 'bee', x: 330, y: 196, r: 34, label: 'the bee lost its stripes' },
      { id: 'mushroom', x: 392, y: 308, r: 40, label: 'the big mushroom lost its spots' },
      { id: 'frog', x: 388, y: 346, r: 36, label: 'the frog hopped away' },
      { id: 'flower', x: 96, y: 344, r: 34, label: 'a flower changed colour' },
      { id: 'stone', x: 258, y: 366, r: 34, label: 'a stepping stone sank' },
    ],
  },
  {
    id: 'market', name: 'Balloon Market', sub: 'Fair day, high above the stalls', seconds: 150, paint: paintMarket,
    diffs: [
      { id: 'cloud', x: 300, y: 40, r: 44, label: 'a cloud drifted off' },
      { id: 'balloon', x: 128, y: 104, r: 58, label: 'the big balloon changed colour' },
      { id: 'passenger', x: 392, y: 138, r: 38, label: 'the small balloon swapped passenger for flag' },
      { id: 'kite', x: 280, y: 216, r: 32, label: 'a kite-tail bow came undone' },
      { id: 'banner', x: 208, y: 279, r: 30, label: 'the banner star became a dot' },
      { id: 'fruit', x: 68, y: 308, r: 42, label: 'the oranges became apples' },
      { id: 'flag', x: 184, y: 277, r: 32, label: 'the pole flag changed colour' },
    ],
  },
  {
    id: 'observatory', name: 'Snowy Observatory', sub: 'Cold air, sharp eyes', seconds: 180, paint: paintObservatory,
    diffs: [
      { id: 'moon', x: 74, y: 64, r: 40, label: 'the moon changed phase' },
      { id: 'constellation', x: 150, y: 182, r: 34, label: 'a constellation star went out' },
      { id: 'comet', x: 400, y: 104, r: 48, label: 'the comet disappeared' },
      { id: 'telescope', x: 328, y: 164, r: 44, label: 'the telescope changed colour' },
      { id: 'window', x: 300, y: 256, r: 34, label: 'a tower window went dark' },
      { id: 'wreath', x: 260, y: 300, r: 36, label: 'the wreath lost its bow' },
      { id: 'ornaments', x: 424, y: 306, r: 44, label: 'the pine lost its ornaments' },
      { id: 'scarf', x: 368, y: 318, r: 40, label: 'the snowman changed scarves' },
    ],
  },
];
