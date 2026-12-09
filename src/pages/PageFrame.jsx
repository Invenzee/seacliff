import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../animate";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function PageFrame({ title, children }) {
  const page = useRef(null);
  useEffect(() => {
    document.title = `${title} — Seacliff`;
    window.scrollTo(0, 0);
    return () => { document.title = "Seacliff — Brand and digital product studio"; };
  }, [title]);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const elements = gsap.utils.selector(page.current);
      function reveal(group, children, distance = 34) {
        elements(group).forEach(trigger => {
          const targets = children ? trigger.querySelectorAll(children) : trigger;
          gsap.from(targets, {
            y: distance, opacity: 0, duration: .8, stagger: .095, ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger, start: "top 94%", once: true }
          });
        });
      }
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(".hero-line > span", { yPercent: 110, duration: 1.05, stagger: .13 })
        .from(".hero-copy p, .hero-copy .btn", { y: 22, opacity: 0, duration: .7, stagger: .12 }, .38)
        .from(".hero-person", { y: 55, opacity: 0, scale: .96, duration: 1.1 }, .1);
      reveal(".hero-stats", ".stat", 20);
      reveal(".page-block .display, .page-copy, .value-card, .include-list li, .proof-card, .fit-card, .page-step, .faq-items article, .comparison-card, .studio-service-card, .audience");
      reveal(".enquiry-form, .enquiry-person, .footer-heading .display, .footer-columns > div");
    }, page);
    let mounted = true;
    const refresh = () => { if (mounted) ScrollTrigger.refresh(); };
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => { mounted = false; window.removeEventListener("load", refresh); media.revert(); };
  }, [title]);
  return <div ref={page} className="inner-page">
    <Nav/>
    <main>{children}</main>
    <Footer/>
  </div>;
}
