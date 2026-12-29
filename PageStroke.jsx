import React, { useEffect, useRef } from "react";

export default function PageStroke({ color = "#c24f20", width = 22 }) {
  const svg = useRef(null), path = useRef(null);
  useEffect(() => {
    const host = svg.current.parentElement, p = path.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let len = 0;
    const draw = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const t = still ? 1 : Math.min(1, 0.06 + (max > 0 ? scrollY / max : 1) * 0.94);
      p.style.strokeDashoffset = len * (1 - t);
    };
    const build = () => {
      const w = host.clientWidth, h = host.offsetHeight, step = innerHeight * 0.8;
      let d = `M ${w + 40} 90`, x = w + 40, y = 90, i = 0;
      while (y < h - 100) {
        const nx = i % 2 ? w * 0.92 : w * 0.08, ny = Math.min(y + step, h - 100);
        d += ` C ${x} ${y + step * 0.65}, ${nx} ${ny - step * 0.65}, ${nx} ${ny}`;
        x = nx; y = ny; i++;
      }
      svg.current.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.current.style.height = `${h}px`;
      p.setAttribute("d", d);
      len = p.getTotalLength();
      p.style.strokeDasharray = len;
      draw();
    };
    const ro = new ResizeObserver(build);
    ro.observe(host);
    addEventListener("scroll", draw, { passive: true });
    return () => { ro.disconnect(); removeEventListener("scroll", draw); };
  }, []);
  return (
    <svg ref={svg} className="page-stroke" aria-hidden="true">
      <path ref={path} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
    </svg>
  );
}
