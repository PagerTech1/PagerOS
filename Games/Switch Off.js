// Switch Off: ENTER toggles a light and its neighbours. Turn them all off.
var N = 5, g, cur, moves, level = load() || 1;
function flip(i) {
  var x = i % N, y = Math.floor(i / N);
  g[i] = !g[i];
  if (x > 0) g[i - 1] = !g[i - 1];
  if (x < N - 1) g[i + 1] = !g[i + 1];
  if (y > 0) g[i - N] = !g[i - N];
  if (y < N - 1) g[i + N] = !g[i + N];
}
function solved() { return g.indexOf(true) < 0; }
function reset() {
  g = []; for (var i = 0; i < N * N; i++) g.push(false);
  // built from real presses, so every puzzle can be solved
  while (solved()) for (var k = 0; k < level + 2; k++) flip(Math.floor(Math.random() * N * N));
  cur = 12; moves = 0;
}
function setup() { reset(); }
function loop() {
  if (pressed("left")) cur = (cur + 24) % 25;
  if (pressed("right")) cur = (cur + 1) % 25;
  if (pressed("up")) cur = (cur + 20) % 25;
  if (pressed("down")) cur = (cur + 5) % 25;
  if (pressed("ok")) {
    if (solved()) { level++; save(level); reset(); }
    else { flip(cur); moves++; beep(solved() ? 2000 : 900, solved() ? 200 : 20); }
  }
  var s = Math.floor((Math.min(WIDTH, HEIGHT) - 16) / N), ox = Math.floor((WIDTH - N * s) / 2), oy = 14;
  clear(BLACK);
  text(solved() ? "Solved! ENTER" : "Level " + level + "  Moves " + moves, 2, 2, WHITE, 1);
  for (var i = 0; i < 25; i++) {
    var x = ox + (i % N) * s, y = oy + Math.floor(i / N) * s;
    fillRect(x + 1, y + 1, s - 2, s - 2, g[i] ? YELLOW : color(50, 50, 80));
    if (i === cur) { drawRect(x, y, s, s, WHITE); drawRect(x + 1, y + 1, s - 2, s - 2, RED); }
  }
}
