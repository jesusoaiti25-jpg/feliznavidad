/* =========================================================================
   MOTOR 3D ASCII DE MAPACHES NAVIDEÑOS (BUCLE INFINITO SIN HUD)
   ========================================================================= */
(function () {
  const CW = 5, CH = 8;
  const COLS = 148, ROWS = 98;
  const W = COLS * CW, H = ROWS * CH;
  const WORD = 'FELIZNAVIDAD';
  const GREETING = 'FELIZ NAVIDAD';

  const T_GROUND = [0.0, 0.45];
  const T_TREE   = [0.2, 1.80];
  const T_LIGHT  = [1.4, 2.40];
  const T_ORN    = [1.5, 2.50];
  const T_STAR   = [2.2, 2.75];
  const T_GIFT   = [2.0, 2.90];
  const T_RACC   = [2.3, 3.50];
  const T_TEXT   = [3.6, 4.60];
  const T_END    = 11.5;
  const SPEED    = 1.6;
  const TILT     = 0.21;
  const CT = Math.cos(TILT), ST = Math.sin(TILT);

  const BG_RGB = [72, 122, 136];
  const OUTLINE_RGB = [18, 23, 41];

  const _L = [-0.50, 0.62, 0.62];
  const _LN = Math.hypot(..._L);
  const [LX, LY, LZ] = _L.map(v => v / _LN);

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(42);
  function randn() {
    const u = 1 - rand();
    const v = rand();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  const ramp = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const ease = (x) => 1 - Math.pow(1 - x, 3);

  const TIER_SPANS = [[0.00, 0.42], [0.28, 0.72], [0.56, 1.00]];
  const TIER_RMAX = [0.46, 0.38, 0.27];
  function treeRadius(h) {
    let r = 0;
    for (let i = 0; i < 3; i++) {
      const [bot, top] = TIER_SPANS[i];
      const rmax = TIER_RMAX[i];
      if (h >= bot && h <= top) {
        const u = Math.max(0, Math.min(1, (h - bot) / (top - bot)));
        const val = rmax * Math.pow(1 - u, 1.12);
        if (val > r) r = val;
      }
    }
    return r;
  }

  const [G_SNOW_MOUND, G_GIFT, G_TREE, G_TREE_SNOW, G_GARLAND,
         G_LIGHT, G_ORN, G_TOAST, G_RACCOON, G_CANDY] = [0,1,2,3,4,5,6,7,8,9];

  const pts = [];

  function addPoint(x, y, z, r, g, b, typ, hn = 0, ch = '█', nx = 0, ny = 1, nz = 0, bias = 0, grp = 0, blink = false, tail = 0) {
    pts.push({
      x, y, z,
      r, g, b,
      typ, hn,
      ph: rand(),
      ch,
      nx, ny, nz,
      bias, grp, blink, tail
    });
  }

  function rotY(x, y, z, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return [x * c + z * s, y, -x * s + z * c];
  }

  function addEllipsoid(center, radii, n, color, typ, hnVal = 0.5, ch = '█', yaw = 0, shell = 0.82, bias = 0, grp = 0, blink = false, tail = 0) {
    const [cx, cy, cz] = center;
    const [rx, ry, rz] = radii;
    for (let i = 0; i < n; i++) {
      let ux = randn(), uy = randn(), uz = randn();
      const len = Math.hypot(ux, uy, uz) + 1e-6;
      ux /= len; uy /= len; uz /= len;
      const rad = shell + (1 - shell) * rand();
      let ox = ux * rad * rx, oy = uy * rad * ry, oz = uz * rad * rz;
      let nx = ux / rx, ny = uy / ry, nz = uz / rz;
      const nlen = Math.hypot(nx, ny, nz) + 1e-6;
      nx /= nlen; ny /= nlen; nz /= nlen;
      if (yaw !== 0) {
        [ox, oy, oz] = rotY(ox, oy, oz, yaw);
        [nx, ny, nz] = rotY(nx, ny, nz, yaw);
      }
      addPoint(cx + ox, cy + oy, cz + oz, color[0], color[1], color[2], typ, hnVal, ch, nx, ny, nz, bias, grp, blink, tail);
    }
  }

  function addBox(center, size, n, cBox, cRib, typ, hnVal = 0.5, lidOnly = false, openTop = false, bow = true) {
    const [cx, cy, cz] = center;
    const [sx, sy, sz] = size;
    for (let i = 0; i < n; i++) {
      const d = [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1];
      let ax = 0;
      if (Math.abs(d[1]) > Math.abs(d[ax])) ax = 1;
      if (Math.abs(d[2]) > Math.abs(d[ax])) ax = 2;
      const sign = d[ax] >= 0 ? 1 : -1;
      d[ax] = sign;
      if (openTop && ax === 1 && sign > 0) continue;
      const nrm = [0, 0, 0];
      nrm[ax] = sign;
      const ribbon = Math.abs(d[0]) < 0.30 || Math.abs(d[2]) < 0.30;
      const col = ribbon ? cRib : cBox;
      addPoint(
        cx + d[0] * sx / 2,
        cy + d[1] * sy / 2,
        cz + d[2] * sz / 2,
        col[0], col[1], col[2],
        typ, hnVal, '█', nrm[0], nrm[1], nrm[2]
      );
    }
    if (bow && !lidOnly && !openTop) {
      for (const s of [-1, 1]) {
        addEllipsoid([cx + s * 0.020, cy + sy / 2 + 0.012, cz], [0.024, 0.015, 0.014], 110, cRib, typ, hnVal, '█', 0, 0.82, 0.01);
      }
      addEllipsoid([cx, cy + sy / 2 + 0.010, cz], [0.008, 0.009, 0.009], 40, cRib, typ, hnVal, '█', 0, 0.82, 0.02);
    }
  }

  function addCandyCane(base, direction, length = 0.075, hook = 0.026) {
    const [bx, by, bz] = base;
    const dx = Math.cos(direction), dz = Math.sin(direction);
    const px = -dz, pz = dx;
    const path = [];
    for (let i = 0; i < 36; i++) {
      const s = (i / 35) * length;
      path.push([bx + s * dx, by, bz + s * dz]);
    }
    const ex = bx + length * dx, ez = bz + length * dz;
    const c0x = ex + px * hook, c0z = ez + pz * hook;
    for (let i = 0; i < 30; i++) {
      const a = (i / 29) * Math.PI;
      path.push([
        c0x + hook * (-px * Math.cos(a) + dx * Math.sin(a)),
        by,
        c0z + hook * (-pz * Math.cos(a) + dz * Math.sin(a))
      ]);
    }
    for (let i = 0; i < path.length; i++) {
      const stripe = Math.floor(i / 4) % 2 === 0;
      const col = stripe ? [0.96, 0.16, 0.26] : [1.0, 1.0, 1.0];
      for (let k = 0; k < 6; k++) {
        addPoint(
          path[i][0] + randn() * 0.004,
          path[i][1] + randn() * 0.0056,
          path[i][2] + randn() * 0.004,
          col[0], col[1], col[2],
          G_CANDY, 0, '█', 0, 1, 0, 0.02
        );
      }
    }
  }

  (function buildScene() {
    const mounds = [
      [-0.29, -0.45, 0.14, 0.26, 0.034, 0.19, 3200],
      [0.02, -0.45, 0.06, 0.24, 0.030, 0.17, 2400],
      [0.30, -0.45, 0.15, 0.24, 0.034, 0.19, 3000],
      [-0.04, -0.46, 0.32, 0.22, 0.026, 0.11, 1600],
    ];
    for (const [mx, my, mz, rx, ry, rz, cnt] of mounds) {
      addEllipsoid([mx, my, mz], [rx, ry, rz], cnt, [0.92, 0.95, 1.0], G_SNOW_MOUND, 0, '█', 0, 0.9);
    }

    addCandyCane([-0.52, -0.405, 0.22], 0.5);
    addCandyCane([-0.30, -0.41, 0.31], -0.4);

    addBox([-0.04, -0.39, 0.30], [0.12, 0.11, 0.12], 2200, [0.18, 0.80, 0.68], [1.0, 0.55, 0.42], G_GIFT);
    addBox([0.25, -0.375, 0.22], [0.17, 0.13, 0.15], 2600, [0.65, 0.14, 0.34], [0.95, 0.70, 0.28], G_GIFT, 0.5, false, true);
    addBox([0.36, -0.285, 0.12], [0.13, 0.022, 0.11], 900, [0.68, 0.15, 0.34], [1.0, 0.76, 0.28], G_GIFT, 0.5, true, false);

    for (let i = 0; i < 24000; i++) {
      const h = Math.pow(rand(), 0.86);
      const rmax = treeRadius(h);
      const rad = rmax * Math.pow(rand(), 0.42);
      const ang = rand() * 2 * Math.PI;
      const shade0 = 0.55 + 0.45 * (rad / (rmax + 1e-5));
      let nx = Math.cos(ang) + randn() * 0.12;
      let ny = 0.55 + randn() * 0.12;
      let nz = Math.sin(ang) + randn() * 0.12;
      const nl = Math.hypot(nx, ny, nz);
      addPoint(
        rad * Math.cos(ang), -0.36 + h * 0.72, rad * Math.sin(ang),
        0.12 * shade0, 0.80 * shade0, 0.52 * shade0,
        G_TREE, h, 'F', nx / nl, ny / nl, nz / nl
      );
    }

    const snowPatches = [
      [0.16, 2.3, 0.074], [0.19, 2.6, 0.064], [0.35, 0.4, 0.070],
      [0.52, -0.3, 0.064], [0.55, 2.8, 0.060], [0.72, 1.1, 0.054],
      [0.30, 3.9, 0.066], [0.46, 4.8, 0.060],
    ];
    for (const [phVal, pang, prad] of snowPatches) {
      const rr = treeRadius(phVal) * 0.96;
      addEllipsoid([rr * Math.cos(pang), -0.36 + phVal * 0.72, rr * Math.sin(pang)], [prad, prad * 0.52, prad], 260, [0.92, 0.96, 1.0], G_TREE_SNOW, phVal, '█');
    }

    for (let i = 0; i < 1400; i++) {
      const h = 0.06 + (i / 1399) * 0.86;
      const ang = h * 11.5 * Math.PI + 0.6;
      const rad = treeRadius(h) * 1.045;
      let nx = Math.cos(ang), ny = 0.3, nz = Math.sin(ang);
      const nl = Math.hypot(nx, ny, nz);
      addPoint(rad * Math.cos(ang), -0.36 + h * 0.72, rad * Math.sin(ang), 1.0, 0.56, 0.42, G_GARLAND, h, '█', nx / nl, ny / nl, nz / nl, 0.01);
    }

    for (let i = 0; i < 300; i++) {
      const h = 0.06 + rand() * 0.88;
      const ang = rand() * 2 * Math.PI;
      const rad = treeRadius(h) * 1.055;
      addPoint(rad * Math.cos(ang), -0.36 + h * 0.72, rad * Math.sin(ang), 1.0, 0.96, 0.45, G_LIGHT, h, '@', 0, 1, 0, 0.02);
    }

    for (let i = 0; i < 200; i++) {
      const h = 0.08 + rand() * 0.84;
      const ang = rand() * 2 * Math.PI;
      const rad = treeRadius(h) * 1.05;
      let nx = Math.cos(ang), ny = 0.2, nz = Math.sin(ang);
      const nl = Math.hypot(nx, ny, nz);
      addPoint(rad * Math.cos(ang), -0.36 + h * 0.72, rad * Math.sin(ang), 0.96, 0.15, 0.25, G_ORN, h, '█', nx / nl, ny / nl, nz / nl, 0.02);
    }

    for (let i = 0; i < 1400; i++) {
      const tx = (rand() - 0.5) * 0.115;
      const ty = (rand() - 0.5) * 0.115;
      const topArch = 0.056 + (ty > 0.018 ? 0.014 : 0);
      const bite = ((tx - 0.055) ** 2 + (ty + 0.01) ** 2) < (0.022 ** 2);
      if (Math.abs(tx) <= topArch && Math.abs(ty) <= 0.056 && !bite) {
        const isCrust = (Math.abs(tx) > topArch - 0.011) || (Math.abs(ty) > 0.044);
        const isSnowTop = (ty > 0.036) && (tx > -0.02);
        const c = isSnowTop ? [0.92, 0.96, 1.0] : (isCrust ? [0.92, 0.46, 0.28] : [1.0, 0.94, 0.76]);
        addPoint(tx * 0.85, 0.350 + ty * 0.85, 0, c[0], c[1], c[2], G_TOAST, 0, '█', 0, 1, 0, 0.5);
      }
    }

    const FUR = [0.70, 0.62, 0.70];
    const FUR_BODY = [0.62, 0.55, 0.64];
    const FUR_LIGHT = [0.90, 0.85, 0.90];
    const FUR_DARK = [0.14, 0.10, 0.19];
    const WHITE = [0.98, 0.97, 1.0];
    const BLACK = [0.04, 0.03, 0.07];
    const HAT_RED = [0.76, 0.13, 0.31];
    const NOSE_PINK = [0.98, 0.50, 0.60];
    const EAR_IN = [0.55, 0.36, 0.50];
    const MOUTH = [0.30, 0.07, 0.16];

    function rp(org, sc, yaw, c, r, n, color, hn, grp, bias = 0, blink = false, tail = 0) {
      const [rx, ry, rz] = rotY(c[0] * sc, c[1] * sc, c[2] * sc, yaw);
      addEllipsoid(
        [org[0] + rx, org[1] + ry, org[2] + rz],
        [r[0] * sc, r[1] * sc, r[2] * sc],
        Math.floor(n * Math.max(1, sc) ** 2),
        color, G_RACCOON, Math.min(hn, 0.98), '█', yaw, 0.82, bias + 0.07, grp, blink, tail
      );
    }

    function raccoonHead(org, sc, yaw, grp, hn0, hat = true, hatDir = -1, mouth = 'none', eyes = 'open') {
      const rr = (c, r, n, col, hn = hn0, bias = 0, blink = false) => rp(org, sc, yaw, c, r, n, col, hn, grp, bias, blink, 0);
      rr([0, 0, 0], [0.062, 0.052, 0.056], 850, FUR);
      for (const s of [-1, 1]) rr([s * 0.048, -0.018, 0.016], [0.022, 0.020, 0.030], 110, FUR_LIGHT, hn0, 0.005);
      if (!hat) {
        for (const s of [-1, 1]) {
          rr([s * 0.043, 0.052, -0.004], [0.019, 0.025, 0.014], 120, FUR);
          rr([s * 0.043, 0.053, 0.005], [0.010, 0.015, 0.007], 45, EAR_IN, hn0, 0.01);
        }
      }
      rr([0, 0.008, 0.046], [0.057, 0.020, 0.016], 320, FUR_DARK, hn0, 0.01);
      for (const s of [-1, 1]) {
        if (eyes === 'open') {
          rr([s * 0.024, 0.010, 0.056], [0.014, 0.013, 0.007], 85, WHITE, hn0, 0.03);
          rr([s * 0.025, 0.008, 0.0625], [0.0075, 0.0085, 0.004], 40, BLACK, hn0, 0.045, true);
          rr([s * 0.022, 0.013, 0.0655], [0.0025, 0.0025, 0.002], 8, WHITE, hn0, 0.05);
        } else {
          rr([s * 0.024, 0.010, 0.058], [0.015, 0.0035, 0.006], 45, BLACK, hn0, 0.045);
        }
      }
      rr([0, -0.022, 0.046], [0.031, 0.023, 0.022], 200, FUR_LIGHT, hn0, 0.02);
      rr([0, -0.012, 0.066], [0.010, 0.007, 0.007], 35, BLACK, hn0, 0.04);
      if (mouth === 'open' || mouth === 'tongue') rr([0, -0.036, 0.060], [0.012, 0.011, 0.008], 40, MOUTH, hn0, 0.04);
      if (mouth === 'tongue') rr([0, -0.043, 0.064], [0.008, 0.007, 0.006], 28, NOSE_PINK, hn0, 0.05);
      if (hat) {
        rr([0, 0.042, 0], [0.068, 0.015, 0.062], 320, WHITE, hn0 + 0.03, 0.02);
        rr([hatDir * 0.008, 0.074, -0.008], [0.052, 0.040, 0.050], 340, HAT_RED, hn0 + 0.05, 0.015);
        rr([hatDir * 0.030, 0.102, -0.022], [0.038, 0.034, 0.038], 240, HAT_RED, hn0 + 0.06, 0.015);
        rr([hatDir * 0.058, 0.112, -0.040], [0.028, 0.026, 0.028], 170, HAT_RED, hn0 + 0.07, 0.015);
        rr([hatDir * 0.082, 0.098, -0.050], [0.020, 0.020, 0.020], 100, WHITE, hn0 + 0.08, 0.02);
      }
    }

    function raccoonTail(org, sc, yaw, grp, hn0, start, step, n = 6, rad = [0.028, 0.024, 0.028]) {
      for (let k = 0; k < n; k++) {
        const c = [start[0] + step[0] * k, start[1] + step[1] * k, start[2] + step[2] * k];
        const col = k % 2 === 0 ? FUR_DARK : FUR_BODY;
        const mult = 0.8 + 0.25 * Math.sin(Math.PI * k / (n - 1));
        rp(org, sc, yaw, c, [rad[0] * mult, rad[1] * mult, rad[2] * mult], 135, col, hn0 - 0.12, grp, 0, false, k + 1);
      }
    }

    const o1 = [-0.290, 0.090, 0.20], s1 = 0.95, y1 = 0.55;
    raccoonHead(o1, s1, y1, 1, 0.50, true, -1, 'none');
    rp(o1, s1, y1, [-0.03, -0.12, -0.04], [0.070, 0.110, 0.062], 900, FUR_BODY, 0.30, 1);
    rp(o1, s1, y1, [-0.01, -0.10, 0.02], [0.045, 0.075, 0.040], 340, FUR_LIGHT, 0.32, 1, 0.01);
    rp(o1, s1, y1, [0.075, -0.005, -0.010], [0.046, 0.017, 0.017], 140, FUR_BODY, 0.55, 1);
    rp(o1, s1, y1, [0.118, 0.003, -0.010], [0.017, 0.016, 0.016], 55, FUR_DARK, 0.58, 1, 0.01);
    rp(o1, s1, y1, [0.070, -0.095, 0.000], [0.042, 0.017, 0.017], 130, FUR_BODY, 0.50, 1);
    rp(o1, s1, y1, [0.110, -0.092, 0.000], [0.016, 0.015, 0.015], 50, FUR_DARK, 0.52, 1, 0.01);
    for (const s of [-1, 1]) {
      rp(o1, s1, y1, [s * 0.022 + 0.01, -0.215, 0.004], [0.022, 0.040, 0.026], 140, FUR_BODY, 0.28, 1);
      rp(o1, s1, y1, [s * 0.022 + 0.015, -0.250, 0.016], [0.022, 0.012, 0.030], 65, FUR_DARK, 0.26, 1, 0.01);
    }
    raccoonTail(o1, s1, y1, 1, 0.50, [-0.095, -0.135, -0.055], [-0.020, -0.024, -0.012]);

    const o2 = [0.340, 0.000, 0.24], s2 = 0.90, y2 = -0.40;
    raccoonHead(o2, s2, y2, 2, 0.50, true, 1, 'open');
    rp(o2, s2, y2, [0.02, -0.115, -0.04], [0.068, 0.090, 0.060], 720, FUR_BODY, 0.30, 2);
    rp(o2, s2, y2, [0.00, -0.100, 0.010], [0.040, 0.060, 0.035], 270, FUR_LIGHT, 0.32, 2, 0.01);
    rp(o2, s2, y2, [-0.070, -0.040, 0.025], [0.042, 0.016, 0.016], 120, FUR_BODY, 0.55, 2);
    rp(o2, s2, y2, [-0.108, -0.034, 0.025], [0.016, 0.015, 0.015], 50, FUR_DARK, 0.58, 2, 0.01);
    raccoonTail(o2, s2, y2, 2, 0.50, [0.07, -0.16, -0.06], [0.026, -0.010, -0.004]);

    const o3 = [-0.380, -0.385, 0.20], s3 = 1.0, y3 = 0.28;
    raccoonHead(o3, s3, y3, 3, 0.45, false, -1, 'tongue', 'closed');
    rp(o3, s3, y3, [0.150, -0.010, -0.025], [0.120, 0.052, 0.062], 900, FUR_BODY, 0.30, 3);
    rp(o3, s3, y3, [0.150, 0.022, 0.010], [0.092, 0.030, 0.042], 380, FUR_LIGHT, 0.32, 3, 0.01);
    for (const [px, h_] of [[0.075, 0.050], [0.205, 0.040]]) {
      rp(o3, s3, y3, [px, 0.060, 0.030], [0.016, 0.045, 0.016], 100, FUR_BODY, 0.45, 3);
      rp(o3, s3, y3, [px + 0.004, 0.060 + h_ + 0.02, 0.030], [0.018, 0.016, 0.018], 55, FUR_DARK, 0.48, 3, 0.01);
    }
    rp(o3, s3, y3, [0.020, 0.018, 0.075], [0.038, 0.014, 0.014], 75, FUR_BODY, 0.46, 3);
    rp(o3, s3, y3, [-0.018, 0.020, 0.080], [0.015, 0.014, 0.014], 45, FUR_DARK, 0.48, 3, 0.01);
    raccoonTail(o3, s3, y3, 3, 0.50, [0.255, -0.010, -0.030], [0.026, 0.006, 0.000], 6, [0.026, 0.028, 0.030]);

    const o4 = [0.250, -0.262, 0.22], s4 = 1.0, y4 = 0.0;
    raccoonHead(o4, s4, y4, 4, 0.55, false, -1, 'none');
    for (const s of [-1, 1]) {
      rp(o4, s4, y4, [s * 0.060, -0.072, 0.040], [0.017, 0.013, 0.017], 55, FUR_DARK, 0.60, 4, 0.02);
    }
    rp(o4, s4, y4, [0.036, -0.040, 0.068], [0.026, 0.020, 0.021], 140, [1.0, 0.90, 0.25], 0.65, 4, 0.05);
    rp(o4, s4, y4, [0.044, -0.038, 0.076], [0.007, 0.006, 0.004], 15, WHITE, 0.66, 4, 0.06);
  })();

  const snowParticles = Array.from({ length: 100 }, () => ({
    r0: rand() * ROWS,
    c0: rand() * COLS,
    speed: 3.0 + rand() * 4.5,
    phase: rand() * 10,
    ch: ['.', '+', '█'][Math.floor(rand() * 3)]
  }));

  const sparkles = Array.from({ length: 16 }, () => ({
    r: Math.floor(4 + rand() * (ROWS - 22)),
    c: Math.floor(5 + rand() * (COLS - 10)),
    ph: rand() * 10
  }));

  const SCALE_X = COLS * 0.64;
  const SCALE_Y = ROWS * 0.75;
  const STAR_ROW = ROWS * 0.48 - 0.350 * CT * (1.62 / (1.82 - 0.36)) * SCALE_Y;
  const STAR_PX = [W * 0.5, STAR_ROW * CH];

  function sceneAngle(t) {
    const sway = (tt) => Math.sin(tt * 0.9) * 0.35;
    if (t < 4.8) return sway(t);
    const a0 = sway(4.8);
    if (t < 9.0) {
      const u = (t - 4.8) / 4.2;
      return a0 + 2 * Math.PI * (u * u * (3 - 2 * u));
    }
    return a0 * (1.0 - ease(ramp(t, 9.0, 10.2))) + 0.04 * Math.sin(t * 1.5) * ramp(t, 10.0, 10.5);
  }

  function projectPt(px, py, pz, ca, sa) {
    const x = px * ca - pz * sa;
    const z = px * sa + pz * ca;
    const y2 = py * CT - z * ST;
    const z2 = z * CT + py * ST;
    const fov = 1.62 / (1.82 - z2);
    return [Math.floor(COLS * 0.5 + x * fov * SCALE_X), Math.floor(ROWS * 0.48 - y2 * fov * SCALE_Y)];
  }

  const asciiCanvas = document.getElementById('ascii-canvas');
  const aCtx = asciiCanvas.getContext('2d');
  const totalCells = ROWS * COLS;
  const charBuf = new Array(totalCells);
  const colBuf = new Array(totalCells);
  const depthBuf = new Float32Array(totalCells);
  const typBuf = new Int8Array(totalCells);

  let animRunning = false;
  let startTime = 0;
  let frameCounter = 0;
  let rafId = null;

  function putCellText(row, c0, text, rgb) {
    for (let i = 0; i < text.length; i++) {
      const c = c0 + i;
      if (row >= 0 && row < ROWS && c >= 0 && c < COLS) {
        const idx = row * COLS + c;
        charBuf[idx] = text[i];
        colBuf[idx] = rgb;
        typBuf[idx] = -2;
      }
    }
  }

  function renderAsciiFrame(rawSeconds) {
    const t = rawSeconds * SPEED;
    const ang = sceneAngle(t);
    const ca = Math.cos(ang), sa = Math.sin(ang);

    charBuf.fill(' ');
    colBuf.fill(`rgb(${BG_RGB[0]},${BG_RGB[1]},${BG_RGB[2]})`);
    depthBuf.fill(-999);
    typBuf.fill(-1);

    for (const sp of sparkles) {
      const tw = 0.55 + 0.45 * Math.abs(Math.sin(t * 2.5 + sp.ph));
      const cStr = `rgb(${Math.round(240 * tw)},${Math.round(250 * tw)},${Math.round(255 * tw)})`;
      if (sp.ph > 6.5) {
        for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const rr = sp.r + dr, cc = sp.c + dc;
          if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) {
            const idx = rr * COLS + cc;
            charBuf[idx] = '█';
            colBuf[idx] = cStr;
          }
        }
      } else {
        const idx = sp.r * COLS + sp.c;
        charBuf[idx] = sp.ph > 3.2 ? '+' : '█';
        colBuf[idx] = cStr;
      }
    }

    for (const sn of snowParticles) {
      const sr = Math.floor((sn.r0 + t * sn.speed) % (ROWS - 2));
      const sc = Math.floor(((sn.c0 + Math.sin(t * 1.2 + sn.phase) * 1.5) % COLS + COLS) % COLS);
      const idx = sr * COLS + sc;
      charBuf[idx] = sn.ch;
      colBuf[idx] = 'rgb(242,250,255)';
    }

    const pGround = ease(ramp(t, ...T_GROUND));
    const pTree = ease(ramp(t, ...T_TREE));
    const pLight = ease(ramp(t, ...T_LIGHT));
    const pOrn = ease(ramp(t, ...T_ORN));
    const pStar = ease(ramp(t, ...T_STAR));
    const pGift = ease(ramp(t, ...T_GIFT));
    const pRacc = ease(ramp(t, ...T_RACC));
    const prog = [pGround, pGift, pTree, pTree, pTree, pLight, pOrn, pStar, pRacc, pGift];

    const frameShift = Math.floor(frameCounter / 2);

    for (let i = 0; i < pts.length; i++) {
      const pt = pts[i];
      const ty = pt.typ;
      const pVal = prog[ty];
      const grows = (ty >= G_TREE && ty <= G_RACCOON);
      if (grows ? (pt.hn > pVal) : (pVal <= 0.05)) continue;
      if (pt.blink && (((t * 0.6 + pt.grp * 0.37) % 3.0) < 0.14)) continue;

      let py = pt.y;
      let px = pt.x;
      if (pt.grp === 1) py += 0.006 * Math.sin(t * 3.0);
      else if (pt.grp === 2) py += 0.008 * Math.abs(Math.sin(t * 2.2));
      else if (pt.grp === 3) py += 0.004 * Math.sin(t * 2.0);
      else if (pt.grp === 4) py += 0.016 * Math.max(0, Math.sin(t * 2.8));

      if (pt.tail) px += 0.0032 * pt.tail * Math.sin(t * 4.0);

      let x = px * ca - pt.z * sa;
      let z = px * sa + pt.z * ca;
      let y2 = py * CT - z * ST;
      let z2 = z * CT + py * ST;

      if (ty === G_TOAST) {
        x = px;
        y2 = py * CT;
        z2 = 0.36;
      }

      const fov = 1.62 / (1.82 - z2);
      const sx = Math.floor(COLS * 0.5 + x * fov * SCALE_X);
      const sy = Math.floor(ROWS * 0.48 - y2 * fov * SCALE_Y);
      if (sx < 0 || sx >= COLS || sy < 0 || sy >= ROWS) continue;

      const depth = z2 + pt.bias;
      const idx = sy * COLS + sx;
      if (depth < depthBuf[idx]) continue;
      depthBuf[idx] = depth;

      const nx = pt.nx * ca - pt.nz * sa;
      const nz = pt.nx * sa + pt.nz * ca;
      const ny2 = pt.ny * CT - nz * ST;
      const nz2 = nz * CT + pt.ny * ST;
      const diff = Math.max(0, Math.min(1, nx * LX + ny2 * LY + nz2 * LZ));
      const rim = Math.pow(Math.max(0, Math.min(1, 1 - nz2)), 3);

      const shade = Math.max(0.55, Math.min(1.25, 0.56 + 0.64 * diff + 0.10 * z2));
      let mult = shade;
      if (ty === G_SNOW_MOUND) mult = shade * pGround;
      else if (ty === G_LIGHT) mult = 0.85 + 0.25 * Math.sin(t * 8.5 + pt.ph * 6.283);
      else if (ty === G_TOAST) mult = pStar * (0.96 + 0.10 * Math.sin(t * 10.0));
      else if (ty === G_RACCOON) mult = pRacc * Math.max(shade, 0.80);
      else if (ty === G_GIFT) mult = pGift * Math.max(shade, 0.75);
      else if (ty === G_CANDY) mult = pGift * shade;

      let cr = pt.r * mult;
      let cg = pt.g * mult;
      let cb = pt.b * mult;

      if (ty === G_RACCOON) {
        cr += rim * 0.16 * 0.55;
        cg += rim * 0.16 * 0.75;
        cb += rim * 0.16 * 1.00;
      } else if (ty === G_ORN) {
        const spec = Math.pow(diff, 14) * 0.65;
        cr += spec; cg += spec; cb += spec;
      }

      cr = Math.min(255, Math.max(0, Math.round(cr * 255)));
      cg = Math.min(255, Math.max(0, Math.round(cg * 255)));
      cb = Math.min(255, Math.max(0, Math.round(cb * 255)));

      charBuf[idx] = (ty === G_TREE) ? WORD[(i + frameShift) % WORD.length] : pt.ch;
      colBuf[idx] = `rgb(${cr},${cg},${cb})`;
      typBuf[idx] = ty;
    }

    const outlineStr = `rgb(${OUTLINE_RGB[0]},${OUTLINE_RGB[1]},${OUTLINE_RGB[2]})`;
    const isHero = (tVal) => tVal === G_RACCOON || tVal === G_GIFT || tVal === G_TOAST;
    for (let r = 1; r < ROWS - 1; r++) {
      for (let c = 1; c < COLS - 1; c++) {
        const idx = r * COLS + c;
        if (!isHero(typBuf[idx])) {
          if (isHero(typBuf[idx - 1]) || isHero(typBuf[idx + 1]) || isHero(typBuf[idx - COLS]) || isHero(typBuf[idx + COLS])) {
            charBuf[idx] = '█';
            colBuf[idx] = outlineStr;
          }
        }
      }
    }

    if (pRacc > 0.7 && ca > 0.35) {
      const [zx, zy] = projectPt(-0.43, -0.28, 0.20, ca, sa);
      const zBob = Math.round(Math.sin(t * 3.5) * 1.5);
      putCellText(zy - 2 + zBob, zx + 2, 'z', 'rgb(255,255,255)');
      putCellText(zy - 5 + zBob, zx + 5, 'Z', 'rgb(255,255,255)');
      putCellText(zy - 9 + zBob, zx + 9, 'Z', 'rgb(230,245,255)');
    }

    aCtx.fillStyle = `rgb(${BG_RGB[0]},${BG_RGB[1]},${BG_RGB[2]})`;
    aCtx.fillRect(0, 0, W, H);

    const treeBgR = Math.round((0.045 * pTree + (BG_RGB[0] / 255) * (1 - pTree)) * 255);
    const treeBgG = Math.round((0.24 * pTree + (BG_RGB[1] / 255) * (1 - pTree)) * 255);
    const treeBgB = Math.round((0.20 * pTree + (BG_RGB[2] / 255) * (1 - pTree)) * 255);
    const treeBgStr = `rgb(${treeBgR},${treeBgG},${treeBgB})`;

    aCtx.font = `bold ${CH}px "Courier New", Consolas, monospace`;
    aCtx.textBaseline = 'top';

    for (let r = 0; r < ROWS; r++) {
      const yPx = r * CH;
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const xPx = c * CW;
        const tv = typBuf[idx];
        if (tv >= G_TREE && tv <= G_ORN) {
          aCtx.fillStyle = treeBgStr;
          aCtx.fillRect(xPx, yPx, CW, CH);
        }
        const ch = charBuf[idx];
        if (ch === ' ') continue;
        aCtx.fillStyle = colBuf[idx];
        if (ch === '█') {
          aCtx.fillRect(xPx, yPx, CW, CH);
        } else {
          aCtx.fillText(ch, xPx, yPx);
        }
      }
    }

    if (pStar > 0.1) {
      const [sx, sy] = STAR_PX;
      const grad = aCtx.createRadialGradient(sx, sy, 2, sx, sy, 90);
      grad.addColorStop(0, `rgba(255, 238, 165, ${0.45 * pStar})`);
      grad.addColorStop(1, 'rgba(255, 238, 165, 0)');
      aCtx.fillStyle = grad;
      aCtx.fillRect(sx - 95, sy - 95, 190, 190);

      const rayLen = (28 + 10 * Math.sin(t * 5.0)) * pStar;
      aCtx.save();
      aCtx.strokeStyle = `rgba(255, 245, 195, ${0.75 * pStar})`;
      aCtx.lineWidth = 2.2;
      aCtx.beginPath();
      aCtx.moveTo(sx - rayLen, sy); aCtx.lineTo(sx + rayLen, sy);
      aCtx.moveTo(sx, sy - rayLen); aCtx.lineTo(sx, sy + rayLen);
      aCtx.stroke();
      aCtx.restore();
    }

    const vig = aCtx.createRadialGradient(W * 0.5, H * 0.47, W * 0.32, W * 0.5, H * 0.47, W * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.32)');
    aCtx.fillStyle = vig;
    aCtx.fillRect(0, 0, W, H);

    const pText = ease(ramp(t, ...T_TEXT));
    if (pText > 0) {
      const nVis = Math.max(1, Math.floor(GREETING.length * pText));
      const msg = GREETING.slice(0, nVis);
      aCtx.save();
      aCtx.font = 'bold 34px "Courier New", Consolas, monospace';
      aCtx.textAlign = 'center';
      aCtx.textBaseline = 'alphabetic';
      const tx = W / 2;
      const ty = H - 52;
      const glow = Math.round(225 + 30 * Math.sin(t * 7.0));

      aCtx.fillStyle = 'rgb(20, 40, 50)';
      aCtx.fillText(msg, tx + 3, ty + 3);
      aCtx.fillStyle = 'rgb(210, 105, 75)';
      aCtx.fillText(msg, tx - 1, ty);
      aCtx.fillText(msg, tx + 1, ty);
      aCtx.fillText(msg, tx, ty - 1);
      aCtx.fillText(msg, tx, ty + 1);
      aCtx.fillStyle = `rgb(255, ${glow}, 165)`;
      aCtx.fillText(msg, tx, ty);
      aCtx.restore();
    }
  }

  const CYCLE_DURATION = T_END / SPEED;
  function asciiLoop(now) {
    if (!animRunning) return;
    const elapsed = ((now - startTime) / 1000) % CYCLE_DURATION;
    renderAsciiFrame(elapsed);
    frameCounter++;
    rafId = requestAnimationFrame(asciiLoop);
  }

  window.startAsciiScene = function () {
    animRunning = true;
    frameCounter = 0;
    startTime = performance.now();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(asciiLoop);
  };

  window.stopAsciiScene = function () {
    animRunning = false;
    cancelAnimationFrame(rafId);
  };
})();