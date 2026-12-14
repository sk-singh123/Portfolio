"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { projects } from "../data/mock";

/*
  A scroll-driven 3D walk through Shubham's work.
  - A corridor of glowing frames, with a skyline of data bars on each side.
  - The "fitted signal" runs down the corridor as a glowing line, with noisy
    observations floating around it (amber when outside the 95% band).
  - Section names are painted on the floor; project screens stand along the walls.
  - The fog moves from a light morning haze (home) into a dark night (work).
*/

const L = 260; // corridor length
const LIGHT = new THREE.Color("#c9d0dc");
const DARK = new THREE.Color("#0a0e1d");
const SIGNAL = new THREE.Color("#8EA0FF");
const AMBER = new THREE.Color("#F4B860");

const SECTIONS = [
  ["about", "ABOUT"],
  ["projects", "PROJECTS"],
  ["videos", "VIDEOS"],
  ["research", "RESEARCH"],
  ["experience", "EXPERIENCE"],
  ["skills", "TOOLKIT"],
  ["contact", "CONTACT"],
];

const signalX = (z) => 1.4 * Math.sin(z / 9) + 0.5 * Math.sin(z / 3.3);
const signalY = (z) => 0.55 + 0.22 * Math.sin(z / 5.5);

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = 0;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function archPath(w, h, r, seg = 12) {
  // up the left side, round the two top corners, down the right side
  const x0 = -w / 2;
  const x1 = w / 2;
  const pts = [new THREE.Vector3(x0, 0, 0)];
  const arc = (cx, cy, a0, a1) => {
    for (let i = 0; i <= seg; i++) {
      const a = a0 + ((a1 - a0) * i) / seg;
      pts.push(new THREE.Vector3(cx + r * Math.cos(a), cy + r * Math.sin(a), 0));
    }
  };
  arc(x0 + r, h - r, Math.PI, Math.PI / 2);
  arc(x1 - r, h - r, Math.PI / 2, 0);
  pts.push(new THREE.Vector3(x1, 0, 0));
  return pts;
}

function textTexture(text, { size = 220, color = "rgba(70,78,110,0.55)", font = "Sora Variable" } = {}) {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  ctx.font = `800 ${size}px "${font}", "IBM Plex Sans", sans-serif`;
  const w = Math.ceil(ctx.measureText(text).width) + 40;
  c.width = w;
  c.height = Math.ceil(size * 1.15);
  ctx.font = `800 ${size}px "${font}", "IBM Plex Sans", sans-serif`;
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 20, c.height / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: c.width / c.height };
}

function floorTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(0,0,0,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, L / 5);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function World({ onProgress, onReady }) {
  const mountRef = useRef(null);
  const cb = useRef({ onProgress, onReady });
  useEffect(() => {
    cb.current = { onProgress, onReady };
  });

  useEffect(() => {
    const mount = mountRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !mobile, powerPreference: "high-performance" });
    } catch {
      mount.classList.add("world-fallback");
      cb.current.onProgress?.(1);
      cb.current.onReady?.();
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = LIGHT.clone();
    scene.fog = new THREE.Fog(LIGHT.clone(), 10, 75);

    const camera = new THREE.PerspectiveCamera(mobile ? 68 : 55, window.innerWidth / window.innerHeight, 0.1, 220);
    camera.position.set(0, 2.3, 8);

    const hemi = new THREE.HemisphereLight(0xeef1fa, 0x20263d, 1.25);
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(6, 14, 6);
    scene.add(hemi, sun);

    const disposables = [];
    const track = (o) => {
      disposables.push(o);
      return o;
    };

    // ---------- loading ----------
    const manager = new THREE.LoadingManager();
    let loadFrac = 0.1;
    manager.onProgress = (_url, loaded, total) => {
      loadFrac = 0.1 + 0.85 * (loaded / total);
      cb.current.onProgress?.(loadFrac);
    };
    const loader = new THREE.TextureLoader(manager);

    // ---------- floor ----------
    const floorTex = track(floorTexture());
    const floorMat = track(
      new THREE.MeshStandardMaterial({ color: 0xc3c9d4, map: floorTex, roughness: 0.32, metalness: 0.25 })
    );
    const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(60, L + 80)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -L / 2 + 10;
    scene.add(floor);

    // ---------- frames (arches) ----------
    const W = 10;
    const H = 7.5;
    const frameShape = roundedRect(W, H, 1.6);
    frameShape.holes.push(
      (() => {
        const inner = roundedRect(W - 1.2, H - 0.6, 1.1);
        const pts = inner.getPoints(24).map((p) => new THREE.Vector2(p.x, p.y - 0.001));
        return new THREE.Path(pts.reverse());
      })()
    );
    const frameGeo = track(new THREE.ExtrudeGeometry(frameShape, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }));
    const frameMat = track(new THREE.MeshStandardMaterial({ color: 0xdde2ea, roughness: 0.38, metalness: 0.35 }));
    const glowPath = new THREE.CatmullRomCurve3(archPath(W - 1.5, H - 0.75, 0.9), false, "catmullrom", 0.1);
    const glowGeo = track(new THREE.TubeGeometry(glowPath, 90, 0.07, 8, false));
    const glowHaloGeo = track(new THREE.TubeGeometry(glowPath, 90, 0.22, 8, false));
    const glowMat = track(new THREE.MeshBasicMaterial({ color: AMBER.clone().multiplyScalar(1.6) }));
    const haloMat = track(
      new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false })
    );

    const FRAME_GAP = 11;
    const frames = [];
    for (let z = -4; z > -L; z -= FRAME_GAP) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(frameGeo, frameMat));
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.z = 0.72;
      const halo = new THREE.Mesh(glowHaloGeo, haloMat);
      halo.position.z = 0.72;
      g.add(glow, halo);
      g.position.set(0, 0, z);
      scene.add(g);
      frames.push(g);
    }

    // ---------- data-bar skyline ----------
    const barGeo = track(new THREE.BoxGeometry(1, 1, 1));
    const barMat = track(new THREE.MeshStandardMaterial({ color: 0x3a4262, roughness: 0.6, metalness: 0.2 }));
    const capMat = track(new THREE.MeshBasicMaterial({ color: SIGNAL }));
    const barCount = mobile ? 70 : 140;
    const bars = new THREE.InstancedMesh(barGeo, barMat, barCount);
    const caps = new THREE.InstancedMesh(barGeo, capMat, barCount);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    for (let i = 0; i < barCount; i++) {
      const side = i % 2 ? 1 : -1;
      const z = 6 - (i / barCount) * (L + 20);
      const h = 2 + 9 * Math.abs(Math.sin(z / 17) * Math.cos(z / 7.3)) + Math.random() * 3;
      const x = side * (9 + Math.random() * 9);
      const w = 1.2 + Math.random() * 1.6;
      m.compose(new THREE.Vector3(x, h / 2, z), q, new THREE.Vector3(w, h, w));
      bars.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, h + 0.03, z), q, new THREE.Vector3(w, 0.06, w));
      caps.setMatrixAt(i, m);
    }
    scene.add(bars, caps);

    // ---------- signal line + noisy points ----------
    const sigPts = [];
    for (let z = 10; z > -L - 10; z -= 1) sigPts.push(new THREE.Vector3(signalX(z), signalY(z), z));
    const sigCurve = new THREE.CatmullRomCurve3(sigPts);
    const sigGeo = track(new THREE.TubeGeometry(sigCurve, sigPts.length * 3, 0.055, 8, false));
    const sigMat = track(new THREE.MeshBasicMaterial({ color: SIGNAL.clone().multiplyScalar(1.3) }));
    const sigHaloGeo = track(new THREE.TubeGeometry(sigCurve, sigPts.length * 2, 0.2, 8, false));
    const sigHaloMat = track(
      new THREE.MeshBasicMaterial({ color: SIGNAL, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    scene.add(new THREE.Mesh(sigGeo, sigMat), new THREE.Mesh(sigHaloGeo, sigHaloMat));

    const N = mobile ? 900 : 1800;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const pale = new THREE.Color("#b9c2e6");
    const gauss = () => {
      const u = 1 - Math.random();
      const v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    for (let i = 0; i < N; i++) {
      const z = 10 - Math.random() * (L + 20);
      const sd = 0.35 + 0.2 * (1 + Math.sin(z / 23));
      const dx = gauss() * sd;
      const dy = gauss() * sd * 0.6;
      pos.set([signalX(z) + dx, Math.max(0.05, signalY(z) + dy), z], i * 3);
      const outside = Math.hypot(dx / sd, dy / (sd * 0.6)) > 2.45;
      (outside ? AMBER : pale).toArray(col, i * 3);
    }
    const ptsGeo = track(new THREE.BufferGeometry());
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    ptsGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const ptsMat = track(new THREE.PointsMaterial({ size: 0.07, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }));
    scene.add(new THREE.Points(ptsGeo, ptsMat));

    // leading data point that walks ahead of the camera
    const leader = new THREE.Mesh(track(new THREE.SphereGeometry(0.16, 24, 16)), track(new THREE.MeshBasicMaterial({ color: 0xffffff })));
    const leaderHalo = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.5, 24, 16)),
      track(new THREE.MeshBasicMaterial({ color: SIGNAL, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }))
    );
    leader.add(leaderHalo);
    scene.add(leader);

    // ---------- floor labels + project screens (placed from the page layout) ----------
    const labelGroup = new THREE.Group();
    const panelGroup = new THREE.Group();
    scene.add(labelGroup, panelGroup);

    const panelTextures = projects
      .map((p) => p.video?.poster || p.image)
      .filter(Boolean)
      .map((src) => {
        const t = loader.load(src);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        return track(t);
      });
    const panelFrameMat = track(new THREE.MeshBasicMaterial({ color: SIGNAL }));
    const panelBackMat = track(new THREE.MeshStandardMaterial({ color: 0x1a2142, roughness: 0.5 }));

    const labelCache = new Map();
    let maxScroll = 1;
    let lastHeight = 0;
    const zForScroll = (y) => 8 - (y / maxScroll) * (L - 20);

    const layout = () => {
      lastHeight = document.documentElement.scrollHeight;
      maxScroll = Math.max(1, lastHeight - window.innerHeight);
      labelGroup.children.forEach((c) => {
        c.geometry.dispose();
        c.material.dispose();
      });
      labelGroup.clear();
      panelGroup.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          if (o.material !== panelFrameMat && o.material !== panelBackMat) o.material.dispose();
        }
      });
      panelGroup.clear();

      for (const [id, text] of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const z = zForScroll(el.offsetTop) - 16;
        if (!labelCache.has(text)) labelCache.set(text, textTexture(text));
        const { tex, aspect } = labelCache.get(text);
        const w = Math.min(16, 3 * aspect);
        const plane = new THREE.Mesh(
          new THREE.PlaneGeometry(w, w / aspect),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
        );
        plane.rotation.x = -Math.PI / 2;
        plane.position.set(0, 0.02, z);
        labelGroup.add(plane);
      }

      const pr = document.getElementById("projects");
      if (pr && panelTextures.length) {
        const z0 = zForScroll(pr.offsetTop) - 22;
        const z1 = zForScroll(pr.offsetTop + pr.offsetHeight) - 10;
        panelTextures.forEach((tex, i) => {
          const f = panelTextures.length === 1 ? 0 : i / (panelTextures.length - 1);
          const z = z0 + (z1 - z0) * f;
          const side = i % 2 ? 1 : -1;
          const g = new THREE.Group();
          const pw = 6.4;
          const ph = 3.6;
          const back = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.3, ph + 0.3, 0.15), panelBackMat);
          const edge = new THREE.Mesh(new THREE.PlaneGeometry(pw + 0.12, ph + 0.12), panelFrameMat);
          edge.position.z = 0.08;
          const screen = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
          screen.position.z = 0.09;
          g.add(back, edge, screen);
          g.position.set(side * 7.2, 3.2, z);
          g.rotation.y = -side * 0.42;
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), panelBackMat);
          leg.position.y = -ph / 2 - 0.7;
          g.add(leg);
          panelGroup.add(g);
        });
      }
    };

    // ---------- interaction ----------
    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      layout();
    };
    window.addEventListener("resize", onResize);
    let layoutTimer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => {
        const hgt = document.documentElement.scrollHeight;
        if (hgt !== lastHeight) layout();
      }, 250);
    });
    ro.observe(document.body);

    // ---------- loop ----------
    let camZ = zForScroll(window.scrollY);
    const look = new THREE.Vector3();
    const bg = new THREE.Color();
    const floorLight = new THREE.Color(0xc3c9d4);
    const floorDark = new THREE.Color(0x1a2038);
    const frameLight = new THREE.Color(0xdde2ea);
    const frameDark = new THREE.Color(0x8a93ad);
    let raf = 0;
    let running = true;
    let firstFrame = true;
    const t0 = performance.now();

    const smooth = (a, b, x) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };

    const tick = () => {
      const time = (performance.now() - t0) / 1000;
      const target = zForScroll(window.scrollY);
      camZ = reduce ? target : camZ + (target - camZ) * 0.075;
      const p = Math.min(1, Math.max(0, (8 - camZ) / (L - 20)));

      // morning haze → night
      const night = smooth(0.05, 0.2, p);
      bg.copy(LIGHT).lerp(DARK, night);
      scene.background.copy(bg);
      scene.fog.color.copy(bg);
      scene.fog.near = 10 - 4 * night;
      scene.fog.far = 75 - 20 * night;
      floorMat.color.copy(floorLight).lerp(floorDark, night);
      frameMat.color.copy(frameLight).lerp(frameDark, night);
      hemi.intensity = 1.25 - 0.75 * night;
      sun.intensity = 1.4 - 0.9 * night;
      haloMat.opacity = 0.14 + 0.16 * night;
      sigHaloMat.opacity = 0.1 + 0.14 * night;

      // on wide screens, start with the corridor to the right so the hero text has room
      const heroShift = window.innerWidth >= 1024 ? 2.4 * (1 - smooth(0.0, 0.07, p)) : 0;
      const sway = Math.sin(camZ / 14) * 0.9 - heroShift;
      const mx = reduce ? 0 : mouse.x;
      const my = reduce ? 0 : mouse.y;
      camera.position.set(sway + mx * 0.6, 2.3 - my * 0.25 + (reduce ? 0 : Math.sin(time * 0.6) * 0.04), camZ);
      look.set(sway * 0.4 + mx * 1.4 - heroShift * 0.35, 1.7 - my * 0.5, camZ - 12);
      camera.lookAt(look);

      const lz = camZ - 7.5;
      leader.position.set(signalX(lz), signalY(lz) + 0.05, lz);
      leaderHalo.scale.setScalar(1 + 0.25 * Math.sin(time * 3));

      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        cb.current.onProgress?.(Math.max(loadFrac, 0.95));
      }
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      layout();
      raf = requestAnimationFrame(tick);
    };

    let readySent = false;
    const ready = () => {
      if (readySent) return;
      readySent = true;
      cb.current.onProgress?.(1);
      cb.current.onReady?.();
    };
    manager.onLoad = ready;
    if (!panelTextures.length) ready();
    const safety = setTimeout(ready, 7000);

    // wait for webfonts so the floor labels use Sora
    (document.fonts?.ready || Promise.resolve()).then(start);

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      clearTimeout(layoutTimer);
      labelCache.forEach(({ tex }) => tex.dispose());
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      labelGroup.children.forEach((c) => c.geometry.dispose());
      panelGroup.traverse((o) => o.geometry?.dispose());
      disposables.forEach((d) => d.dispose?.());
      bars.dispose();
      caps.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="world fixed inset-0 -z-10" aria-hidden="true" />;
}
