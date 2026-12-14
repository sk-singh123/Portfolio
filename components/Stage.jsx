"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const World = dynamic(() => import("./World"), { ssr: false });

// Loading screen + the fixed 3D world behind the page.
export default function Stage() {
  const [target, setTarget] = useState(0.05);
  const [shown, setShown] = useState(0);
  const [ready, setReady] = useState(false);
  const [gone, setGone] = useState(false);
  const shownRef = useRef(0);

  // count up smoothly towards the real loading progress
  useEffect(() => {
    let raf = 0;
    const step = () => {
      const goal = ready ? 1 : Math.min(target, 0.99);
      shownRef.current += (goal - shownRef.current) * (ready ? 0.18 : 0.06);
      if (ready && 1 - shownRef.current < 0.004) shownRef.current = 1;
      setShown(shownRef.current);
      if (shownRef.current < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ready]);

  useEffect(() => {
    if (shown >= 1) {
      document.documentElement.classList.add("is-ready");
      const t = setTimeout(() => setGone(true), 650);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [shown]);

  // lock scrolling while the loader is up
  useEffect(() => {
    document.documentElement.style.overflow = gone ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [gone]);

  const pct = Math.round(shown * 100);

  return (
    <>
      <World onProgress={(p) => setTarget((t) => Math.max(t, p))} onReady={() => setReady(true)} />
      {!gone && (
        <div
          className={`fixed inset-0 z-[100] grid place-items-center bg-[#c9d0dc] transition-opacity duration-500 ${
            shown >= 1 ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="w-[min(22rem,80vw)] text-center text-[#0E1430]">
            <span className="font-display mx-auto grid h-11 w-11 place-items-center rounded-xl bg-[#0E1430] text-lg font-bold text-[#c9d0dc]">
              S
            </span>
            <p className="font-display tabular mt-5 text-[clamp(5rem,16vw,8.5rem)] font-bold leading-none tracking-[-0.06em]">
              {String(pct).padStart(3, "0")}
            </p>
            <div className="mt-5 h-px w-full bg-[#0E1430]/15">
              <div className="h-px origin-left bg-[#0E1430]" style={{ transform: `scaleX(${shown})` }} />
            </div>
            <p className="mt-3 text-xs text-[#0E1430]/60">{shown >= 1 ? "Ready" : "Building the scene"}</p>
          </div>
        </div>
      )}
    </>
  );
}
