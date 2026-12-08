/* Tuguldur Plus: 3D "dollhouse" models traced from the sales office's floor plans.
   Room areas are the official figures printed on each plan; wall positions are traced
   from the plan images (pixel boxes), then scaled so the rooms add up to those areas. */
(function () {
  const PLANS3D = {
    F: { title: 'F загвар', area: 64.66, rooms: [
      { n: 'Үүдний хэсэг', a: 7.56, t: 'hall', r: [[128, 203, 240, 272], [200, 272, 240, 350]] },
      { n: 'Ариун цэврийн өрөө', a: 5.63, t: 'bath', r: [[128, 272, 200, 370]] },
      { n: 'Унтлагын өрөө', a: 16.53, t: 'bed', r: [[240, 258, 420, 350]] },
      { n: 'Зочны өрөө, гал тогоо', a: 32.96, t: 'living', r: [[200, 350, 420, 458], [128, 370, 200, 458]] },
      { n: 'Тагт', a: 1.97, t: 'balcony', r: [[420, 258, 470, 350]] }
    ] },
    CK: { title: 'C|K загвар', area: 81.31, rooms: [
      { n: 'Үүдний хэсэг', a: 7.11, t: 'hall', r: [[360, 80, 410, 150]] },
      { n: 'Ариун цэврийн өрөө', a: 4.88, t: 'bath', r: [[415, 80, 482, 120]] },
      { n: 'Мастер ариун цэврийн өрөө', a: 5.15, t: 'bath', r: [[488, 80, 545, 130]] },
      { n: 'Зочны өрөө, гал тогоо', a: 26.53, t: 'living', r: [[410, 120, 482, 290]] },
      { n: 'Мастер унтлагын өрөө', a: 20.27, t: 'bed', r: [[337, 155, 410, 268]] },
      { n: 'Унтлагын өрөө', a: 15.44, t: 'bed', r: [[482, 135, 545, 288]] },
      { n: 'Тагт', a: 1.91, t: 'balcony', r: [[337, 280, 400, 310]] }
    ] },
    BL: { title: 'B|L загвар', area: 88.88, rooms: [
      { n: 'Ариун цэврийн өрөө', a: 4.39, t: 'bath', r: [[128, 152, 215, 215]] },
      { n: 'Мастер ариун цэврийн өрөө', a: 5.22, t: 'bath', r: [[400, 152, 468, 215]] },
      { n: 'Агуулах', a: 2.31, t: 'store', r: [[400, 215, 468, 258]] },
      { n: 'Үүдний хэсэг', a: 3.64, t: 'hall', r: [[330, 152, 400, 258]] },
      { n: 'Зочны өрөө, гал тогоо', a: 34.08, t: 'living', r: [[232, 152, 330, 410]] },
      { n: 'Мастер унтлагын өрөө', a: 20.96, t: 'bed', r: [[128, 215, 232, 410]] },
      { n: 'Унтлагын өрөө', a: 16.35, t: 'bed', r: [[338, 258, 468, 410]] },
      { n: 'Тагт', a: 1.91, t: 'balcony', r: [[340, 410, 440, 465]] }
    ] },
    ADG: { title: 'A|D|G загвар', area: 109.70, rooms: [
      { n: 'Зочны өрөө, гал тогоо', a: 45.44, t: 'living', r: [[72, 275, 245, 435]] },
      { n: 'Ариун цэврийн өрөө', a: 3.95, t: 'bath', r: [[248, 285, 300, 340]] },
      { n: 'Хувцасны өрөө', a: 6.14, t: 'store', r: [[300, 285, 365, 340]] },
      { n: 'Мастер ариун цэврийн өрөө', a: 5.22, t: 'bath', r: [[300, 352, 365, 392]] },
      { n: 'Үүдний хэсэг', a: 15.10, t: 'hall', r: [[245, 340, 300, 435], [300, 392, 400, 435], [365, 340, 400, 392]] },
      { n: 'Унтлагын өрөө', a: 12.47, t: 'bed', r: [[365, 285, 505, 340]] },
      { n: 'Мастер унтлагын өрөө', a: 19.43, t: 'bed', r: [[400, 345, 505, 435]] },
      { n: 'Тагт', a: 1.99, t: 'balcony', r: [[505, 300, 545, 350]] }
    ] },
    CFI: { title: 'C|F|I загвар', area: 109.56, rooms: [
      { n: 'Зочны өрөө, гал тогоо', a: 45.39, t: 'living', r: [[82, 283, 245, 435]] },
      { n: 'Үүдний хэсэг', a: 15.04, t: 'hall', r: [[245, 283, 385, 318], [245, 318, 305, 370], [365, 318, 385, 370]] },
      { n: 'Мастер ариун цэврийн өрөө', a: 5.19, t: 'bath', r: [[305, 318, 365, 360]] },
      { n: 'Ариун цэврийн өрөө', a: 4.00, t: 'bath', r: [[255, 370, 305, 425]] },
      { n: 'Хувцасны өрөө', a: 6.12, t: 'store', r: [[305, 370, 365, 425]] },
      { n: 'Унтлагын өрөө', a: 12.47, t: 'bed', r: [[385, 285, 505, 345]] },
      { n: 'Мастер унтлагын өрөө', a: 19.37, t: 'bed', r: [[370, 350, 505, 435]] },
      { n: 'Тагт', a: 1.98, t: 'balcony', r: [[505, 355, 540, 405]] }
    ] }
  };
  const COL = { living: 0xa9825d, bed: 0x9c7756, bath: 0xbcc6cf, hall: 0xa88f72, store: 0x937e67, balcony: 0xc9d3db };

  function prep(p) {
    let px = 0, minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    p.rooms.forEach(r => r.r.forEach(([a, b, c, d]) => { px += (c - a) * (d - b); minx = Math.min(minx, a); miny = Math.min(miny, b); maxx = Math.max(maxx, c); maxy = Math.max(maxy, d); }));
    const tot = p.rooms.reduce((s, r) => s + r.a, 0), s = Math.sqrt(tot / px);
    return { s, cx: (minx + maxx) / 2, cy: (miny + maxy) / 2, w: (maxx - minx) * s, d: (maxy - miny) * s };
  }
  // wall segments: rect edges minus the parts shared with another rect of the same room
  function walls(room) {
    const segs = [];
    const sub = (lo, hi, cuts) => { let parts = [[lo, hi]]; cuts.forEach(([a, b]) => { parts = parts.flatMap(([x, y]) => (b <= x || a >= y) ? [[x, y]] : [[x, Math.max(x, a)], [Math.min(y, b), y]].filter(([u, v]) => v - u > 1)); }); return parts; };
    room.r.forEach((R, i) => {
      const [x0, y0, x1, y1] = R, others = room.r.filter((_, j) => j !== i);
      const hz = (y) => { const cuts = others.filter(o => o[1] === y || o[3] === y).map(o => [o[0], o[2]]); sub(x0, x1, cuts).forEach(([a, b]) => segs.push([a, y, b, y])); };
      const vt = (x) => { const cuts = others.filter(o => o[0] === x || o[2] === x).map(o => [o[1], o[3]]); sub(y0, y1, cuts).forEach(([a, b]) => segs.push([x, a, x, b])); };
      hz(y0); hz(y1); vt(x0); vt(x1);
    });
    return segs;
  }
  function label(T, text, sub) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d');
    g.fillStyle = 'rgba(19,35,63,.9)'; const r = 28; g.beginPath(); g.moveTo(r, 8); g.arcTo(504, 8, 504, 152, r); g.arcTo(504, 152, 8, 152, r); g.arcTo(8, 152, 8, 8, r); g.arcTo(8, 8, 504, 8, r); g.fill();
    g.fillStyle = '#fff'; g.font = '700 40px Montserrat, sans-serif'; g.textAlign = 'center'; g.fillText(text.length > 22 ? text.slice(0, 21) + '…' : text, 256, 70);
    g.fillStyle = '#e2c98f'; g.font = '800 44px Montserrat, sans-serif'; g.fillText(sub, 256, 126);
    const t = new T.CanvasTexture(c); t.anisotropy = 4;
    const sp = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(1.9, .6, 1); sp.renderOrder = 10; return sp;
  }

  let state = null;
  function build(key, host, opts = {}) {
    const T = window.THREE; if (!T) return null;
    const p = PLANS3D[key], g = prep(p);
    const W = host.clientWidth || 600, H = host.clientHeight || 420;
    const ren = new T.WebGLRenderer({ antialias: true, alpha: true }); ren.setPixelRatio(Math.min(devicePixelRatio, 1.6)); ren.setSize(W, H);
    ren.shadowMap.enabled = true; host.innerHTML = ''; host.appendChild(ren.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(40, W / H, .1, 200);
    sc.add(new T.HemisphereLight(0xffffff, 0x8a7a66, .55));
    const sun = new T.DirectionalLight(0xfff1dc, .6); sun.position.set(6, 12, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    const sh = Math.max(g.w, g.d); Object.assign(sun.shadow.camera, { left: -sh, right: sh, top: sh, bottom: -sh }); sc.add(sun);
    const grp = new T.Group(); sc.add(grp);
    const X = x => (x - g.cx) * g.s, Z = y => (y - g.cy) * g.s;
    const wallH = opts.wallH || 1.15, wt = .14;
    const wm = new T.MeshStandardMaterial({ color: 0xe6e1d8, roughness: .9 }), cap = new T.MeshStandardMaterial({ color: 0x13233f, roughness: .7 });
    const glass = new T.MeshStandardMaterial({ color: 0x9fc3e0, transparent: true, opacity: .35, roughness: .1 });
    const base = new T.Mesh(new T.BoxGeometry(g.w + .6, .18, g.d + .6), new T.MeshStandardMaterial({ color: 0x2b3a52, roughness: 1 }));
    base.position.y = -.1; base.receiveShadow = true; grp.add(base);
    const seen = new Set(), labels = [];
    p.rooms.forEach(room => {
      room.r.forEach(([x0, y0, x1, y1]) => {
        const f = new T.Mesh(new T.BoxGeometry((x1 - x0) * g.s, .04, (y1 - y0) * g.s), new T.MeshStandardMaterial({ color: COL[room.t], roughness: .8 }));
        f.position.set(X((x0 + x1) / 2), .02, Z((y0 + y1) / 2)); f.receiveShadow = true; f.userData.room = room; grp.add(f);
      });
      walls(room).forEach(([a, b, c, d]) => {
        const k = [Math.round(a), Math.round(b), Math.round(c), Math.round(d)].join(','); if (seen.has(k)) return; seen.add(k);
        const len = Math.hypot(c - a, d - b) * g.s, isB = room.t === 'balcony';
        const m = new T.Mesh(new T.BoxGeometry(b === d ? len + wt : wt, isB ? .9 : wallH, b === d ? wt : len + wt), isB ? glass : wm);
        m.position.set(X((a + c) / 2), (isB ? .9 : wallH) / 2 + .04, Z((b + d) / 2)); m.castShadow = !isB; m.receiveShadow = true; grp.add(m);
        if (!isB) { const t = new T.Mesh(new T.BoxGeometry(m.geometry.parameters.width, .02, m.geometry.parameters.depth), cap); t.position.set(m.position.x, wallH + .05, m.position.z); grp.add(t); }
      });
      // simple furniture hints
      const big = room.r.reduce((A, R) => (R[2] - R[0]) * (R[3] - R[1]) > (A[2] - A[0]) * (A[3] - A[1]) ? R : A, room.r[0]);
      const bw = (big[2] - big[0]) * g.s, bd = (big[3] - big[1]) * g.s, cx = X((big[0] + big[2]) / 2), cz = Z((big[1] + big[3]) / 2);
      const box = (w, h, d, col, x, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color: col, roughness: .85 })); m.position.set(x, h / 2 + .04, z); m.castShadow = true; grp.add(m); };
      if (room.t === 'bed' && bw > 2 && bd > 2) { const r90 = bw < bd; box(r90 ? 1.6 : 2, .45, r90 ? 2 : 1.6, 0xffffff, cx, cz); box(r90 ? 1.6 : .3, .7, r90 ? .3 : 1.6, 0x8a6a4c, r90 ? cx : cx - 1.15, r90 ? cz - 1.15 : cz); }
      if (room.t === 'living' && bw > 2.4 && bd > 2.4) { const r90 = bw < bd; box(r90 ? .9 : 2.2, .45, r90 ? 2.2 : .9, 0x7d8a99, cx + (r90 ? -bw / 2 + .6 : 0), cz + (r90 ? 0 : bd / 2 - .6)); box(1.1, .4, .6, 0x5a4636, cx, cz); }
      if (room.t === 'bath') box(Math.min(.6, bw * .5), .8, Math.min(.5, bd * .5), 0xffffff, cx, cz);
      const lb = label(T, room.n, room.a.toFixed(2) + ' м²');
      const lx = room.r.reduce((s, R) => s + (R[0] + R[2]) / 2 * (R[2] - R[0]) * (R[3] - R[1]), 0) / room.r.reduce((s, R) => s + (R[2] - R[0]) * (R[3] - R[1]), 0);
      const lz = room.r.reduce((s, R) => s + (R[1] + R[3]) / 2 * (R[2] - R[0]) * (R[3] - R[1]), 0) / room.r.reduce((s, R) => s + (R[2] - R[0]) * (R[3] - R[1]), 0);
      lb.position.set(X(lx), wallH + .9, Z(lz)); lb.scale.multiplyScalar((room.a < 6 ? .75 : 1.1) * Math.max(1, Math.max(g.w, g.d) / 9)); grp.add(lb); labels.push(lb);
    });
    // orbit
    let th = .7, ph = .95, dist = Math.min(40, Math.max(8, Math.max(g.w, g.d) * 1.75 / Math.min(1.25, Math.max(.75, W / H)))), drag = null, auto = !opts.still, raf = 0, vis = true, last = 0;
    const place = () => { cam.position.set(Math.sin(th) * Math.sin(ph) * dist, Math.cos(ph) * dist, Math.cos(th) * Math.sin(ph) * dist); cam.lookAt(0, .3, 0); };
    const cvs = ren.domElement; cvs.style.touchAction = 'none'; cvs.style.cursor = 'grab';
    const pts = new Map(); let pinch = 0;
    cvs.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY]; auto = false; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = 'grabbing'; });
    cvs.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) dist = Math.min(40, Math.max(4, dist * pinch / d)); pinch = d; return; }
      if (!drag) return; th -= (e.clientX - drag[0]) * .008; ph = Math.min(1.45, Math.max(.25, ph - (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY];
    });
    const up = e => { pts.delete(e.pointerId); pinch = 0; drag = pts.size ? [...pts.values()][0] : null; cvs.style.cursor = 'grab'; };
    cvs.addEventListener('pointerup', up); cvs.addEventListener('pointercancel', up);
    cvs.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(40, Math.max(4, dist * (1 + Math.sign(e.deltaY) * .08))); }, { passive: false });
    const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; }); io.observe(host);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = t => { raf = requestAnimationFrame(loop); if (!vis || document.hidden) return; if (t - last < 30) return; last = t; if (auto && !reduce) th += .004; place(); ren.render(sc, cam); };
    place(); ren.render(sc, cam); raf = requestAnimationFrame(loop);
    const onR = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(onR); ro.observe(host);
    return { p, dispose() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); ren.dispose(); host.innerHTML = ''; }, top() { th = 0; ph = .12; auto = false; }, iso() { th = .7; ph = .95; } };
  }
  window.Plan3D = { PLANS3D, build };
})();
