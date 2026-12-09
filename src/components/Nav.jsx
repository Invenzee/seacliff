import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "../icons";
const links = [["About","/#about"],["Services","/#services"],["Portfolio","/#work"],["Process","/#process"],["Testimonials","/#testimonials"]];
export default function Nav({solid=false}){
  const [open,setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(()=>{
    if (!open) return;
    const close = e => {if(e.key === "Escape"){setOpen(false);toggle.current?.focus()}};
    const wide = window.matchMedia("(min-width: 900px)");
    const resize = () => {if (wide.matches) setOpen(false)};
    window.addEventListener("keydown",close);wide.addEventListener("change",resize);
    return ()=>{window.removeEventListener("keydown",close);wide.removeEventListener("change",resize)};
  },[open]);
  return <header className={solid?"masthead section-shell is-solid":"masthead section-shell"}>
    <a href={solid?"/":"#top"} className="flex shrink-0 items-center overflow-visible" onClick={()=>setOpen(false)}>
      <img src="/logo-white.png" alt="Seacliff Ltd" className="h-[60px] w-auto max-w-none object-contain object-left sm:h-[60px]"/>
    </a>
    <nav id="main-menu" aria-label="Main navigation" className={open?"nav-items is-open":"nav-items"}>
      {links.map(([label,href])=><a href={href} key={href} onClick={()=>setOpen(false)}>{label}</a>)}
      <a className="mobile-cta" href="/#contact" onClick={()=>setOpen(false)}>Talk to Seacliff →</a>
    </nav>
    <div className="nav-cta"><ArrowLink href="/#contact">Talk to Seacliff</ArrowLink></div>
    <button type="button" className="nav-toggle" ref={toggle} aria-expanded={open} aria-controls="main-menu" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}><i/><i/></button>
  </header>
}
