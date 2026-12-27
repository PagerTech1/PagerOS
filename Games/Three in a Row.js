// Three in a Row: arrows move, ENTER places. You are X.
var b, cur, over, wins = load();
var LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function reset() { b = ["","","","","","","","",""]; cur = 4; over = ""; }
function setup() { reset(); }
function winner() {
  for (var i = 0; i < 8; i++) { var l = LINES[i]; if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return b[l[0]]; }
  return b.indexOf("") < 0 ? "-" : "";
}
function finish(who) {
  var free = [], i;
  for (i = 0; i < 9; i++) if (!b[i]) free.push(i);
  for (var k = 0; k < free.length; k++) { b[free[k]] = who; var w = winner(); b[free[k]] = ""; if (w === who) return free[k]; }
  return -1;
}
function cpu() {
  var m = finish("O");
  if (m < 0) m = finish("X");
  if (m < 0 && !b[4] && Math.random() < 0.8) m = 4;
  while (m < 0 || b[m]) m = Math.floor(Math.random() * 9);
  b[m] = "O";
}
function loop() {
  if (pressed("left")) cur = (cur + 8) % 9;
  if (pressed("right")) cur = (cur + 1) % 9;
  if (pressed("up")) cur = (cur + 6) % 9;
  if (pressed("down")) cur = (cur + 3) % 9;
  if (pressed("ok")) {
    if (over) reset();
    else if (!b[cur]) {
      b[cur] = "X"; beep(1200, 20);
      over = winner();
      if (!over) { cpu(); over = winner(); }
      if (over === "X") { wins++; save(wins); beep(2000, 200); }
    }
  }
  var s = Math.floor((Math.min(WIDTH, HEIGHT) - 16) / 3), ox = Math.floor((WIDTH - 3 * s) / 2), oy = 14;
  clear(BLACK);
  text(over === "X" ? "You win! ENTER" : over === "O" ? "CPU wins - ENTER" : over ? "Draw - ENTER" : "Wins " + wins, 2, 2, WHITE, 1);
  for (var k = 1; k < 3; k++) { fillRect(ox + k * s - 1, oy, 2, 3 * s, GREY); fillRect(ox, oy + k * s - 1, 3 * s, 2, GREY); }
  for (var i = 0; i < 9; i++) {
    var x = ox + (i % 3) * s, y = oy + Math.floor(i / 3) * s;
    if (b[i]) text(b[i], x + s / 2 - 8, y + s / 2 - 11, b[i] === "X" ? CYAN : RED, 3);
    if (i === cur && !over) drawRect(x + 3, y + 3, s - 6, s - 6, YELLOW);
  }
}
