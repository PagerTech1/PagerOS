// Road Racer: , and / change lane. Dodge the traffic.
var LANES = 3, LW = 30, left, lane, cars, score, dist, dead, best = load();
function reset() { lane = 1; cars = []; score = 0; dist = 0; dead = false; }
function setup() { left = (WIDTH - LANES * LW) / 2; reset(); }
function car(x, y, c) {
  fillRect(x - 8, y, 16, 24, c); fillRect(x - 5, y + 5, 10, 6, BLACK);
  fillRect(x - 10, y + 3, 2, 5, GREY); fillRect(x + 8, y + 3, 2, 5, GREY);
  fillRect(x - 10, y + 17, 2, 5, GREY); fillRect(x + 8, y + 17, 2, 5, GREY);
}
function loop() {
  var speed = 2.5 + Math.min(score / 12, 4), i;
  if (!dead) {
    if (pressed("left")) lane = Math.max(0, lane - 1);
    if (pressed("right")) lane = Math.min(LANES - 1, lane + 1);
    dist += speed;
    if (cars.length === 0 || cars[cars.length - 1].y > 62) cars.push({ lane: Math.floor(Math.random() * LANES), y: -26 });
    for (i = cars.length - 1; i >= 0; i--) {
      var c = cars[i]; c.y += speed;
      if (c.lane === lane && c.y + 24 > HEIGHT - 28 && c.y < HEIGHT - 4) {
        dead = true; beep(150, 400);
        if (score > best) { best = score; save(best); }
      }
      if (c.y > HEIGHT) { cars.splice(i, 1); score++; beep(1000, 15); }
    }
  } else if (pressed("ok")) reset();
  clear(color(0, 90, 0));
  fillRect(left, 0, LANES * LW, HEIGHT, color(60, 60, 60));
  for (var l = 1; l < LANES; l++)
    for (var y = (dist % 20) - 20; y < HEIGHT; y += 20) fillRect(left + l * LW, y, 2, 10, WHITE);
  for (i = 0; i < cars.length; i++) car(left + cars[i].lane * LW + LW / 2, cars[i].y, RED);
  car(left + lane * LW + LW / 2, HEIGHT - 28, CYAN);
  text("Score " + score, 2, 2, WHITE, 1);
  text("Best " + best, 2, 12, WHITE, 1);
  if (dead) { fillRect(WIDTH / 2 - 45, HEIGHT / 2 - 4, 90, 16, BLACK); text("CRASH - ENTER", WIDTH / 2 - 39, HEIGHT / 2, YELLOW, 1); }
}
