// Echo Pads: watch the pattern, then repeat it with the arrows.
var seq, pos, mode, t, lit, best = load();
var NAMES = ["up", "right", "down", "left"], TONE = [880, 660, 440, 550];
var ON = [GREEN, RED, YELLOW, color(80, 150, 255)];
var OFF = [color(0, 70, 0), color(90, 0, 0), color(90, 90, 0), color(0, 0, 90)];
function grow() { seq.push(Math.floor(Math.random() * 4)); pos = 0; mode = "show"; t = millis() + 600; lit = -1; }
function setup() { seq = []; mode = "start"; lit = -1; }
function loop() {
  var now = millis();
  if (mode === "start" || mode === "over") { lit = -1; if (pressed("ok")) { seq = []; grow(); } }
  else if (mode === "show" && now >= t) {
    if (lit >= 0) { lit = -1; t = now + 150; }
    else if (pos < seq.length) { lit = seq[pos++]; beep(TONE[lit], 250); t = now + 350; }
    else { mode = "play"; pos = 0; }
  } else if (mode === "play") {
    if (lit >= 0 && now >= t) lit = -1;
    for (var d = 0; d < 4; d++)
      if (pressed(NAMES[d])) {
        lit = d; t = now + 200; beep(TONE[d], 150);
        if (d !== seq[pos]) { mode = "over"; beep(150, 500); }
        else if (++pos === seq.length) { if (seq.length > best) { best = seq.length; save(best); } grow(); t = now + 800; lit = d; }
        break;
      }
  }
  var cx = WIDTH / 2, cy = HEIGHT / 2 + 5, r = 17, off = 34;
  var px = [0, off, 0, -off], py = [-off, 0, off, 0];
  clear(BLACK);
  text("Round " + seq.length + "  Best " + best, 2, 2, WHITE, 1);
  for (var i = 0; i < 4; i++) fillCircle(cx + px[i], cy + py[i], r, lit === i ? ON[i] : OFF[i]);
  if (mode === "start") text("ENTER", cx - 15, cy - 3, WHITE, 1);
  if (mode === "over") text("WRONG", cx - 15, cy - 3, RED, 1);
}
