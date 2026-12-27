// Cave Flyer: tap ENTER or space to flap through the gaps.
var y, v, walls, score, dead, started, best = load();
var GAP = 48;
function newWall(x) { walls.push({ x: x, g: 14 + Math.random() * (HEIGHT - GAP - 28), passed: false }); }
function reset() { y = HEIGHT / 2; v = 0; score = 0; dead = false; started = false; walls = []; newWall(WIDTH); newWall(WIDTH + 100); }
function setup() { reset(); }
function loop() {
  var tap = pressed("ok") || pressed("space");
  if (dead) { if (tap) reset(); }
  else {
    if (tap) { v = -3; started = true; beep(1200, 15); }
    if (started) {
      v += 0.25; y += v;
      for (var i = 0; i < walls.length; i++) {
        var w = walls[i]; w.x -= 2;
        if (w.x < 34 && w.x + 16 > 24 && (y - 4 < w.g || y + 4 > w.g + GAP)) dead = true;
        if (!w.passed && w.x + 16 < 24) { w.passed = true; score++; beep(1800, 30); }
      }
      if (walls[0].x < -16) { walls.shift(); newWall(walls[walls.length - 1].x + 100); }
      if (y > HEIGHT - 4 || y < 4) dead = true;
      if (dead) { beep(200, 300); if (score > best) { best = score; save(best); } }
    }
  }
  clear(BLACK);
  for (var j = 0; j < walls.length; j++) {
    var p = walls[j];
    fillRect(p.x, 0, 16, p.g, GREEN);
    fillRect(p.x, p.g + GAP, 16, HEIGHT - p.g - GAP, GREEN);
  }
  fillCircle(29, y, 4, YELLOW);
  text("Score " + score + "  Best " + best, 2, 2, WHITE, 1);
  if (!started) text("ENTER to flap", WIDTH / 2 - 39, HEIGHT / 2 + 16, CYAN, 1);
  if (dead) text("CRASH - ENTER", WIDTH / 2 - 39, HEIGHT / 2, RED, 1);
}
