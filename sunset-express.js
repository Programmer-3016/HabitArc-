const { PI, sin, cos, floor, round } = Math,
  cl = (x) => Math.min(1, Math.max(0, x)),
  ink = '#19162a';
// p is the distance along the bridge (0–1). All geometry uses a 360×174 pixel grid.
export function drawExpress(g, mode, p, t, fx) {
  const h = 174;
  g.setTransform(2, 0, 0, 2, 0, 0);
  g.clearRect(0, 0, 360, h);
  const box = (x, y, w, a, c) => {
    g.fillStyle = c;
    g.fillRect(round(x), round(y), w, a);
  };
  function glow(x, y, r, c) {
    const rad = g.createRadialGradient(x, y, 0, x, y, r);
    rad.addColorStop(0, c);
    rad.addColorStop(1, 'transparent');
    box(x - r, y - r, r * 2, r * 2, rad);
  }
  function sparkle(x, y, size, c) {
    box(x - size, y, 2 * size + 1, 1, c);
    box(x, y - size, 1, 2 * size + 1, c);
    if (size > 2) box(x - 1, y - 1, 3, 3, c);
  }

  const night = mode === 'Night',
    wet = ['Rain', 'Storm'].includes(mode),
    snow = mode === 'Snow',
    sunset = mode === 'Sunset';
  if (night || sunset)
    for (let j = 1; j < 58; j++) {
      const x = (j * 113) % 357,
        y = (j * j * 41) % (night ? 84 : 43);
      g.globalAlpha = (night ? 0.69 : 0.3) + 0.26 * sin(j * 41 + t * 3);
      sparkle(x, y, j % 10 === 0 ? 2 : j % 4 === 0 ? 1 : 0, '#ffefcc');
    }
  g.globalAlpha = 1;
  if (night) {
    glow(257, 42, 36, '#ffe09875');
    for (let i = -13; i <= 13; i++)
      for (let j = -13; j <= 13; j++)
        if (i * i + j * j < 155 && (i - 5) ** 2 + (j + 5) ** 2 > 130)
          box(257 + i, 42 + j, 1, 1, '#ffedad');
  }
  if (sunset || mode === 'Day')
    for (let k = 0; k < 4; k++) {
      const x = 45 + k * 13 + ((t * 5) % 220),
        y = 38 + sin(k * 1.8) * 5 + sin(t * 1.4 + k) * 2;
      for (let i = -3; i <= 3; i++)
        box(x + i, y - floor(Math.abs(i) * (0.4 + 0.35 * sin(t * 5 + k))), 1, 1, '#402139');
    }
  if (mode === 'Storm') {
    const f = t % 5;
    if (f > 0.8 && f < 1.14) {
      g.globalAlpha = cl(1 - (f - 0.8) * 3);
      box(0, 0, 360, 130, '#adcafa3c');
      for (let j = 0; j < 58; j++) {
        const xx = 254 - j * 0.52 + sin(j * 0.34) * 2 + (j > 24 ? 10 : 0);
        box(xx, j + 18, 2, 2, '#ebf5ff');
      }
      g.globalAlpha = 1;
    }
  }
  // A river of moving reflections under the viaduct.
  const water = g.createLinearGradient(0, 129, 0, 174);
  water.addColorStop(0, sunset ? '#ac6866' : night ? '#24365a' : wet ? '#3e5775' : '#689fae');
  water.addColorStop(1, night ? '#0d1b33' : sunset ? '#302943' : '#1e4056');
  box(0, 129, 360, 45, water);
  for (let i = 0; i < 154; i++) {
    const y = 131 + ((i * 17) % 43),
      x = ((i * 79) % 360) + 5 * sin(2 * t + i);
    box(x, y, 2 + (i % 11), 1, i % 3 ? '#c9f4ff39' : '#13183166');
  }
  if (night || sunset)
    for (let k = 0; k < 37; k++) {
      const center = 256 + sin(k * 3.5 + t) * 9 + sin(k * 14) * 10;
      box(
        center - (k % 7),
        k + 136,
        4 + (k % 15),
        1,
        k % 3 ? (sunset ? '#ffbd7299' : '#d4ebff88') : '#fff5c433',
      );
    }
  const rail = 115;
  for (let j = -27; j < 380; j += 63) {
    box(j, rail + 6, 64, 6, ink);
    box(j + 1, rail + 10, 8, 30, ink);
    for (let k = 0; k < 7; k++) {
      box(j + 9, rail + 12 + k * 2, 16 - 2 * k, 2, ink);
      box(j + 48 + 2 * k, rail + 12 + k * 2, 16 - 2 * k, 2, ink);
    }
    box(j + 2, rail + 13, 2, 25, '#60445c');
    box(j - 2, rail + 37, 15, 4, ink);
    for (let k = 0; k < 8; k++) box(j + sin(k + t * 3) * 2, 156 + k * 2, 10, 2, '#17193280');
  }
  box(0, rail, 360, 7, ink);
  box(0, rail, 360, 1, snow ? '#effaff' : sunset ? '#ffc48a' : '#92a5b9');
  box(0, rail + 4, 360, 1, '#725269');
  for (let k = 1; k < 360; k += 7) box(k, rail + 1, 4, 1, '#8f6061');

  // Four coaches always fit the full bridge, independent of the schedule size.
  const x = round(69 + 261 * p);
  for (let j = 0; j < 47; j++) {
    const dx = x - 39 - j * 4;
    box(dx + sin(j + t * 3) * 4, 151 + (j % 10) * 2, 5, 1, '#ffbf6285');
  }
  g.save();
  g.translate(0, -19);
  for (let j = 1; j <= 4; j++) {
    const a = x - 42 * j - 1;
    box(a - 33, 109, 41, 20, ink);
    box(a - 31, 107, 36, 2, ink);
    box(a - 29, 107, 32, 1, '#ffc49b');
    box(a - 31, 112, 37, 14, '#426578');
    box(a - 31, 122, 37, 4, '#82cbc1');
    box(a - 31, 120, 37, 2, '#eb864f');
    for (let i = 0; i < 5; i++) {
      box(a - 29 + i * 7, 113, 6, 7, ink);
      box(a - 28 + i * 7, 114, 4, 5, j > round(4 * p) ? '#7a7394' : '#ffce71');
      if (j <= round(4 * p)) box(a - 28 + i * 7, 114, 4, 2, '#fff3b8');
    }
    for (let k of [-26, -2]) {
      box(a + k, 128, 7, 5, ink);
      box(a + k + 2, 129, 3, 2, '#795462');
    }
  }
  box(x - 34, 103, 19, 23, ink);
  box(x - 36, 102, 22, 3, ink);
  box(x - 32, 106, 15, 17, '#298e83');
  box(x - 31, 108, 12, 10, ink);
  box(x - 29, 110, 7, 6, '#ffe38b');
  box(x - 17, 112, 20, 14, ink);
  box(x - 16, 114, 16, 7, '#255267');
  box(x - 14, 115, 13, 2, '#70c6ba');
  box(x - 9, 102, 6, 11, ink);
  box(x - 11, 100, 10, 5, ink);
  box(x - 10, 101, 8, 1, '#f8b370');
  box(x - 35, 123, 40, 6, ink);
  box(x - 33, 124, 36, 2, '#f69058');
  for (let k of [-28, -16, -5]) {
    box(x + k - 2, 126, 8, 8, ink);
    box(x + k, 128, 4, 4, '#87626d');
    box(x + k + 2 + sin(x / 3) * 2, 130 + cos(x / 3) * 2, 1, 1, '#ffcb89');
  }
  box(x + 2, 114, 4, 4, '#fff8c9');
  glow(x + 6, 116, 15, '#ffda81a8');
  for (let j = 0; j < 13; j++) {
    let f = (j / 13 + t * 0.31) % 1,
      r = 3 + floor(f * 7),
      a = x - 7 - f * 74 + sin(11 * f + t) * 4,
      y = 98 - 37 * f + sin(16 * f) * 3;
    g.globalAlpha = (1 - f) * 0.74;
    box(a - r, y - r + 2, 2 * r, 2 * r - 4, '#ffe3d0');
    box(a - r + 2, y - r, 2 * r - 4, 2 * r, '#ffe3d0');
  }
  g.globalAlpha = 1;

  g.restore();
  for (const [x, y, height] of [
    [6, 157, 58],
    [19, 161, 34],
    [351, 157, 40],
    [359, 153, 67],
    [338, 164, 24],
  ]) {
    box(x - 1, y - height, 3, height, ink);
    for (let j = 1; j < height - 4; j += 3) {
      let r = floor(j * 0.19) + 1 + (j % 5);
      box(x - r, y - height + j, 2 * r, 4, '#112237');
      box(x - r, y - height + j, r, 2, snow ? '#c5dce6' : '#255059');
    }
  }
  for (const edge of [0, 330])
    for (let j = 0; j < 9; j++) box(edge + j * 4, 156 + sin(j) * 3, 5, 18, ink);
  if (wet || snow)
    for (let j = 0; j < (snow ? 96 : 153); j++) {
      let y = (j * 47 + t * (snow ? 18 + (j % 12) : 136 + (j % 35))) % 178,
        x = (j * 163 + 360 + (snow ? sin(t * 1.8 + j) * 5 : -y * 0.22)) % 360;
      if (snow) box(x, y, 1 + (j % 2), 1 + (j % 2), '#f5fcffe0');
      else {
        box(x, y, 1, 4, '#cbebff80');
        box(x - 1, y + 4, 1, 3, '#ccefff55');
        if (y > 151) box(x - 1, y, 4, 1, '#ddecff99');
      }
    }
  // Four staggered fireworks on arrival, never on a page reload.
  if (fx >= 0)
    for (let j = 0; j < 4; j++) {
      const u = fx - j * 0.21;
      if (u < 0 || u > 1.33) continue;
      g.globalAlpha = cl((1.35 - u) * 1.7);
      for (let k = 0; k < 32; k++) {
        let a = (2 * PI * k) / 32,
          r = (k % 2 ? 25 : 17) * (1 - Math.pow(1 - u / 1.4, 3)),
          xx = [238, 101, 305, 171][j] + cos(a) * r,
          yy = [38, 52, 42, 28][j] + sin(a) * r + u * u * 11;
        sparkle(xx, yy, k % 4 ? 1 : 2, ['#ffe685', '#ffecd9', '#abffda', '#ffd8e3'][j]);
      }
      g.globalAlpha = 1;
    }
}

export function createJourney() {
  let from = 0,
    target = 0,
    departure = 0,
    arrival = 0,
    celebrate = false;
  function position(now) {
    if (now >= arrival) return target;
    const phase = cl((now - departure) / (arrival - departure));
    return from + (target - from) * (0.5 - 0.5 * cos(PI * phase));
  }
  function update({ completed, total }, now, animate) {
    const next = total > 0 ? cl(completed / total) : 0;
    if (next === target) return;
    from = position(now);
    target = next;
    departure = now;
    arrival = now + (animate ? (target > from ? 2400 : 1300) : 0);
    celebrate = animate && next === 1;
  }
  function settle() {
    arrival = 0;
    celebrate = false;
  }
  return {
    update,
    position,
    settle,
    effects: (now) => (celebrate ? (now - arrival) / 1000 : -1),
    rewardDelay: (now) => (celebrate ? Math.max(0, arrival + 2000 - now) : 0),
  };
}
