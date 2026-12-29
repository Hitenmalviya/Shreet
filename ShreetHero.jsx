import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ShreetHero.css";
gsap.registerPlugin(ScrollTrigger);

export default function ShreetHero({ logo, startHref = "#contact", workHref = "#services", image }) {
  const root = useRef(null), warp = useRef(null);
  useEffect(() => {
    const el = root.current;
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".sh-line > span", { yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.14, ease: "expo.out" });
      gsap.from(".sh-fade", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, delay: 0.5 });
      gsap.to(".sh-title", { yPercent: -12, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  const ripple = () => gsap.fromTo(warp.current, { attr: { scale: 28 } }, { attr: { scale: 0 }, duration: 1, ease: "power3.out", overwrite: true });
  const glow = (e) => {
    const r = root.current.getBoundingClientRect();
    root.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    root.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  const pull = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget, { x: (e.clientX - r.left - r.width / 2) * 0.2, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 });
  };
  const release = (e) => gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });

  return (
    <section ref={root} className="sh" onPointerMove={glow}>
      {image && <img className="sh-media" src={image} alt="" />}
      <svg className="sh-stroke" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <filter id="sh-warp"><feTurbulence baseFrequency="0.008 0.06" numOctaves="1" /><feDisplacementMap ref={warp} in="SourceGraphic" scale="0" /></filter>
        </defs>
      </svg>
      <p className="sh-brand sh-fade">{logo && <img src={logo} alt="" />}<span>Creative digital agency</span><small>Independent / 2026</small></p>
      <h1 className="sh-title" onPointerEnter={ripple} onClick={ripple}>
        <span className="sh-line"><span>WE CREATE.</span></span>
        <span className="sh-line sh-second"><span>YOU GROW.</span></span>
      </h1>
      <div className="sh-foot sh-fade">
        <p>We transform ambitious ideas into powerful digital experiences through design, development, marketing and automation.</p>
        <div className="sh-actions">
          <a className="sh-btn sh-primary" href={startHref} onPointerMove={pull} onPointerLeave={release}>START A PROJECT</a>
          <a className="sh-btn" href={workHref} onPointerMove={pull} onPointerLeave={release}>EXPLORE OUR WORK</a>
        </div>
      </div>
    </section>
  );
}
