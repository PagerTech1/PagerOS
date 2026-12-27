// Memory Match: arrows move, ENTER flips. Find all the pairs.
var COLS = 4, ROWS = 4, cards, open, cur, moves, found, wait;
var LOOK = ["A", "B", "C", "D", "E", "F", "G", "H"];
var TINT = [RED, GREEN, CYAN, YELLOW, MAGENTA, WHITE, color(255, 140, 0), color(90, 150, 255)];
function reset() {
  var v = [], i;
  for (i = 0; i < 16; i++) v.push(i >> 1);
  for (i = 15; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = v[i]; v[i] = v[j]; v[j] = t; }
  cards = [];
  for (i = 0; i < 16; i++) cards.push({ v: v[i], up: false });
  open = []; cur = 0; moves = 0; found = 0; wait = 0;
}
function setup() { reset(); }
function loop() {
  if (wait && millis() > wait) { cards[open[0]].up = cards[open[1]].up = false; open = []; wait = 0; }
  if (pressed("left")) cur = (cur + 15) % 16;
  if (pressed("right")) cur = (cur + 1) % 16;
  if (pressed("up")) cur = (cur + 12) % 16;
  if (pressed("down")) cur = (cur + 4) % 16;
  if (pressed("ok")) {
    if (found === 8) reset();
    else if (!wait && !cards[cur].up) {
      cards[cur].up = true; open.push(cur); beep(1000, 20);
      if (open.length === 2) {
        moves++;
        if (cards[open[0]].v === cards[open[1]].v) { found++; open = []; beep(1800, 80); }
        else wait = millis() + 800;
      }
    }
  }
  var w = Math.floor((WIDTH - 8) / COLS), h = Math.floor((HEIGHT - 14) / ROWS);
  clear(BLACK);
  text(found === 8 ? "Solved in " + moves + " - ENTER" : "Moves " + moves, 4, 2, WHITE, 1);
  for (var i = 0; i < 16; i++) {
    var x = 4 + (i % COLS) * w, y = 12 + Math.floor(i / COLS) * h, c = cards[i];
    fillRect(x + 1, y + 1, w - 3, h - 3, c.up ? color(40, 40, 85) : color(0, 70, 170));
    if (c.up) text(LOOK[c.v], x + w / 2 - 6, y + h / 2 - 8, TINT[c.v], 2);
    if (i === cur) drawRect(x, y, w - 1, h - 1, WHITE);
  }
}
