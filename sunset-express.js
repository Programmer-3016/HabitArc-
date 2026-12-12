const { PI, sin, cos, floor, round } = Math,
  cl = (x) => Math.min(1, Math.max(0, x)),
  ink = '#19162a';

// The locomotive and coach use the canvas's finer grid for window frames and steam.
function drawSteamTrain(g, box, glow, nose, rail, progress, snow, lowLight, t) {
  const navy = '#13132c', shadow = '#292740', steel = '#626582';
  const red = '#d1233d', cherry = '#9e2037', coral = '#ff5949';
  const cream = '#fff1c8', trim = '#ffbc66';
  g.save();
  g.translate(round(2 * nose) / 2 - 196, rail);
  g.scale(0.5, 0.5);

  // Small paired wheels are tucked under the dark skirt on the passenger coach.
  function bogie(x) {
    box(x, -14, 29, 10, navy);
    box(x + 2, -13, 25, 2, steel);
    for (const a of [x + 2, x + 17]) {
      box(a, -9, 10, 7, navy);
      box(a + 2, -10, 6, 10, navy);
      box(a + 2, -7, 6, 5, shadow);
      box(a + 4, -6, 2, 2, steel);
      box(a + 3 + 2 * sin(nose / 2), -5 + 2 * cos(nose / 2), 2, 1, '#afabb0');
    }
  }

  function windowPane(x, y, w, lit) {
    box(x + 1, y, w - 2, 14, navy);
    box(x, y + 2, w, 10, navy);
    box(x + 2, y + 2, w - 4, 10, '#193450');
    box(x + 3, y + 3, w - 6, 7, '#295579');
    box(x + 3, y + 3, w - 6, 2, '#417e99');
    for (let n = 0; n < 3; n++) box(x + 3 + n * 2, y + 7 - n * 2, 2, 2, '#76becd80');
    if (lit) {
      box(x + 2, y + 2, w - 4, 2, lowLight ? '#ffce79' : '#ffe7ac');
      if (lowLight) box(x + 2, y + 4, w - 4, 6, '#f8a24d80');
    }
    box(x + 1, y + 13, w - 2, 1, '#efa28c');
  }

  // Coupler, suspension and underfloor equipment.
  box(-3, -14, 225, 4, navy);
  box(199, -18, 22, 3, shadow);
  box(1, -24, 199, 12, navy);
  box(11, -21, 179, 3, shadow);
  box(52, -13, 99, 6, shadow);
  box(52, -8, 99, 2, navy);
  bogie(17);
  bogie(156);

  // Scarlet passenger car: stepped dark roof, twin end doors, thin waist stripe.
  box(0, -48, 201, 29, navy);
  box(4, -52, 194, 5, navy);
  box(10, -56, 183, 5, navy);
  box(11, -54, 181, 3, steel);
  box(5, -51, 189, 2, '#444361');
  box(13, -48, 182, 28, cherry);
  box(15, -47, 178, 22, red);
  box(17, -47, 174, 2, coral);
  box(16, -29, 176, 4, '#ef4144');
  box(16, -26, 177, 2, '#ff8453');
  box(16, -21, 178, 1, '#801833');
  for (const x of [17, 175]) {
    box(x, -47, 1, 26, navy);
    box(x + 15, -46, 1, 25, cherry);
    windowPane(x + 3, -44, 11, false);
  }
  for (let i = 0; i < 5; i++) {
    const x = 42 + 26 * i;
    box(x - 1, -45, 20, 15, '#bb7a80');
    windowPane(x, -44, 18, progress >= (5 - i) / 5);
  }
  box(1, -46, 10, 13, '#679ab0');
  box(3, -44, 7, 10, '#253551');
  box(6, -29, 4, 3, coral);
  box(196, -47, 3, 28, '#8e9ab2');
  box(196, -20, 3, 3, trim);

  // Low roof vents only; leave the skyline clear for the steam trail.
  for (const x of [25, 68, 99, 152, 239, 273, 324]) {
    box(x, -58, 14, 4, navy);
    box(x + 2, -60, 10, 3, shadow);
    box(x + 3, -60, 7, 1, steel);
  }

  // Tall red cab with a flared canopy, brass trim and two warm panes.
  box(214, -73, 51, 49, navy);
  box(217, -71, 44, 40, cherry);
  box(219, -69, 40, 32, red);
  box(210, -76, 60, 6, navy);
  box(215, -79, 50, 4, navy);
  box(221, -81, 38, 3, navy);
  box(217, -78, 46, 2, snow ? '#f4fbff' : steel);
  box(213, -73, 54, 2, trim);
  for (const x of [221, 241]) {
    box(x, -67, 16, 21, navy);
    box(x + 2, -69, 12, 3, navy);
    box(x + 3, -65, 10, 16, '#f68c3a');
    box(x + 3, -65, 10, 10, '#ffd473');
    box(x + 4, -65, 6, 7, '#fff4c6');
    box(x + 2, -60, 12, 2, '#783240');
  }
  box(218, -45, 44, 2, trim);
  box(212, -39, 6, 20, navy);
  for (const y of [-35, -29, -23]) box(211, y, 8, 2, steel);

  // Round-top steam domes, brass bell and a banded cylindrical boiler.
  for (const x of [272, 298]) {
    box(x, -68, 18, 10, navy);
    box(x + 3, -72, 12, 5, navy);
    box(x + 4, -69, 10, 9, x === 272 ? red : trim);
    box(x + 5, -68, 3, 7, x === 272 ? coral : cream);
    box(x - 1, -63, 20, 3, navy);
  }
  box(323, -70, 4, 12, navy);
  box(326, -70, 9, 2, navy);
  box(329, -67, 5, 5, trim);
  box(327, -63, 9, 2, cream);
  box(260, -61, 104, 33, navy);
  box(264, -58, 86, 25, shadow);
  box(264, -56, 86, 7, '#46526b');
  box(265, -55, 83, 2, '#8796a8');
  box(265, -46, 85, 3, '#35344c');
  box(264, -40, 86, 4, cherry);
  for (const x of [265, 292, 320, 345]) {
    box(x, -61, 7, 28, navy);
    box(x + 1, -59, 4, 24, '#b76a39');
    box(x + 1, -58, 4, 14, trim);
    box(x + 1, -56, 4, 4, cream);
  }
  box(266, -45, 86, 2, '#daa16c');
  box(352, -58, 15, 25, navy);
  box(355, -55, 7, 18, shadow);
  box(364, -56, 5, 20, steel);
  box(369, -52, 4, 13, navy);
  box(363, -64, 13, 12, navy);
  box(366, -62, 10, 8, trim);
  box(371, -61, 6, 6, cream);
  if (lowLight) glow(377, -58, 26, '#ffbc6499');

  // Running board and sloping, striped pilot.
  box(209, -35, 171, 9, navy);
  box(211, -34, 167, 4, red);
  box(211, -34, 167, 1, trim);
  for (let k = 0; k < 8; k++) {
    box(372 + k * 2, -27 + k * 3, 10, 4, navy);
    box(373 + k * 2, -27 + k * 3, 6, 2, coral);
  }
  box(369, -5, 28, 3, navy);
  box(370, -6, 24, 2, red);

  function disc(cx, cy, radius, color) {
    for (let dy = -radius; dy <= radius; dy++) {
      const half = floor(Math.sqrt(radius * radius - dy * dy));
      box(cx - half, cy + dy, 2 * half + 1, 1, color);
    }
  }

  // Cranks rotate by the distance travelled, not time, including on undo.
  const phase = nose * 2 / 17;
  const crankX = round(7 * sin(phase));
  const crankY = round(-18 + 7 * cos(phase));
  for (const x of [344, 364]) {
    disc(x, -10, 9, navy);
    disc(x, -10, 6, cherry);
    disc(x, -10, 3, steel);
  }
  const drivers = [236, 273, 310];
  for (const x of drivers) {
    disc(x, -18, 17, navy);
    disc(x, -18, 15, '#ff6f4e');
    disc(x, -18, 14, red);
    disc(x, -18, 11, navy);
    for (let i = 0; i < 8; i++) {
      const a = phase + i * PI / 4;
      for (let r = 3; r <= 11; r += 2) {
        box(x + r * cos(a) - 1, -19 + r * sin(a), 3, 3, '#d23240');
      }
    }
    disc(x, -18, 5, cherry);
    disc(x, -18, 3, trim);
  }
  box(236 + crankX, crankY - 2, 76, 5, navy);
  box(236 + crankX, crankY - 1, 76, 3, '#c1b7ac');
  for (const x of drivers) disc(x + crankX, crankY, 2, cream);
  for (let i = 0; i < 20; i++) {
    box(310 + crankX + 2 * i, crankY + (-23 - crankY) * i / 20, 3, 3, '#e2cb9f');
  }
  box(343, -28, 24, 12, navy);
  box(345, -26, 20, 7, steel);
  box(345, -25, 20, 2, '#b7b3bd');
  box(347, -26, 3, 8, trim);
  if (snow) box(9, -56, 184, 2, '#f4fbff');

  // A flared brass-lipped smokestack. Each puff rises quickly at
  // first, then spreads and drifts towards the rear along the roofline.
  for (let j = 0; j < 12; j++) {
    const age = (j / 12 + t * .28) % 1;
    const x = round(348 - 168 * age ** 1.35 + 3 * sin(age * 22 + t));
    const y = round(-93 - 55 * (2 * age - age * age) + 3 * sin(19 * age + t * 2));
    const radius = 5 + floor(age * 15);
    g.globalAlpha = .86 * (1 - age) ** 1.25;
    for (let row = -radius; row <= radius; row += 2) {
      const width = round(Math.sqrt(radius ** 2 - row ** 2)) + 2;
      const tone = row < -radius / 2 ? '#fff6e5' : row < radius / 3 ? '#e4dce1' : '#a299b4';
      box(x - width, y + row, width * 2, 2, tone);
    }
  }
  g.globalAlpha = 1;
  box(336, -63, 24, 4, navy);
  box(340, -79, 16, 17, navy);
  box(342, -78, 4, 15, steel);
  for (let i = 0; i < 5; i++) {
    box(336 + i, -88 + 2 * i, 24 - 2 * i, 3, navy);
    box(339 + i, -88 + 2 * i, 3, 2, steel);
  }
  box(334, -92, 28, 6, navy);
  box(336, -90, 24, 3, trim);
  box(339, -90, 6, 3, cream);
  box(339, -67, 18, 3, trim);
  g.restore();
}

// Render the stationary masonry once per lighting change. Each arch is a
// stepped ellipse with an inner shadow and individual wedge-shaped stones.
let viaduct;
function paintViaduct(g, rail, mode, t) {
  const snow = mode === 'Snow';
  const palette = mode === 'Sunset' ? ['#21192f', '#443047', '#593951', '#865367', '#bb7573', '#ffc687']
    : mode === 'Night' || mode === 'Storm' ? ['#10142c', '#1c2341', '#253256', '#374970', '#52678a', '#95aacf']
    : ['#171b33', '#32314b', '#4b4861', '#6b6377', '#92808a', '#d7b5a4'];
  const [deep, shade, brick, stone, edge, light] = palette;
  if (viaduct?.mode !== mode) {
    const layer = document.createElement('canvas');
    layer.width = 360;
    layer.height = 44;
    const c = layer.getContext('2d');
    const rect = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };

    rect(0, 0, 360, 37, deep);
    for (let row = 0; row < 10; row++) {
      for (let col = -1; col < 37; col++) {
        const x = 10 * col + 5 * (row % 2);
        rect(x, 5 + row * 3, 9, 2, (row * 17 + col * 3) % 7 < 2 ? brick : shade);
      }
    }
    for (let center = 30; center < 360; center += 75) {
      for (let dx = -35; dx <= 35; dx++) {
        const top = (r, h) => 34 - round(h * Math.sqrt(Math.max(0, 1 - (dx / r) ** 2)));
        const outer = top(35, 26);
        const inner = top(30, 21);
        const x = center + dx;
        rect(x, outer - 1, 1, 36 - outer, deep);
        // Joints fan out towards the outer edge of the arch.
        for (let y = outer; y < inner; y++) {
          const angle = Math.atan2((34 - y) * 1.4, dx);
          const wedge = (angle / PI) * 17;
          const block = floor(wedge);
          const face = block === 8 ? edge : block % 3 ? stone : brick;
          rect(x, y, 1, 1, wedge % 1 < .16 ? shade : y === outer ? edge : face);
        }
        if (Math.abs(dx) < 30) {
          const opening = top(30, 21) + (dx < -18 ? 4 : 2);
          c.clearRect(x, opening, 1, 44 - opening);
        }
      }
      rect(center - 3, 7, 7, 2, edge);
      rect(center - 2, 9, 5, 5, stone);
      rect(center - 2, 9, 1, 4, light);
      const pier = center + 38;
      rect(pier - 7, 25, 15, 15, deep);
      rect(pier - 5, 26, 10, 11, brick);
      rect(pier - 5, 27, 2, 10, stone);
      rect(pier + 3, 26, 2, 12, shade);
      for (const y of [29, 33, 37]) rect(pier - 5, y, 10, 1, shade);
      for (const y of [24, 37]) {
        rect(pier - 9, y, 18, 4, deep);
        rect(pier - 8, y, 15, 2, stone);
        rect(pier - 8, y, 7, 1, snow ? '#c8deef' : edge);
      }
      rect(pier - 11, 41, 22, 2, deep);
    }
    rect(0, 0, 360, 6, deep);
    rect(0, 0, 360, 1, snow ? '#f4fbff' : light);
    rect(0, 3, 360, 1, edge);
    for (let x = 1; x < 360; x += 6) rect(x, 1, 3, 1, stone);
    viaduct = { mode, layer };
  }

  // Ripples break up the reflections without moving the stonework.
  g.save();
  g.imageSmoothingEnabled = false;
  g.drawImage(viaduct.layer, 0, rail);
  for (let i = 0; i < 15; i++) {
    g.globalAlpha = .52 - i * .026;
    g.drawImage(viaduct.layer, 0, 42 - i, 360, 1,
      round(sin(t * 2.3 + i * 2) * (1 + i / 4)), rail + 43 + i, 360, 1);
  }
  g.restore();
}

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
  if (mode === 'Fog') {
    const mist = g.createLinearGradient(0, 30, 0, 114);
    mist.addColorStop(0, '#d1dfec24');
    mist.addColorStop(1, '#d1dfecb8');
    box(0, 0, 360, 129, mist);
    for (let k=0; k<20; k++) {
      box(((k*137 + t*6)%460)-100, 45+k*4, 48+(k*31)%50, 2, '#f1fbff32');
    }
  }
  if (mode === 'Storm') {
    const f = t % 5;
    if (f > 0.8 && f < 1.14) {
      g.globalAlpha = cl(1 - (f - 0.8) * 3);
      box(0, 0, 360, 130, '#adcafa3c');
      glow(224, 42, 50, '#93a6ff95');
      for (let j = 0; j < 68; j++) {
        const xx = 247 - j * .72 + sin(j * .36) * 1.7 + (j > 29 ? 12 : 0);
        if (j === 29) box(xx, j + 8, 13, 2, '#ffffff');
        box(xx - 1, j + 8, 4, 1, '#bdd7ffb0');
        box(xx, j + 8, 2, 1, '#ffffff');
        if (j > 16 && j < 36) box(235 + (j-16)*.72 + sin(j*.5), j+8, 1, 1, '#e3f2ff');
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
  paintViaduct(g, rail, mode, t);

  // Leave room at both ends so the full two-car silhouette is visible at 0% and 100%.
  const x = 211 + 122 * p;
  for (let j = 0; j < 47; j++) {
    const dx = x - 5 - j * 4;
    box(dx + sin(j + t * 3) * 4, 151 + (j % 10) * 2, 5, 1, '#ffbf6285');
  }
  drawSteamTrain(g, box, glow, x, rail, p, snow, night || wet || mode === 'Fog', t);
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
