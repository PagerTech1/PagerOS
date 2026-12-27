// Fruit Catch: , and / move the basket. Catch fruit, avoid bombs.
var me, items, score, lives, best = load();
function reset() { me = WIDTH / 2; items = []; score = 0; lives = 3; }
function setup() { reset(); }
function loop() {
  var i;
  if (lives > 0) {
    if (key("left")) me = Math.max(12, me - 5);
    if (key("right")) me = Math.min(WIDTH - 12, me + 5);
    if (items.length === 0 || (items[items.length - 1].y > 34 && Math.random() < 0.08))
      items.push({ x: 8 + Math.random() * (WIDTH - 16), y: 8, bomb: Math.random() < 0.2, v: 1.2 + Math.min(score / 40, 2) });
    for (i = items.length - 1; i >= 0; i--) {
      var t = items[i]; t.y += t.v;
      if (t.y > HEIGHT - 14 && t.y < HEIGHT - 6 && Math.abs(t.x - me) < 15) {
        items.splice(i, 1);
        if (t.bomb) { lives--; beep(150, 250); } else { score++; beep(1600, 25); }
      } else if (t.y > HEIGHT) {
        items.splice(i, 1);
        if (!t.bomb) { lives--; beep(300, 100); }
      }
    }
    if (lives <= 0 && score > best) { best = score; save(best); }
  } else if (pressed("ok")) reset();
  clear(BLACK);
  for (i = 0; i < items.length; i++) {
    var f = items[i];
    fillCircle(f.x, f.y, 5, f.bomb ? GREY : RED);
    fillRect(f.x, f.y - 8, 2, 4, f.bomb ? YELLOW : GREEN);
  }
  fillRect(me - 12, HEIGHT - 10, 25, 3, YELLOW);
  fillRect(me - 12, HEIGHT - 16, 3, 9, YELLOW); fillRect(me + 10, HEIGHT - 16, 3, 9, YELLOW);
  text("Score " + score + "  Lives " + Math.max(lives, 0) + "  Best " + best, 2, 2, WHITE, 1);
  if (lives <= 0) text("GAME OVER - ENTER", WIDTH / 2 - 51, HEIGHT / 2, YELLOW, 1);
}
