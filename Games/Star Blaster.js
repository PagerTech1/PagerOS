// Star Blaster: , and / move, ENTER or space shoots.
var me, shots, foes, stars, score, lives, cool, best = load();
function reset() { me = WIDTH / 2; shots = []; foes = []; score = 0; lives = 3; cool = 0; }
function setup() {
  stars = [];
  for (var i = 0; i < 30; i++) stars.push({ x: Math.random() * WIDTH, y: Math.random() * HEIGHT, v: 0.3 + Math.random() });
  reset();
}
function loop() {
  var i, j;
  clear(BLACK);
  for (i = 0; i < stars.length; i++) {
    var s = stars[i]; s.y = (s.y + s.v) % HEIGHT; fillRect(s.x, s.y, 1, 1, GREY);
  }
  if (lives > 0) {
    if (key("left")) me = Math.max(6, me - 4);
    if (key("right")) me = Math.min(WIDTH - 7, me + 4);
    if (cool > 0) cool--;
    if ((key("ok") || key("space")) && cool === 0) { shots.push({ x: me, y: HEIGHT - 14 }); cool = 7; beep(2200, 10); }
    if (Math.random() < 0.035 + Math.min(score / 4000, 0.05))
      foes.push({ x: 8 + Math.random() * (WIDTH - 16), y: -6, v: 0.7 + Math.random() + score / 1000 });
    for (i = shots.length - 1; i >= 0; i--) { shots[i].y -= 5; if (shots[i].y < 0) shots.splice(i, 1); }
    for (i = foes.length - 1; i >= 0; i--) {
      var f = foes[i]; f.y += f.v;
      var hit = false;
      for (j = shots.length - 1; j >= 0; j--)
        if (Math.abs(shots[j].x - f.x) < 7 && Math.abs(shots[j].y - f.y) < 7) { shots.splice(j, 1); hit = true; break; }
      if (hit) { foes.splice(i, 1); score += 10; beep(600, 30); }
      else if (f.y > HEIGHT - 8) {
        foes.splice(i, 1); lives--; beep(200, 200);
        if (lives === 0 && score > best) { best = score; save(best); }
      }
    }
  } else if (pressed("ok")) reset();
  for (i = 0; i < shots.length; i++) fillRect(shots[i].x, shots[i].y, 2, 5, YELLOW);
  for (i = 0; i < foes.length; i++) {
    var e = foes[i];
    fillCircle(e.x, e.y, 5, MAGENTA); fillRect(e.x - 3, e.y - 1, 2, 2, BLACK); fillRect(e.x + 2, e.y - 1, 2, 2, BLACK);
  }
  fillRect(me - 6, HEIGHT - 7, 13, 5, CYAN); fillRect(me - 1, HEIGHT - 12, 3, 5, CYAN);
  text("Score " + score + "  Lives " + lives + "  Best " + best, 2, 2, WHITE, 1);
  if (lives <= 0) text("GAME OVER - ENTER", WIDTH / 2 - 51, HEIGHT / 2, RED, 1);
}
