"use client";

import { useEffect, useRef } from "react";

// Results from real projects, pinned to the line as it streams past.
const FLAGS = [
  "ISRO · chlorophyll forecast, Day-1 R² 0.82",
  "Sonora · ranking 5.2× faster at p95",
  "Risk model · 99% VaR breached on 0.98% of days",
  "TubePulse · comment dedup 10× faster",
  "Collections · “11% growth” was really +0.43%",
  "TriFusion-X · accepted at IEEE ISED 2026",
  "GARCH beat baselines in 32 of 32 tests",
];

const SIGNAL = "142, 160, 255";
const BAND = "244, 184, 96";

export default function SignalChart({ className = "" }) {
  const canvasRef = useRef(null);
  const hoverRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let t = 0; // time index of the right-most point
    const STEP = 7; // px between points
    const SPEED = 0.55; // points per frame
    const points = []; // { t, y, s }
    const flags = []; // { t, text, born }
    let flagIndex = 0;
    let offset = 0;
    let start = performance.now();

    // A smooth "true" pattern: trend + two cycles + a slow regime change.
    const signal = (x) =>
      0.0016 * x +
      0.55 * Math.sin(x / 38) +
      0.28 * Math.sin(x / 13 + 1.2) +
      0.35 * Math.tanh((Math.sin(x / 140) * 3) / 2);

    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const gauss = () => {
      const u = 1 - rand();
      const v = rand();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    const sigma = (x) => 0.22 + 0.12 * (1 + Math.sin(x / 55)); // changing volatility

    const pushPoint = () => {
      t += 1;
      const s = signal(t);
      points.push({ t, s, y: s + sigma(t) * gauss(), sd: sigma(t) });
      if (t % 58 === 0) {
        flags.push({ t, text: FLAGS[flagIndex % FLAGS.length], born: performance.now() });
        flagIndex += 1;
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const need = Math.ceil(width / STEP) + 4;
      while (points.length < need) pushPoint();
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      const n = Math.ceil(width / STEP) + 3;
      const visiblePts = points.slice(-n);
      if (visiblePts.length < 2) return;

      // y scale from visible data
      let lo = Infinity;
      let hi = -Infinity;
      for (const p of visiblePts) {
        lo = Math.min(lo, p.s - 2.2 * p.sd, p.y);
        hi = Math.max(hi, p.s + 2.2 * p.sd, p.y);
      }
      const pad = 34;
      const Y = (v) => pad + (1 - (v - lo) / (hi - lo)) * (height - pad * 2);
      const lastT = visiblePts[visiblePts.length - 1].t;
      const X = (pt) => width - (lastT - pt) * STEP - offset * STEP + STEP;

      // intro reveal: line draws from left to right on first load
      const reveal = reduce ? 1 : Math.min(1, (now - start) / 1600);
      const ease = 1 - Math.pow(1 - reveal, 3);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width * ease, height);
      ctx.clip();

      // horizontal guide lines
      ctx.strokeStyle = "rgba(164, 178, 255, 0.07)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        const y = Math.round((height / 4) * i) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 95% band
      ctx.beginPath();
      visiblePts.forEach((p, i) => {
        const x = X(p.t);
        const y = Y(p.s + 1.96 * p.sd);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      for (let i = visiblePts.length - 1; i >= 0; i--) {
        const p = visiblePts[i];
        ctx.lineTo(X(p.t), Y(p.s - 1.96 * p.sd));
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(${BAND}, 0.08)`;
      ctx.fill();

      // band edges
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = `rgba(${BAND}, 0.35)`;
      for (const k of [1.96, -1.96]) {
        ctx.beginPath();
        visiblePts.forEach((p, i) => {
          const x = X(p.t);
          const y = Y(p.s + k * p.sd);
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        });
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // noisy observations
      for (const p of visiblePts) {
        const outside = Math.abs(p.y - p.s) > 1.96 * p.sd;
        ctx.fillStyle = outside ? `rgba(${BAND}, 0.95)` : "rgba(205, 212, 245, 0.42)";
        ctx.beginPath();
        ctx.arc(X(p.t), Y(p.y), outside ? 2.3 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // fitted signal
      ctx.lineWidth = 2.25;
      ctx.lineJoin = "round";
      ctx.strokeStyle = `rgb(${SIGNAL})`;
      ctx.shadowColor = `rgba(${SIGNAL}, 0.65)`;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      visiblePts.forEach((p, i) => {
        const x = X(p.t);
        const y = Y(p.s);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;

      // leading point pulse
      const head = visiblePts[visiblePts.length - 2];
      const hx = X(head.t);
      const hy = Y(head.s);
      const pulse = reduce ? 0 : (now / 900) % 1;
      ctx.fillStyle = `rgba(${SIGNAL}, ${0.35 * (1 - pulse)})`;
      ctx.beginPath();
      ctx.arc(hx, hy, 4 + 12 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgb(${SIGNAL})`;
      ctx.beginPath();
      ctx.arc(hx, hy, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // flags with results
      ctx.font = "500 12.5px 'IBM Plex Sans', system-ui, sans-serif";
      ctx.textBaseline = "middle";
      for (const f of flags) {
        const p = points.find((q) => q.t === f.t);
        if (!p) continue;
        const x = X(f.t);
        if (x < -260 || x > width + 10) continue;
        const y = Y(p.s);
        const age = Math.min(1, (now - f.born) / 500);
        const fadeLeft = Math.min(1, Math.max(0, x / 140));
        const alpha = (reduce ? 1 : age) * fadeLeft;
        const above = y > height / 2;
        const stemTop = above ? y - 46 : y + 46;
        ctx.strokeStyle = `rgba(${BAND}, ${0.6 * alpha})`;
        ctx.beginPath();
        ctx.moveTo(x + 0.5, y);
        ctx.lineTo(x + 0.5, stemTop);
        ctx.stroke();
        ctx.fillStyle = `rgba(${BAND}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        const w = ctx.measureText(f.text).width + 20;
        const bx = Math.min(x - 8, width - w - 8);
        const by = above ? stemTop - 26 : stemTop;
        ctx.fillStyle = `rgba(21, 28, 63, ${0.92 * alpha})`;
        ctx.strokeStyle = `rgba(${BAND}, ${0.45 * alpha})`;
        ctx.beginPath();
        ctx.roundRect(bx, by, w, 26, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = `rgba(246, 236, 214, ${alpha})`;
        ctx.fillText(f.text, bx + 10, by + 13.5);
      }

      // hover crosshair
      const hover = hoverRef.current;
      if (hover != null) {
        let best = visiblePts[0];
        for (const p of visiblePts) if (Math.abs(X(p.t) - hover) < Math.abs(X(best.t) - hover)) best = p;
        const x = X(best.t);
        ctx.strokeStyle = "rgba(233, 236, 250, 0.25)";
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
        ctx.fillStyle = `rgb(${SIGNAL})`;
        ctx.beginPath();
        ctx.arc(x, Y(best.s), 4, 0, Math.PI * 2);
        ctx.fill();
        const resid = best.y - best.s;
        const z = resid / best.sd;
        const label = `residual ${resid >= 0 ? "+" : ""}${resid.toFixed(2)} · z = ${z.toFixed(1)}${Math.abs(z) > 1.96 ? " · outside 95% band" : ""}`;
        ctx.font = "500 12px 'IBM Plex Sans', system-ui, sans-serif";
        const w = ctx.measureText(label).width + 18;
        const bx = x + w + 14 > width ? x - w - 10 : x + 10;
        ctx.fillStyle = "rgba(14, 20, 48, 0.92)";
        ctx.strokeStyle = "rgba(164, 178, 255, 0.3)";
        ctx.beginPath();
        ctx.roundRect(bx, 10, w, 24, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#E9ECFA";
        ctx.fillText(label, bx + 9, 22.5);
      }

      ctx.restore();
    };

    const frame = (now) => {
      if (!reduce) {
        offset += SPEED;
        while (offset >= 1) {
          offset -= 1;
          pushPoint();
          if (points.length > 2000) points.splice(0, 500);
          while (flags.length && flags[0].t < t - 400) flags.shift();
        }
      }
      draw(now);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    resize();
    if (reduce) {
      // static view: pre-fill some flags
      for (let i = 0; i < 3; i++) flags.push({ t: t - 30 - i * 45, text: FLAGS[i], born: 0 });
    }
    start = performance.now();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now());
    });
    ro.observe(canvas);

    let seen = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !seen) {
        seen = true;
        start = performance.now(); // play the draw-in when the chart is first seen
      }
      const wasVisible = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !wasVisible && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    const onVis = () => {
      const wasVisible = visible;
      visible = !document.hidden;
      if (visible && !wasVisible && !reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      hoverRef.current = e.clientX - rect.left;
      if (reduce) draw(performance.now());
    };
    const onLeave = () => {
      hoverRef.current = null;
      if (reduce) draw(performance.now());
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full cursor-crosshair touch-pan-y ${className}`}
      role="img"
      aria-label="Animated chart: noisy data points scatter around a smooth fitted line inside a shaded 95% band, with flags showing results from Shubham's projects."
    />
  );
}
