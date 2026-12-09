import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "../icons";
import { cards, servicePath } from "../data";

export default function Nav({solid=false}){
  const [open,setOpen] = useState(false);
  const toggle = useRef(null);
  const home = (typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : "/") === "/";
  useEffect(()=>{
    if (!open) return;
    const close = e => {if(e.key === "Escape"){setOpen(false);toggle.current?.focus()}};
    const wide = window.matchMedia("(min-width: 900px)");
    const resize = () => {if (wide.matches) setOpen(false)};
    window.addEventListener("keydown",close);wide.addEventListener("change",resize);
    return ()=>{window.removeEventListener("keydown",close);wide.removeEventListener("change",resize)};
  },[open]);
  return <header className={solid?"masthead section-shell is-solid":"masthead section-shell"}>
    <a href={solid || !home ? "/" : "#top"} className="flex shrink-0 items-center overflow-visible" onClick={()=>setOpen(false)}>
      <img src="/logo-white.png" alt="Seacliff Ltd" className="h-[60px] w-auto max-w-none object-contain object-left sm:h-[60px]"/>
    </a>
    <nav id="main-menu" aria-label="Main navigation" className={open?"nav-items is-open":"nav-items"}>
      <a href="/about" onClick={()=>setOpen(false)}>About</a>
      <div className="nav-services">
        <span className="nav-services-label">Services</span>
        <div className="nav-panel">
          {cards.map(card => <a href={servicePath(card.title)} key={card.title} onClick={()=>setOpen(false)}>{card.title}</a>)}
        </div>
      </div>
      <a className="mobile-cta" href={solid?"/#contact":"#contact"} onClick={()=>setOpen(false)}>Talk to Seacliff →</a>
    </nav>
    <div className="nav-cta"><ArrowLink href={solid?"/#contact":"#contact"}>Talk to Seacliff</ArrowLink></div>
    <button type="button" className="nav-toggle" ref={toggle} aria-expanded={open} aria-controls="main-menu" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}><i/><i/></button>
  </header>
}
