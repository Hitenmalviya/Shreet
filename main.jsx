import React from "react";
import { createRoot } from "react-dom/client";
import { GalleryHeading } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";
import logo from "./logo.png";
import "./template.css";
import "./site.css";
import PageStroke from "./PageStroke.jsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import shreetLoading from "./assets/shreet-loading.png";
gsap.registerPlugin(ScrollTrigger);

function LoadingPage() {
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let settled = false;

    const finishLoading = () => {
      if (settled) return;
      settled = true;
      document.documentElement.classList.remove("is-loading");
      setReady(true);
    };

    document.documentElement.classList.add("is-loading");

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((resolve) => {
        if (document.readyState === "complete") resolve();
        else window.addEventListener("load", resolve, { once: true });
      }),
    ]).then(() => requestAnimationFrame(() => requestAnimationFrame(finishLoading)));

    return () => document.documentElement.classList.remove("is-loading");
  }, []);

  return (
    <div className={`loading-page${ready ? " is-ready" : ""}`} aria-label="Loading SHREET Studios">
      <div className="loading-page__mark">
        <img src={shreetLoading} alt="" />
      </div>
      <p className="loading-page__word" aria-label="CREATIVE STUDIO">
        {"CREATIVE STUDIO".split("").map((letter, index) => (
          <span key={`${letter}-${index}`} style={{ "--letter-index": index }}>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </p>
      <div className="loading-page__progress" aria-hidden="true"><span /></div>
    </div>
  );
}

const services = [
  ["Website development", "Fast, responsive websites built around your business goals."],
  ["UI/UX design", "Clear interfaces that are easy and pleasant to use."],
  ["Branding and logo design", "An identity people recognise and remember."],
  ["Graphic design", "Posters and social media creatives that fit your brand."],
  ["Meta Ads and digital marketing", "Campaigns that put you in front of the right audience."],
  ["Workflow automation", "Less repetitive work, more time to run your business."],
];
const imgs = ["https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1cad46d6-7825-49c7-aa11-2764c150eb8c_800w.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/bf85803f-e1fc-418c-94f7-c4f99a4eddc4_800w.webp", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2000&q=90", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/48af377b-c03c-4ecb-939f-47dfa5a175a1_800w.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e2449689-711a-4092-9414-985b099e2099_1600w.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/3fff90e0-12ec-478c-9afa-a8550e9b52e3_1600w.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/d59e2c33-a3b5-4390-a20c-c2154a1a0f6c_800w.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e6366a9f-2edd-47bf-90c2-c450208e3cfb_800w.webp"];
function Page() {
  React.useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 28);
    addEventListener("scroll", onScroll, { passive: true });
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".intro-title .line-mask span, .footer-word").forEach((t) => gsap.from(t, { yPercent: 100, duration: 1, ease: "power4.out", scrollTrigger: { trigger: t, start: "top 92%" } }));
      gsap.from(".intro-portrait", { clipPath: "inset(100% 0 0 0)", duration: 1.2, scrollTrigger: { trigger: ".intro-portrait", start: "top 82%" } });
      gsap.to(".cap-statement span", { color: "#fff", stagger: 1, scrollTrigger: { trigger: ".cap-intro", start: "top 70%", end: "bottom 70%", scrub: true } });
      gsap.to(".ticker-track", { xPercent: -50, ease: "none", duration: 22, repeat: -1 });
    });
    return () => { mm.revert(); removeEventListener("scroll", onScroll); };
  }, []);
  return (<>
    <LoadingPage />
    <header className="site-header">
      <a href="#top" className="logo"><img src={logo} alt="SHREET STUDIOS" /></a>
      <nav className="nav"><a href="#studio">Studio</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
      <a href="#contact" className="header-cta">Start a project ↗</a>
    </header>
    <main id="top">
      <PageStroke />
      <section className="shader-hero" aria-label="SHREET Studios introduction">
        <div className="shader-frame">
          <GalleryHeading
            variant="rising-diagonal"
            mode="light"
            font="serif"
            weight="400"
            headlineSize={1.15}
            hue={0}
            saturation={1.00}
            brightness={1.00}
          />
        </div>
        <div className="shader-hero__meta">
          <p>Independent creative studio</p>
          <p>Brand · Digital · Growth</p>
        </div>
        <div className="shader-hero__copy">
          <p>We turn clear ideas into memorable identities and digital experiences that move businesses forward.</p>
          <div className="shader-hero__actions">
            <a href="#contact">Start a project ↗</a>
            <a href="#studio">Discover the studio</a>
          </div>
        </div>
      </section>
      <section className="intro paper" id="studio">
        <div className="container grid12">
          <div className="intro-meta eyebrow"><span>01 / Studio</span><span>© 2026</span></div>
          <h2 className="intro-title display">{["We help startups", "and businesses", "build brands that", "stand out and grow."].map((l) => <div className="line-mask" key={l}><span>{l}</span></div>)}</h2>
        </div>
        <div className="container grid12 intro-lower">
          <div className="intro-portrait"><img src={imgs[0]} alt="" /></div>
          <div className="keywords">Creativity<br />Technology<br />Strategy</div>
          <div className="intro-copy"><p>We provide end-to-end digital solutions that build your brand, strengthen your online presence and accelerate growth.</p></div>
        </div>
      </section>
      <div className="ticker"><div className="ticker-track">{[...services, ...services].map(([t], i) => <span key={i}>{t} /</span>)}</div></div>
      <section className="capabilities dark" id="services">
        <div className="container">
          <div className="eyebrow">02 / Services</div>
          <div className="cap-intro"><div className="cap-statement display"><span>Ideas become design.</span><span>Design becomes presence.</span><span>Presence becomes growth.</span></div></div>
          {services.map(([t, d], i) => (<div className="cap-row" key={t}><div className="num">0{i + 1}</div><div className="image"><img src={imgs[(i + 1) % imgs.length]} alt="" /></div><h3 className="display">{t}</h3><p>{d}</p></div>))}
        </div>
      </section>
      <footer className="footer dark" id="contact">
        <div className="container footer-main">
          <h2 className="display">Have a project in mind?</h2>
          <p>[Add your email, phone or WhatsApp and social links here]</p>
        </div>
        <div className="container footer-meta"><span>We create. You grow.</span><span>© 2026 SHREET Studios</span></div>
        <div className="footer-word display">SHREET<span className="slash">/</span></div>
      </footer>
    </main>
  </>);
}
createRoot(document.getElementById("root")).render(<Page />);
