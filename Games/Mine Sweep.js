// Mine Sweep: arrows move, ENTER digs, F flags.
var S = 13, COLS, ROWS, MINES, grid, cx, cy, state, left, first;
function reset() {
  grid = [];
  for (var i = 0; i < COLS * ROWS; i++) grid.push({ mine: false, open: false, flag: false, n: 0 });
  cx = COLS >> 1; cy = ROWS >> 1; state = 0; first = true; left = COLS * ROWS - MINES;
}
function setup() { COLS = Math.floor(WIDTH / S); ROWS = Math.floor((HEIGHT - 11) / S); MINES = Math.floor(COLS * ROWS * 0.14); reset(); }
function around(i, fn) {
  var x = i % COLS, y = Math.floor(i / COLS);
  for (var dy = -1; dy <= 1; dy++)
    for (var dx = -1; dx <= 1; dx++) {
      var a = x + dx, b = y + dy;
      if ((dx || dy) && a >= 0 && b >= 0 && a < COLS && b < ROWS) fn(b * COLS + a);
    }
}
function lay(safe) {
  var keep = [safe], n = 0;
  around(safe, function (j) { keep.push(j); });
  while (n < MINES) {
    var i = Math.floor(Math.random() * grid.length);
    if (!grid[i].mine && keep.indexOf(i) < 0) { grid[i].mine = true; n++; around(i, function (j) { grid[j].n++; }); }
  }
}
function dig(start) {
  var todo = [start];
  while (todo.length) {
    var i = todo.pop(), c = grid[i];
    if (c.open || c.flag) continue;
    c.open = true;
    if (c.mine) { state = 2; beep(150, 400); return; }
    left--;
    if (c.n === 0) around(i, function (j) { if (!grid[j].open) todo.push(j); });
  }
  if (left === 0) { state = 1; beep(2000, 300); }
}
function loop() {
  if (pressed("left")) cx = (cx + COLS - 1) % COLS;
  if (pressed("right")) cx = (cx + 1) % COLS;
  if (pressed("up")) cy = (cy + ROWS - 1) % ROWS;
  if (pressed("down")) cy = (cy + 1) % ROWS;
  var here = cy * COLS + cx;
  if (state) { if (pressed("ok")) reset(); }
  else {
    if (pressed("f") && !grid[here].open) grid[here].flag = !grid[here].flag;
    if (pressed("ok") && !grid[here].flag) { if (first) { lay(here); first = false; } dig(here); beep(900, 10); }
  }
  clear(BLACK);
  text(state === 1 ? "CLEARED! ENTER" : state === 2 ? "BOOM! ENTER" : "Mines " + MINES + "  F flag", 2, 2, state === 2 ? RED : WHITE, 1);
  var ox = Math.floor((WIDTH - COLS * S) / 2);
  var tint = [BLACK, CYAN, GREEN, RED, MAGENTA, YELLOW, WHITE, WHITE, WHITE];
  for (var i = 0; i < grid.length; i++) {
    var x = ox + (i % COLS) * S, y = 11 + Math.floor(i / COLS) * S, c = grid[i];
    var shown = c.open || (state === 2 && c.mine);
    fillRect(x, y, S - 1, S - 1, shown ? color(40, 40, 40) : color(110, 110, 170));
    if (shown && c.mine) fillCircle(x + 6, y + 6, 4, RED);
    else if (c.open && c.n) text(c.n, x + 4, y + 3, tint[c.n], 1);
    else if (c.flag) { fillRect(x + 4, y + 2, 1, 9, WHITE); fillRect(x + 5, y + 2, 5, 4, RED); }
  }
  drawRect(ox + cx * S, 11 + cy * S, S - 1, S - 1, YELLOW);
}
