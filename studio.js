// The dance studio and its dancers, drawn on canvas so the demo carries no real footage.
const Studio = (() => {
  // hip x, hip y, lean, left hand x/y, right hand x/y (from the shoulders), left foot x/y, right foot x/y. Unit: one body height.
  const POSES = [
    [0, -.46, 0, -.19, .2, .19, .2, -.12, 0, .12, 0],
    [.05, -.44, .1, -.24, .02, .16, -.24, -.16, 0, .15, 0],
    [0, -.38, 0, -.27, -.05, .27, -.05, -.24, 0, .24, 0],
    [-.07, -.43, -.2, -.28, -.08, .12, .14, -.2, 0, .15, 0],
    [0, -.45, .05, .07, .08, -.07, .11, -.1, 0, .1, 0],
    [-.04, -.46, -.12, -.25, 0, .21, -.16, -.06, 0, .3, -.2],
    [.04, -.42, .08, -.11, -.15, .11, -.15, -.19, 0, .19, 0],
    [0, -.47, 0, -.2, -.18, .2, .1, -.1, 0, .12, -.22],
    [.08, -.41, .24, -.08, .2, .28, -.1, -.23, 0, .17, 0],
    [-.03, -.4, -.08, -.2, .12, .02, -.2, -.22, 0, .2, 0]
  ];
  const ROUTINES = [[1, 3, 2, 6, 5, 8, 4, 7], [8, 3, 9, 2, 7, 1, 6, 0], [2, 4, 1, 9, 3, 5, 2, 6], [6, 8, 0, 5, 3, 7, 2, 1]];
  const LIGHTS = [['#3f7bff', '#ff4fa0'], ['#8a5bff', '#ff6b4a'], ['#ffb347', '#3fb7c9'], ['#d445e0', '#3b5bff']];
  const LOOKS = [
    { skin: '#7a4a32', hair: '#1c1412', cut: 'afro', top: '#e9e4f2', sleeve: 1, leg: '#26262e', stripe: '#fff' },
    { skin: '#c98d66', hair: '#3a2118', cut: 'pony', top: '#e2a03c', sleeve: 0, crop: 1, leg: '#c23a34', stripe: '' },
    { skin: '#5b3526', hair: '#120d0c', cut: 'short', top: '#34343d', sleeve: 2, leg: '#4a4a57', stripe: '#fff' },
    { skin: '#e2b18e', hair: '#8a5a2e', cut: 'bun', top: '#8f7ae0', sleeve: 0, crop: 1, leg: '#1f1f27', stripe: '#8f7ae0' },
    { skin: '#8d5a3d', hair: '#2a6f6a', cut: 'beanie', top: '#d8d3c8', sleeve: 2, leg: '#5b6a4a', stripe: '' }
  ];
  const BEAT = .52, mix = (a, b, k) => a + (b - a) * k;
  const rnd = n => { let s = n * 9301 + 49297; return () => (s = (s * 16807 + 11) % 2147483647) / 2147483647; };

  function pose(routine, t) {
    const seq = ROUTINES[routine % ROUTINES.length], b = Math.max(0, t) / BEAT, i = Math.floor(b), f = b - i;
    const x = Math.min(1, f / .5), k = 1 - Math.pow(1 - x, 3), p = POSES[seq[(i + 7) % 8]], q = POSES[seq[i % 8]], r = p.map((v, j) => mix(v, q[j], k));
    r[1] += .014 * Math.sin(b * Math.PI * 2); r[4] += .012 * Math.sin(b * Math.PI * 2 + 1); r[6] += .012 * Math.sin(b * Math.PI * 2 + 1);
    return r;
  }
  // the joint between a and b for two bones of length l; side says which way it bends
  function joint(ax, ay, bx, by, l, side, drop) {
    const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l * 1.99) || .001, h = Math.sqrt(l * l - d * d / 4), n = Math.hypot(dx, dy) || .001;
    const mx = ax + dx / n * d / 2, my = ay + dy / n * d / 2, one = [mx - dy / n * h, my + dx / n * h], two = [mx + dy / n * h, my - dx / n * h], v = p => p[0] * side + p[1] * drop;
    return [...(v(one) > v(two) ? one : two), ax + dx / n * d, ay + dy / n * d];
  }
  function dancer(c, x, y, s, p, L, flip, glow) {
    c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); c.lineCap = c.lineJoin = 'round';
    const line = (w, col, ...pts) => { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); };
    const lit = (w, ...pts) => { c.globalAlpha = .34; line(w * .28, glow, ...pts.map(([a, b]) => [a + w * .3, b - w * .06])); c.globalAlpha = 1; };
    const [hx, hy, lean, lx, ly, rx, ry, lfx, lfy, rfx, rfy] = p, sin = Math.sin(lean), cos = Math.cos(lean), at = (u, v) => [hx + u * cos + v * sin, hy + u * sin - v * cos];
    const neck = at(0, .3), sh = [at(-.082, .275), at(.082, .275)], hip = [at(-.045, 0), at(.045, 0)];
    const legs = [[hip[0], lfx, lfy, -1], [hip[1], rfx, rfy, 1]].map(([h, fx, fy, d]) => [h, joint(h[0], h[1], fx, fy - .035, .235, d, -.5), d]);
    legs.forEach(([h, k, d]) => {
      const kn = [k[0], k[1]], an = [k[2], k[3]];
      line(.05, '#f4f2f7', [an[0] - d * .008, an[1] + .012], [an[0] + d * .042, an[1] + .016]);
      line(.095, L.leg, h, kn); line(.078, L.leg, kn, [mix(kn[0], an[0], .9), mix(kn[1], an[1], .9)]);
      if (L.stripe) line(.011, L.stripe, [h[0] + d * .036, h[1]], [kn[0] + d * .032, kn[1]], [an[0] + d * .024, an[1] - .02]);
      lit(.085, h, kn, an);
    });
    const body = (a, b, w1, w2, col) => { const q = [at(-w1, a), at(w1, a), at(w2, b), at(-w2, b)]; c.fillStyle = c.strokeStyle = col; c.lineWidth = .03; c.beginPath(); q.forEach(([u, v], i) => i ? c.lineTo(u, v) : c.moveTo(u, v)); c.closePath(); c.fill(); c.stroke(); };
    body(.02, .12, .05, .046, L.crop ? L.skin : L.top); body(-.01, .015, .055, .055, L.leg);
    line(.05, L.skin, at(0, .26), at(0, .34)); body(L.crop ? .13 : .02, .27, L.crop ? .05 : .058, .076, L.top); lit(.12, at(.02, .05), at(.03, .25));
    const hd = at(sin * .15, .385), ball = (u, v, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(hd[0] + u, hd[1] + v, r, 0, 7); c.fill(); };
    if (L.cut === 'afro') ball(0, -.02, .088, L.hair);
    if (L.cut === 'pony') { line(.04, L.hair, [hd[0], hd[1] - .04], [hd[0] - .075 - lean * .2, hd[1] + .02], [hd[0] - .08 - lean * .45, hd[1] + .13]); ball(0, -.012, .06, L.hair); }
    if (L.cut === 'bun') { ball(0, -.075, .03, L.hair); ball(0, -.01, .058, L.hair); }
    if (L.cut === 'short') ball(0, -.014, .056, L.hair);
    c.fillStyle = L.skin; c.beginPath(); c.ellipse(hd[0], hd[1] + .008, .044, .054, lean * .6, 0, 7); c.fill();
    c.fillStyle = L.hair; c.beginPath(); c.ellipse(hd[0], hd[1] - .012, L.cut === 'beanie' ? .056 : .048, L.cut === 'beanie' ? .062 : .05, lean * .6, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    if (L.cut === 'beanie') line(.018, '#1d4c49', [hd[0] - .05, hd[1] - .012], [hd[0] + .05, hd[1] - .012]);
    [[sh[0], lx, ly, -1], [sh[1], rx, ry, 1]].forEach(([a, u, v, d]) => {
      const j = joint(a[0], a[1], neck[0] + u, neck[1] + v, .15, d, .5), el = [j[0], j[1]], ha = [j[2], j[3]];
      line(.05, L.skin, a, el); line(.04, L.skin, el, ha); line(.045, L.skin, ha, ha);
      if (L.sleeve === 1) line(.066, L.top, a, [mix(a[0], el[0], .62), mix(a[1], el[1], .62)]);
      if (L.sleeve === 2) { line(.068, L.top, a, el); line(.056, L.top, el, [mix(el[0], ha[0], .78), mix(el[1], ha[1], .78)]); }
      lit(.05, a, el, ha);
    });
    c.restore();
  }
  const rooms = new Map();
  function room(w, h, seed) { // the empty studio, drawn once per size and look
    const key = [w, h, seed].join(); if (rooms.has(key)) return rooms.get(key);
    const o = document.createElement('canvas'); o.width = w; o.height = h; const c = o.getContext('2d'), r = rnd(seed + 3), fl = h * .76, bh = Math.max(4, Math.min(w, h) / 30), bw = bh * 2.7, [l1, l2] = LIGHTS[seed % 4];
    c.fillStyle = '#3a1c17'; c.fillRect(0, 0, w, h);
    for (let y = 0, n = 0; y < fl; y += bh, n++) for (let x = -(n % 2) * bw / 2; x < w; x += bw) { const v = r(); c.fillStyle = `hsl(${10 + v * 10} ${38 + v * 14}% ${25 + r() * 12}%)`; c.fillRect(x + .6, y + .6, bw - 1.2, bh - 1.2); }
    const word = 'MOVE', fs = Math.min(h * .36, w * .3); c.font = `900 ${fs}px Figtree,Arial Black,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const wx = w * (seed % 3 === 1 ? .34 : .6), wy = fl + h * .015;
    c.fillStyle = '#3d0508'; c.fillText(word, wx + fs * .045, wy); c.fillStyle = '#a3121b'; c.fillText(word, wx, wy);
    c.save(); c.shadowColor = '#ffcf9a'; c.shadowBlur = fs * .09; c.strokeStyle = '#ffeccd'; c.lineCap = 'round'; c.lineWidth = fs * .042; c.setLineDash([.01, fs * .105]); c.strokeText(word, wx, wy); c.restore();
    let g = c.createLinearGradient(0, fl, 0, h); g.addColorStop(0, '#3b3038'); g.addColorStop(1, '#8d7c88'); c.fillStyle = g; c.fillRect(0, fl, w, h - fl); c.fillStyle = '#0006'; c.fillRect(0, fl - 1, w, Math.max(2, h * .012));
    c.globalCompositeOperation = 'overlay'; [[l1, .08], [l2, .95]].forEach(([col, x]) => { for (let i = 0; i < 2; i++) { g = c.createRadialGradient(w * x, h * .15, 0, w * x, h * .3, Math.max(w, h) * .75); g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
    c.globalCompositeOperation = 'screen'; [[.1, l1], [.27, '#fff2d8'], [.74, '#fff2d8'], [.92, l2]].forEach(([x, col], i) => { const y = h * (i % 2 ? .05 : .13), q = Math.min(w, h) * .2; g = c.createRadialGradient(w * x, y, 0, w * x, y, q); g.addColorStop(0, '#fff'); g.addColorStop(.14, col); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      g = c.createLinearGradient(0, y, 0, h); g.addColorStop(0, col + '38'); g.addColorStop(1, col + '00'); c.fillStyle = g; c.beginPath(); c.moveTo(w * x, y); c.lineTo(w * (x + (.5 - x) * .5) - h * .2, h); c.lineTo(w * (x + (.5 - x) * .5) + h * .2, h); c.fill(); });
    c.globalCompositeOperation = 'source-over'; rooms.set(key, o); return o;
  }
  function draw(c, w, h, t, seed, n = 1, size = .8) {
    c.drawImage(room(w, h, seed), 0, 0); const floor = h * .93, s = h * size, glow = LIGHTS[seed % 4][1], spread = Math.min(w * .27, s * .62), one = seed % LOOKS.length;
    const crew = [[0, 0, 1], [-1, -.035, .9], [1, -.035, .9]].slice(0, n).reverse(), slot = (n === 2 ? .5 : 0);
    crew.forEach(([k, dy, z]) => { const x = w / 2 + (k + slot) * spread, y = floor + dy * h, p = pose(seed, t - (k ? .05 : 0)), L = LOOKS[(one + (k + 3) * 2 + (k ? 1 : 0)) % LOOKS.length];
      c.save(); c.globalAlpha = .16; c.translate(0, 2 * y); c.scale(1, -1); dancer(c, x, y, s * z, p, L, seed % 2, glow); c.restore();
      c.fillStyle = '#0005'; c.beginPath(); c.ellipse(x, y, s * .22, s * .025, 0, 0, 7); c.fill(); dancer(c, x, y, s * z, p, L, seed % 2, glow); });
  }
  const cache = new Map();
  function still(seed, w, h, n, size, t) { const key = [seed, w, h, n, size].join(); if (!cache.has(key)) { const o = document.createElement('canvas'); o.width = w; o.height = h; draw(o.getContext('2d'), w, h, t ?? BEAT * (seed % 8) + .4, seed, n, size); cache.set(key, o.toDataURL('image/jpeg', .86)); } return cache.get(key); }
  return { draw, still, room, BEAT };
})();
