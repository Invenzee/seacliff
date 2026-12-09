import { useLayoutEffect, useRef, useState } from "react";
import { cards } from "../data";
import { Icon } from "../icons";
import { gsap, ScrollTrigger } from "../animate";

export default function Services() {
  const section = useRef(null), rail = useRef(null), manual = useRef(false);
  const [ends,setEnds] = useState({first:true,last:false});
  useLayoutEffect(() => {
    const el = rail.current;
    function sync(){
      const first = el.scrollLeft < 2;
      const last = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEnds(old=>old.first===first && old.last===last ? old : {first,last});
    }
    const resize = new ResizeObserver(sync);
    resize.observe(el);
    el.addEventListener("scroll",sync,{passive:true});
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({ trigger:section.current, start:"top bottom",end:"bottom top",
        onUpdate:self=>{if(!manual.current) el.scrollLeft = self.progress*(el.scrollWidth-el.clientWidth)}
      });
    });
    function followHash(){
      const card = Array.from(el.children).find(node=>"#"+node.id===location.hash);
      if(card){ manual.current=true; el.scrollLeft=card.offsetLeft-el.firstElementChild.offsetLeft; }
    }
    followHash();sync();window.addEventListener("hashchange",followHash);
    return ()=>{mm.revert();resize.disconnect();el.removeEventListener("scroll",sync);window.removeEventListener("hashchange",followHash)};
  }, []);
  function move(dir){
    manual.current=true;
    const el=rail.current;
    const width=el.children[1].offsetLeft-el.children[0].offsetLeft;
    el.scrollBy({left:dir*width,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  return <section className="services sky-section" id="services" ref={section}>
    <div className="section-shell">
      <h2 className="display">Six digital services.<br/>One studio.</h2>
      <div className="service-rail" id="service-rail" ref={rail} tabIndex="0" role="region" aria-label="Explore the six digital services"
        onPointerDown={()=>{manual.current=true}} onKeyDown={()=>{manual.current=true}} onWheel={e=>{if(e.deltaX || e.shiftKey) manual.current=true}}>
        {cards.map(card=><article key={card.title} id={card.title.toLowerCase().replaceAll(" ","-")} className="service-card">
          <img src={card.image} alt="" loading="lazy"/>
          <span className="badge" style={{background:card.tint}}><Icon name={card.icon}/></span>
          <div className="service-caption"><h3>{card.title}</h3><p>{card.body}</p></div>
        </article>)}
      </div>
      <div className="gallery-controls service-controls">
        <button aria-controls="service-rail" aria-label="Previous service" disabled={ends.first} onClick={()=>move(-1)}>←</button>
        <button aria-controls="service-rail" aria-label="Next service" disabled={ends.last} onClick={()=>move(1)}>→</button>
      </div>
    </div>
  </section>
}
