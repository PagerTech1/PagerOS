// Paddle Duel: ; and . move. First to 7 wins.
var PH = 24, me, cpu, x, y, vx, vy, mine, theirs;
function serve(d) { x = WIDTH / 2; y = HEIGHT / 2; vx = 2.6 * d; vy = Math.random() * 3 - 1.5; }
function reset() { me = cpu = (HEIGHT - PH) / 2; mine = theirs = 0; serve(1); }
function setup() { reset(); }
function loop() {
  var over = mine === 7 || theirs === 7;
  if (over) { if (pressed("ok")) reset(); }
  else {
    if (key("up")) me = Math.max(0, me - 4);
    if (key("down")) me = Math.min(HEIGHT - PH, me + 4);
    cpu += Math.max(-2.2, Math.min(2.2, y - cpu - PH / 2));
    cpu = Math.max(0, Math.min(HEIGHT - PH, cpu));
    x += vx; y += vy;
    if (y < 2) { y = 2; vy = -vy; }
    if (y > HEIGHT - 3) { y = HEIGHT - 3; vy = -vy; }
    if (vx < 0 && x < 9 && x > 3 && y >= me - 2 && y <= me + PH + 2) { vx = Math.min(5, -vx + 0.2); vy = (y - me - PH / 2) / 5; beep(900, 20); }
    if (vx > 0 && x > WIDTH - 10 && x < WIDTH - 4 && y >= cpu - 2 && y <= cpu + PH + 2) { vx = Math.max(-5, -vx - 0.2); vy = (y - cpu - PH / 2) / 5; beep(700, 20); }
    if (x < 0) { theirs++; beep(200, 200); serve(1); }
    if (x > WIDTH) { mine++; beep(1500, 100); serve(-1); }
  }
  clear(BLACK);
  for (var i = 2; i < HEIGHT; i += 10) fillRect(WIDTH / 2, i, 1, 5, GREY);
  text(mine, WIDTH / 2 - 22, 4, GREEN, 2);
  text(theirs, WIDTH / 2 + 12, 4, RED, 2);
  fillRect(3, me, 4, PH, GREEN);
  fillRect(WIDTH - 7, cpu, 4, PH, RED);
  fillCircle(x, y, 2, WHITE);
  if (over) text(mine === 7 ? "YOU WIN - ENTER" : "CPU WINS - ENTER", WIDTH / 2 - 48, HEIGHT / 2, YELLOW, 1);
}
