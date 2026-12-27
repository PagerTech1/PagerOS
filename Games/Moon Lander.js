// Moon Lander: ; or space fires the engine, , and / steer. Land gently on the pad.
var x, y, vx, vy, fuel, state, pad, score = 0, best = load();
var PW = 34;
function reset() {
  x = 20 + Math.random() * (WIDTH - 40); y = 16; vx = Math.random() - 0.5; vy = 0;
  fuel = 100; state = 0; pad = 6 + Math.random() * (WIDTH - PW - 12);
}
function setup() { reset(); }
function loop() {
  var thrust = false;
  if (!state) {
    if ((key("up") || key("space")) && fuel > 0) { vy -= 0.09; fuel -= 0.6; thrust = true; }
    if (key("left") && fuel > 0) { vx -= 0.03; fuel -= 0.15; }
    if (key("right") && fuel > 0) { vx += 0.03; fuel -= 0.15; }
    vy += 0.035; x += vx; y += vy;
    if (x < 5) { x = 5; vx = 0; }
    if (x > WIDTH - 5) { x = WIDTH - 5; vx = 0; }
    if (y < 14) { y = 14; vy = 0; }
    if (y >= HEIGHT - 12) {
      y = HEIGHT - 12;
      var soft = vy < 1 && Math.abs(vx) < 0.6 && x > pad && x < pad + PW;
      state = soft ? 1 : 2;
      if (soft) { score++; beep(1800, 300); if (score > best) { best = score; save(best); } }
      else { score = 0; beep(150, 500); }
    }
  } else if (pressed("ok")) reset();
  clear(BLACK);
  fillRect(0, HEIGHT - 6, WIDTH, 6, GREY);
  fillRect(pad, HEIGHT - 7, PW, 3, GREEN);
  fillCircle(x, y, 4, state === 2 ? RED : WHITE);
  line(x - 4, y + 3, x - 6, y + 6, WHITE); line(x + 4, y + 3, x + 6, y + 6, WHITE);
  if (thrust) fillRect(x - 2, y + 5, 5, 6, color(255, 140, 0));
  text("Fuel " + Math.max(0, Math.round(fuel)) + "  Speed " + vy.toFixed(1), 2, 2, vy < 1 ? GREEN : RED, 1);
  text("Landings " + score + "  Best " + best, 2, 12, WHITE, 1);
  if (state) text(state === 1 ? "LANDED! ENTER" : "CRASHED - ENTER", WIDTH / 2 - 45, HEIGHT / 2, YELLOW, 1);
}
