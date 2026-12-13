const { PI, sin, cos, floor, round } = Math;
const cl = value => Math.max(0, Math.min(1, value));
const ink = '#1c1533';
const vx = 31, vy = 113;
const direction = 4.45;

// Project everything from the same vanishing point. Depth is the number of
// pixels below the horizon, so the wheels stay on the rails at every stop.
function coast(box, line, snow, t) {
  const grass = snow ? '#cdcfe9' : '#7e8459';
  const shade = snow ? '#848cae' : '#404554';
  for (let y=0; y<=61; y++) {
    const x = vx + direction*y;
    box(0,vy+y,x+y*2.2+9,1,grass);
    box(0,vy+y,x-y*1.5,1,shade);
    box(x-y*1.32,vy+y,y*2.7,1,'#524058');
    box(x-y,vy+y,y*2.2,1,'#35233c');
    for (let j=0; j<4; j++) {
      const dx = (j*31+y*11)%18 - 9;
      box(x+y*2.2+dx,vy+y-2,1,3+dx%3,grass);
    }
  }
  for(let j=0;j<330;j++) {
    const d = (j*13)%61;
    const x = (j*37)%floor(vx+3*d);
    box(x,vy+d,j%4+1,1,j%3 ? '#211a374a' : '#ffdac038');
  }
  // Sleepers compress with distance; bands of reflected light on the rails.
  for(let d=65;d>1;d*=.83) {
    box(vx+3.26*d,vy+d,2.42*d,Math.max(1,d*.092),'#1b1329');
    box(vx+3.26*d,vy+d,2.42*d,Math.max(1,d*.047),'#875669');
  }
  for(let y=1; y<=61;y++) for(const side of [-1,1]){
    const x = vx + (direction + side*.76)*y;
    box(x-.11*y,vy+y,.27*y+1,1,ink);
    box(x-.06*y,vy+y-1,.14*y+1,1,'#9e7995');
    box(x-.06*y,vy+y-2,.085*y+1,1,snow?'#fffaff':'#ffcad1');
  }
  // Catenary and trackside poles.
  line(vx,vy,274,-1,'#593961');
  line(vx,vy,218,-1,'#41224f');
  for (const d of [4,8,15,27,46]) {
    const x = vx + d*.38, y = vy-2.13*d, w = Math.max(1,round(d*.15));
    box(x-w,y,w,3.14*d,ink);
    box(x-1,y,1,3.14*d,'#9d749b');
    line(x,y+3,vx+direction*d,y+3,'#332043');
    line(x,y+.4*d,x+d,y+3,'#302041');
    for(let j=1;j<4;j++) box(x-w-1,y+j*d*.68,w+2,1,'#a092ab');
  }
  // Wind in the distant tree on the water's edge.
  line(289,151,282,106,ink,2);
  line(289,150,273,151,shade,2);
  for (let j=0; j<55; j++) {
    const x = 247+(j*59)%113;
    const y = vy+Math.max(0,(x-vx)/6.65)+(j%3);
    box(x,y,2,3,j%2 ? grass : shade);
    if (j%5===0) box(x,y-1,2,2,snow?'#fffaff':'#ffd7bb');
  }
  for(let i=0;i<16;i++){
    const x = 282+sin(i*5)*17+sin(i+t)*.6, y=99+(i*17)%21;
    line(284,124-i%9,x,y,'#302039');
    for(let k=0;k<8;k++) box(x+sin(k*3+i)*4,y-k%6,2,3,snow?'#dae6ff':k%3?'#21223e':'#4d4456');
  }
}

// The front uses a 76 × 88 sprite grid. The carriages are rendered as
// perspective strips so they foreshorten instead of stretching like a decal.
function train(box, line, glow, p, dark, snow, exit) {
  if (exit >= 1) return;
  // Coach lengths are constant in inverse depth. Drive the tail past the
  // right edge too, clipping each carriage before it crosses the camera.
  const length = .035, coaches = 3;
  const edgeDepth = (direction - 1) / (360 - vx);
  const camera = 1 / (19 + p*23) - exit * (1/42 + coaches*length - edgeDepth);
  const depthAt = i => 1 / Math.max(edgeDepth, camera + i*length);
  const depth = depthAt(0);
  const plum = '#44205f', purple = '#713078', edge = '#bf6094';
  const trim = snow ? '#fff5fa' : '#ffbfa6';
  const sideX = d => vx + (direction-1)*d;
  const rib = (d,top,bottom,w,color) => box(sideX(d),vy+top*d,w,(bottom-top)*d,color);

  for(let y=floor(depthAt(coaches)); y<Math.min(depth,174-vy); y++) {
    box(vx+2.65*y,vy+y,2.42*y,1,'#150f27cf');
  }
  for(let c=coaches-1;c>=0;c--){
    const near = depthAt(c), far = depthAt(c+1);
    if (near === far) continue;
    for(let x=round(sideX(far));x<sideX(near);x++) {
      const d=(x-vx)/(direction-1);
      const part = (1/d-camera)/length-c;
      const slot = part*8, h = slot-floor(slot);
      rib(d,-1.15,.93,2,ink);
      if(part>.92) continue;
      rib(d,-1.12,-1.05,2,'#8f507e');
      rib(d,-1.05,.62,2,plum);
      rib(d,.53,.6,2,'#c36d85');
      if(h<.2||slot<.3) continue;
      const door = [1,5].includes(floor(slot));
      rib(d,-.91,door ? .46 : -.01,2,'#231935');
      rib(d,-.82,-.19,1,dark ? '#ffc687':'#716a9d');
      if(h>.62) rib(d,-.76,-.32,1,dark?'#ffe5ac':'#9285b6');
      rib(d,-.88,-.8,1,'#afa0c3');
    }
    rib(far,-1,.87,2,ink);
  }

  if (camera <= edgeDepth) return;
  const front = vx + direction*depth;
  const base = vy+depth;
  const scale = depth/38;
  const X = x => front+(x-38)*scale, Y = y => base+(y-88)*scale;
  function rect(x,y,w,h,color) {
    box(X(x),Y(y),Math.max(.5,round(2*X(x+w))/2-round(2*X(x))/2),Math.max(.5,round(2*Y(y+h))/2-round(2*Y(y))/2),color);
  }
  function stroke(x,y,u,v,c,w=1) { line(X(x),Y(y),X(u),Y(v),c,w*scale); }
  // Folding roof arm touches the contact wire.
  stroke(18,3,30,-11,ink,2);
  stroke(30,-11,21,-22,ink,1.5);
  rect(8,-23,27,2,ink);
  rect(9,-23,25,.8,edge);
  rect(13,-1,33,4,ink);
  rect(20,-3,18,2,'#97799c');
  rect(5,0,66,85,ink);
  rect(2,3,72,78,ink);
  rect(0,7,76,67,ink);
  rect(4,3,68,73,plum);
  rect(2,8,72,64,purple);
  rect(5,3,66,2,edge);
  rect(9,1,57,2,snow?'#fff5ff':'#925392');
  rect(72,10,2,58,'#f591ad');
  rect(9,6,54,8,plum);
  rect(3,12,1,53,'#90417f');
  rect(11,8,15,4,trim);
  rect(28,6,19,8,ink);
  for(const i of [30,34,37,42]) rect(i,8,2,4,'#f7d9fa');
  for(let j=0;j<5;j++) rect(50+j*3,9,1,3,'#bb84bb');
  rect(4,15,67,39,ink);
  rect(6,17,63,34,'#474677');
  rect(7,18,60,31,'#7276a8');
  for(let i=0;i<30;i++) rect(66-i*.72,18+i,2+i*.72,1,'#ada5cf');
  rect(7,18,32,30,'#302859');
  rect(7,18,32,6,'#54457a');
  for(let i=0;i<9;i++) rect(10+i*3,23+(i%4),2,1,i%2?trim:'#ffdb65');
  rect(8,37,11,10,'#494879');
  rect(21,17,2,34,ink);
  rect(38,17,3,34,ink);
  stroke(25,51,32,36,ink,1.5);
  stroke(50,51,42,36,ink,1.5);
  rect(4,56,68,13,'#80347c');
  rect(22,53,1,16,plum);
  rect(39,53,1,16,plum);
  rect(24,58,1,5,edge);
  for(const x of [6,59]){
    rect(x,56,10,6,ink);
    rect(x+1,57,8,4,dark?'#fff6cd':'#ff8a6f');
    rect(x+2,57,5,2,'#fff1ba');
    if (dark) {
      glow(X(x+5),Y(59),13*scale,'#ffb364bf');
      rect(x+2,58,6,2,'#fffed6');
    }
  }
  rect(7,64,4,3,'#ff5866');
  for(let i=0;i<4;i++) rect(14+i*3,64,2,3,'#dbacd6');
  rect(3,69,71,3,trim);
  rect(6,73,64,6,'#342440');
  rect(10,79,53,4,'#534963');
  rect(31,76,15,11,ink);
  rect(34,79,10,6,'#d18b45');
  rect(35,79,8,2,'#ffcf72');
  for(const x of [8,58])rect(x,83,9,4,ink);
}

function foreground(box,line,t,snow) {
  for (let i=0;i<25;i++){
    const x=(i*37)%128, y=149+((i*13)%24);
    const col=i%2?'#171730':'#262141';
    line(x,175,x-7,y,col,2);
    for(let j=0;j<8;j++){
      box(x-8+j*.7,y+j,2+j%4,2,col);
      box(x-5+j,y+6-j*.4,4,2,col);
    }
    if(i%5===0){
      box(x-9,y-1,7,3,'#cd77bd');
      box(x-7,y-3,3,7,snow?'#ffefff':'#faa3d2');
      box(x-6,y,2,1,'#fff1aa');
    }
  }
  if (!snow) for(let k=0;k<13;k++) {
    const y = (k*47+t*(6+k%5))%198 - 15;
    const x = (k*29+y*.52+sin(k+t*1.3)*5)%363;
    box(x,y,2,1,'#ffffea');
    box(x+1,y+1,2,1,'#ffa3d6');
  }
}

export function drawExpress(g, mode, p, t, fx, darkness = mode === 'Night' ? 1 : 0, exit = 0) {
  g.setTransform(2, 0, 0, 2, 0, 0);
  g.clearRect(0, 0, 360, 174);
  const box = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(round(x*2)/2, round(y*2)/2, round(w*2)/2, round(h*2)/2);
  };
  function line(x,y,u,v,c,w=1) {
    const steps=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));
    for(let i=0;i<=steps;i++) box(x+(u-x)*i/steps,y+(v-y)*i/steps,Math.max(1,w),Math.max(1,w),c);
  }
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
  if ((night || sunset) && !wet) {
    glow(278, 33, 12, '#fff2bb38');
    for (let i=-6; i<=6; i++) for(let j=-6; j<=6; j++)
      if (i*i + j*j <= 36 && (i+2)**2 + (j+3)**2 > 34) box(278+i,33+j,1,1,'#fff7e3');
  }
  for (let k=0; k<38; k++) {
    box(220+(k*31)%140+sin(t+k)*4,148+k%26,2+k%9,.5,'#fff6eb55');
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
  coast(box, line, snow, t);
  train(box, line, glow, p, wet || darkness>.5, snow, exit);
  foreground(box,line,t,snow);
  if (darkness) box(0,0,360,174,'rgba(16,13,67,' + darkness*.25 + ')');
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
    exitFrom = 0,
    target = 0,
    departure = 0,
    arrival = 0,
    celebrate = false;
  function position(now) {
    if (now >= arrival) return target;
    const phase = cl((now - departure) / (arrival - departure));
    return from + (target - from) * (0.5 - 0.5 * cos(PI * phase));
  }
  function exitProgress(now) {
    const end = target === 1 ? 1 : 0;
    if (now >= arrival || end === exitFrom) return end;
    const phase = cl((now - departure) / (arrival - departure));
    // Approach first, then let the coaches pass. Undo reverses from the
    // current frame, even if the engine has already gone out of sight.
    const t = end ? cl((phase - .27) / .73) : phase;
    return exitFrom + (end - exitFrom) * (.5 - .5 * cos(PI * t));
  }
  function update({ completed, total }, now, animate) {
    const next = total > 0 ? cl(completed / total) : 0;
    if (next === target) return;
    from = position(now);
    exitFrom = exitProgress(now);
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
    exitProgress,
    settle,
    effects: (now) => (celebrate ? (now - arrival) / 1000 : -1),
    rewardDelay: (now) => (celebrate ? Math.max(0, arrival + 2000 - now) : 0),
  };
}
