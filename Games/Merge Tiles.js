// Merge Tiles: arrows slide. Equal tiles join. Reach 2048.
var N = 4, b, score, dead, best = load();
function add() {
  var free = [];
  for (var i = 0; i < 16; i++) if (!b[i]) free.push(i);
  if (free.length) b[free[Math.floor(Math.random() * free.length)]] = Math.random() < 0.9 ? 2 : 4;
}
function reset() { b = []; for (var i = 0; i < 16; i++) b.push(0); score = 0; dead = false; add(); add(); }
function setup() { reset(); }
// indexes of line k, ordered from the side the tiles move toward
function line(dir, k) {
  var a = [];
  for (var i = 0; i < N; i++)
    a.push(dir === 0 ? k * N + i : dir === 1 ? k * N + N - 1 - i : dir === 2 ? i * N + k : (N - 1 - i) * N + k);
  return a;
}
function slide(dir, apply) {
  var moved = false;
  for (var k = 0; k < N; k++) {
    var idx = line(dir, k), v = [], out = [], i;
    for (i = 0; i < N; i++) if (b[idx[i]]) v.push(b[idx[i]]);
    for (i = 0; i < v.length; i++) {
      if (v[i] === v[i + 1]) { out.push(v[i] * 2); if (apply) score += v[i] * 2; i++; }
      else out.push(v[i]);
    }
    for (i = 0; i < N; i++) {
      var n = out[i] || 0;
      if (n !== b[idx[i]]) { moved = true; if (apply) b[idx[i]] = n; }
    }
  }
  return moved;
}
function loop() {
  var keys = ["left", "right", "up", "down"];
  if (dead) { if (pressed("ok")) reset(); }
  else for (var d = 0; d < 4; d++)
    if (pressed(keys[d]) && slide(d, true)) {
      add(); beep(800, 15);
      if (score > best) { best = score; save(best); }
      if (!slide(0, false) && !slide(1, false) && !slide(2, false) && !slide(3, false)) dead = true;
      break;
    }
  var s = Math.floor((Math.min(WIDTH, HEIGHT) - 4) / N), side = WIDTH > HEIGHT;
  var ox = 2, oy = side ? 2 : 40;
  clear(BLACK);
  for (var i = 0; i < 16; i++) {
    var x = ox + (i % N) * s, y = oy + Math.floor(i / N) * s, v = b[i];
    var p = v ? Math.round(Math.log(v) / Math.LN2) : 0;
    fillRect(x + 1, y + 1, s - 2, s - 2, v ? color(250, Math.max(40, 230 - p * 20), Math.max(0, 160 - p * 25)) : color(50, 50, 80));
    if (v) text(v, x + s / 2 - String(v).length * 3, y + s / 2 - 3, BLACK, 1);
  }
  var tx = side ? N * s + 10 : 4, ty = side ? 20 : 4;
  text("Score " + score, tx, ty, WHITE, 1);
  text("Best " + best, tx, ty + 12, WHITE, 1);
  if (dead) text("Stuck! ENTER", tx, ty + 24, YELLOW, 1);
}
