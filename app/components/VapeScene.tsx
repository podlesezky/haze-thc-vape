"use client";

import { useEffect, useRef } from "react";

type Smoke = { x: number; y: number; vx: number; vy: number; life: number; r: number };

export default function VapeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let elapsed = 0;
    let last = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width));
      canvas.height = Math.max(1, Math.floor(r.height));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { nx: 0, ny: 0 };
    const onMouse = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.nx = (e.clientX - r.left) / r.width * 2 - 1;
      mouse.ny = (e.clientY - r.top) / r.height * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    // Smoke particle pool
    const smokes: Smoke[] = Array.from({ length: 80 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, life: 1, r: 0,
    }));
    const spawnSmoke = (ox: number, oy: number) => {
      const p = smokes.find(s => s.life >= 1);
      if (!p) return;
      p.x = ox + (Math.random() - 0.5) * 8;
      p.y = oy;
      p.vx = (Math.random() - 0.5) * 0.35;
      p.vy = -(0.5 + Math.random() * 0.5);
      p.life = 0;
      p.r = 3 + Math.random() * 12;
    };

    // Dust (normalized 0-1 coords)
    const DN = 200;
    const dpx = new Float32Array(DN), dpy = new Float32Array(DN);
    const dvx = new Float32Array(DN), dvy = new Float32Array(DN);
    const da  = new Float32Array(DN), dr  = new Float32Array(DN);
    for (let i = 0; i < DN; i++) {
      dpx[i] = Math.random(); dpy[i] = Math.random();
      dvx[i] = (Math.random() - 0.5) * 0.00022;
      dvy[i] = -(0.00007 + Math.random() * 0.00013);
      da[i]  = 0.07 + Math.random() * 0.28;
      dr[i]  = 0.5 + Math.random() * 1.5;
    }

    // rounded rect helper
    const rr = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.arcTo(x + w, y, x + w, y + r, r);
      ctx.lineTo(x + w, y + h - r);
      ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
      ctx.lineTo(x + r, y + h);
      ctx.arcTo(x, y + h, x, y + h - r, r);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.closePath();
    };

    const drawSun = (W: number, H: number, t: number) => {
      const sx = W * 0.22 + mouse.nx * 4;
      const sy = H * 0.30 + mouse.ny * 2;

      // Atmosphere
      const atm = ctx.createRadialGradient(sx, sy, 18, sx, sy, W * 0.62);
      atm.addColorStop(0, "rgba(255,125,10,0.13)");
      atm.addColorStop(0.5, "rgba(255,65,0,0.04)");
      atm.addColorStop(1, "rgba(255,35,0,0)");
      ctx.fillStyle = atm;
      ctx.fillRect(0, 0, W, H);

      // Rays
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const nR = 18, baseA = t * 0.022;
      for (let i = 0; i < nR; i++) {
        const a = baseA + (i / nR) * Math.PI * 2;
        const len = W * (0.42 + (i % 3 === 0 ? 0.13 : 0));
        const hw = i % 2 === 0 ? 16 : 9;
        const alpha = 0.025 + (i % 3 === 0 ? 0.015 : 0) + Math.sin(t * 0.25 + i) * 0.007;
        const rg = ctx.createLinearGradient(sx, sy, sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        rg.addColorStop(0,    `rgba(255,235,90,${alpha * 5})`);
        rg.addColorStop(0.15, `rgba(255,200,55,${alpha * 2})`);
        rg.addColorStop(0.65, `rgba(255,150,20,${alpha})`);
        rg.addColorStop(1,    "rgba(255,110,0,0)");
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(a);
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(0, -hw);
        ctx.lineTo(len, -hw * 0.04);
        ctx.lineTo(len, hw * 0.04);
        ctx.lineTo(0, hw);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Halo
      const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, 88);
      halo.addColorStop(0,   "rgba(255,245,88,0.5)");
      halo.addColorStop(0.4, "rgba(255,178,30,0.18)");
      halo.addColorStop(1,   "rgba(255,100,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, 88, 0, Math.PI * 2);
      ctx.fill();

      // Core
      const pulse = 1 + 0.025 * Math.sin(t * 0.7);
      const core = ctx.createRadialGradient(sx - 8, sy - 8, 0, sx, sy, 46 * pulse);
      core.addColorStop(0,   "#ffffe8");
      core.addColorStop(0.3, "#fff070");
      core.addColorStop(0.72,"#ffa820");
      core.addColorStop(1,   "rgba(255,140,0,0.3)");
      ctx.save();
      ctx.shadowColor = "#ffcc40";
      ctx.shadowBlur = 28;
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(sx, sy, 46 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawVape = (W: number, H: number, t: number) => {
      const cx = W * 0.60;
      const floatY = Math.sin(t * 0.7) * 4;
      const cy = H * 0.54 + floatY;
      const tilt = -0.07 + mouse.nx * 0.07;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      const bw = Math.min(20, W * 0.022);
      const bh = Math.min(148, H * 0.285);

      // Ground shadow
      const sg = ctx.createRadialGradient(0, bh + 6, 0, 0, bh + 6, 52);
      sg.addColorStop(0, "rgba(0,0,0,0.3)");
      sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(0, bh + 6, 52, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body
      const bTop = -bh * 0.32;
      const bodyG = ctx.createLinearGradient(-bw, 0, bw, 0);
      bodyG.addColorStop(0,    "#030303");
      bodyG.addColorStop(0.07, "#242424");
      bodyG.addColorStop(0.22, "#2e2e2e");
      bodyG.addColorStop(0.55, "#1a1a1a");
      bodyG.addColorStop(0.9,  "#0e0e0e");
      bodyG.addColorStop(1,    "#030303");
      ctx.fillStyle = bodyG;
      rr(-bw, bTop, bw * 2, bh - bTop, 5);
      ctx.fill();

      // Sun warmth reflection on body
      const wr = ctx.createLinearGradient(-bw, 0, -bw + 7, 0);
      wr.addColorStop(0, "rgba(255,175,38,0.07)");
      wr.addColorStop(1, "rgba(255,175,38,0)");
      ctx.fillStyle = wr;
      rr(-bw, bTop, 7, bh - bTop, 3);
      ctx.fill();

      // Panel grooves
      [-22, 22].forEach(py => {
        ctx.fillStyle = "rgba(0,0,0,0.65)";
        ctx.fillRect(-bw, py - 1, bw * 2, 2);
        ctx.fillStyle = "rgba(48,48,48,0.35)";
        ctx.fillRect(-bw, py + 1, bw * 2, 0.8);
      });

      // Bottom dome
      ctx.fillStyle = "#060606";
      ctx.beginPath();
      ctx.ellipse(0, bh, bw - 4, 10, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      // Metal ring helper
      const ring = (y: number, h = 4.5) => {
        const rg = ctx.createLinearGradient(-bw, 0, bw, 0);
        rg.addColorStop(0,    "#111");
        rg.addColorStop(0.1,  "#666");
        rg.addColorStop(0.32, "#ccc");
        rg.addColorStop(0.52, "#909090");
        rg.addColorStop(0.85, "#4a4a4a");
        rg.addColorStop(1,    "#111");
        ctx.fillStyle = rg;
        ctx.fillRect(-bw, y - h, bw * 2, h);
        ctx.fillStyle = "rgba(255,255,255,0.11)";
        ctx.fillRect(-bw, y - h, bw * 2, 0.8);
      };

      ring(bTop);

      // Cartridge glass
      const cBot = bTop - 4.5;
      const cTop = -bh * 0.87;
      const cH = cBot - cTop;
      const cw = bw - 1;

      const cg = ctx.createLinearGradient(-cw, 0, cw, 0);
      cg.addColorStop(0,    "rgba(118,52,0,0.29)");
      cg.addColorStop(0.14, "rgba(182,98,7,0.52)");
      cg.addColorStop(0.43, "rgba(215,140,17,0.70)");
      cg.addColorStop(0.74, "rgba(178,90,4,0.50)");
      cg.addColorStop(1,    "rgba(102,42,0,0.22)");
      ctx.fillStyle = cg;
      ctx.fillRect(-cw, cTop, cw * 2, cH);

      // Oil
      const og = ctx.createLinearGradient(-cw * 0.68, 0, cw * 0.68, 0);
      og.addColorStop(0,   "rgba(142,66,0,0.42)");
      og.addColorStop(0.5, "rgba(210,130,10,0.93)");
      og.addColorStop(1,   "rgba(132,58,0,0.36)");
      ctx.fillStyle = og;
      ctx.fillRect(-cw * 0.68, cTop + cH * 0.07, cw * 1.36, cH * 0.86);

      // Meniscus
      ctx.fillStyle = "rgba(232,152,14,0.28)";
      ctx.beginPath();
      ctx.ellipse(0, cTop + cH * 0.07 + 3, cw * 0.64, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glass reflection streak
      const ref = ctx.createLinearGradient(-cw, 0, -cw + 7, 0);
      ref.addColorStop(0, "rgba(255,214,92,0.24)");
      ref.addColorStop(1, "rgba(255,214,92,0)");
      ctx.fillStyle = ref;
      ctx.fillRect(-cw, cTop + cH * 0.08, 7, cH * 0.5);

      ctx.strokeStyle = "rgba(192,122,16,0.32)";
      ctx.lineWidth = 0.8;
      ctx.strokeRect(-cw, cTop, cw * 2, cH);

      ring(cTop);

      // Adapter taper
      const adH = 15, adTW = bw * 0.63;
      const adBot = cTop - 4.5;
      const adG = ctx.createLinearGradient(-bw, 0, bw, 0);
      adG.addColorStop(0, "#090909"); adG.addColorStop(0.5, "#1d1d1d"); adG.addColorStop(1, "#090909");
      ctx.fillStyle = adG;
      ctx.beginPath();
      ctx.moveTo(-bw, adBot);
      ctx.lineTo(bw, adBot);
      ctx.lineTo(adTW, adBot - adH);
      ctx.lineTo(-adTW, adBot - adH);
      ctx.closePath();
      ctx.fill();

      // Mouthpiece
      const mpBot = adBot - adH, mpTW = adTW * 0.78, mpH = 46;
      const mpG = ctx.createLinearGradient(-adTW, 0, adTW, 0);
      mpG.addColorStop(0, "#060606"); mpG.addColorStop(0.25, "#1c1c1c"); mpG.addColorStop(0.75, "#141414"); mpG.addColorStop(1, "#060606");
      ctx.fillStyle = mpG;
      ctx.beginPath();
      ctx.moveTo(-adTW, mpBot);
      ctx.lineTo(adTW, mpBot);
      ctx.lineTo(mpTW, mpBot - mpH);
      ctx.lineTo(-mpTW, mpBot - mpH);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#0c0c0c";
      ctx.beginPath();
      ctx.ellipse(0, mpBot - mpH, mpTW, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tip specular
      const ts = ctx.createRadialGradient(-mpTW * 0.4, mpBot - mpH - 2, 0, -mpTW * 0.4, mpBot - mpH - 2, 9);
      ts.addColorStop(0, "rgba(255,208,78,0.15)");
      ts.addColorStop(1, "rgba(255,208,78,0)");
      ctx.fillStyle = ts;
      ctx.beginPath();
      ctx.ellipse(-mpTW * 0.4, mpBot - mpH - 2, 9, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // LED
      const lx = bw * 0.68, ly = 34;
      const lp = 0.5 + 0.5 * Math.sin(t * 2.2);
      const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 18);
      lg.addColorStop(0, `rgba(134,239,172,${0.32 * lp})`);
      lg.addColorStop(1, "rgba(134,239,172,0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.shadowColor = "#86efac";
      ctx.shadowBlur = 10 * lp;
      ctx.fillStyle = `hsl(145,85%,${37 + 15 * lp}%)`;
      ctx.beginPath();
      ctx.arc(lx, ly, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = `rgba(218,255,222,${0.55 * lp})`;
      ctx.beginPath();
      ctx.arc(lx, ly, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Tip world position for smoke
      const localTipY = mpBot - mpH - 5.5;
      const tx = cx - localTipY * Math.sin(tilt);
      const ty = cy + floatY + localTipY * Math.cos(tilt);

      ctx.restore();
      return { tx, ty };
    };

    const drawSmoke = () => {
      for (const p of smokes) {
        if (p.life >= 1) continue;
        const a = Math.sin(p.life * Math.PI) * 0.055;
        ctx.fillStyle = `rgba(188,204,214,${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.3 + p.life * 0.85), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawDust = (W: number, H: number) => {
      for (let i = 0; i < DN; i++) {
        ctx.fillStyle = `rgba(255,193,72,${da[i]})`;
        ctx.beginPath();
        ctx.arc(dpx[i] * W, dpy[i] * H, dr[i], 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let smokeTimer = 0;

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      const t = elapsed;
      const W = canvas.width, H = canvas.height;
      if (!W || !H) return;

      ctx.clearRect(0, 0, W, H);
      drawDust(W, H);
      drawSun(W, H, t);
      drawSmoke();
      const tip = drawVape(W, H, t);

      // Vignette
      const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.82);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.52)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      smokeTimer += dt;
      if (smokeTimer > 0.1) { smokeTimer = 0; spawnSmoke(tip.tx, tip.ty); }

      for (const p of smokes) {
        if (p.life >= 1) continue;
        p.x += p.vx; p.y += p.vy;
        p.life += dt * 0.48;
        p.vx += (Math.random() - 0.5) * 0.02;
      }
      for (let i = 0; i < DN; i++) {
        dpx[i] += dvx[i]; dpy[i] += dvy[i];
        if (dpy[i] < 0) { dpy[i] = 1; dpx[i] = Math.random(); }
        if (dpx[i] < 0) dpx[i] = 1;
        if (dpx[i] > 1) dpx[i] = 0;
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "520px", display: "block" }}
    />
  );
}
