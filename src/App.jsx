import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "./animate";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import Audiences from "./components/Audiences";
import Work from "./components/Work";
import Process from "./components/Process";
import Beyond from "./components/Beyond";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Legal from "./pages/Legal";
import AboutPage from "./pages/AboutPage";
import ServicePage from "./pages/ServicePage";
import { serviceBySlug } from "./data";

function currentPath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

function serviceFromPath(path) {
  if (!path.startsWith("/services/")) return null;
  return serviceBySlug(path.slice("/services/".length));
}

function isAppPage(path) {
  return path === "/" || path === "/about" || path === "/privacy-policy" || path === "/terms-conditions" || Boolean(serviceFromPath(path));
}

export default function App() {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const sync = () => setPath(currentPath());
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const next = url.pathname.replace(/\/+$/, "") || "/";
      if (!isAppPage(next)) return;
      event.preventDefault();
      const nextUrl = next + url.hash;
      if (nextUrl === window.location.pathname + window.location.hash) return;
      window.history.pushState({}, "", nextUrl);
      setPath(next);
      if (url.hash) {
        requestAnimationFrame(() => document.querySelector(url.hash)?.scrollIntoView());
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("popstate", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);
  if (path === "/about") return <AboutPage/>;
  const service = serviceFromPath(path);
  if (service) return <ServicePage card={service} key={service.title}/>;
  if (path === "/privacy-policy") return <Legal doc="privacy"/>;
  if (path === "/terms-conditions") return <Legal doc="terms"/>;
  return <Home/>;
}

function Home() {
  const page = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const elements = gsap.utils.selector(page.current);
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(".hero-line > span", { yPercent: 110, duration: 1.05, stagger: .13 })
        .from(".hero-copy p, .hero-copy .btn", { y: 22, opacity: 0, duration: .7, stagger: .12 }, .38)
        .from(".hero-person", { y: 55, opacity: 0, scale: .96, duration: 1.1 }, .1);

      // Trigger each group on its own bounds so tall sections also work on phones.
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
      reveal(".hero-stats", ".stat", 20);
      reveal(".about-head, .about-body, .services .display, .audiences .display, .portfolio-head");
      reveal(".portfolio-grid", null, 18);
      reveal(".service-rail", ".service-card", 48);
      reveal(".audience, .process-copy, .process-list li");
      reveal(".portrait-strip", "img", 18);
      reveal(".comparison-copy, .comparison-card, .testimonial-heading, .quote-card, .faq .display, .faq-items article");
      reveal(".enquiry-form, .enquiry-person, .footer-heading .display, .footer-columns > div");
      reveal(".stickers", "span", 18);

    }, page);
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      // The sky moves behind the figure independently of its entrance animation.
      gsap.to(".hero-sky", { yPercent: 12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }, page);
    let mounted = true;
    const refresh = () => {if(mounted) ScrollTrigger.refresh()};
    document.fonts?.ready.then(refresh);
    window.addEventListener("load",refresh);
    return () => {mounted=false;window.removeEventListener("load",refresh);media.revert()};
  },[]);
  return <div ref={page}>
    <Nav/>
    <main><Hero/><About/><Services/><Audiences/><Work/><Process/><Beyond/><Testimonials/><Faq/><Contact/></main>
    <Footer/>
  </div>;
}
