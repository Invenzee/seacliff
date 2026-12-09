import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { portfolio } from "../data";

const compact = "(max-width: 740px)";
const short = "(max-width: 740px) and (max-height: 460px)";
function subscribe(callback) {
  const queries = [compact,short].map(q=>window.matchMedia(q));
  queries.forEach(q=>q.addEventListener("change",callback));
  return ()=>queries.forEach(q=>q.removeEventListener("change",callback));
}
function capacity(){
  if(window.matchMedia(short).matches) return 2;
  return window.matchMedia(compact).matches ? 4 : portfolio.length;
}
const src = item => `/images/portfolio/${item.file}.webp`;
const num = n => String(n).padStart(2,"0");

export default function Work(){
  const perPage = useSyncExternalStore(subscribe,capacity,()=>portfolio.length);
  const [first,setFirst] = useState(0);
  const [active,setActive] = useState(null);
  const dialog = useRef(null);
  const start = Math.floor(first/perPage)*perPage;
  const pages = Math.ceil(portfolio.length/perPage);
  const item = active===null ? null : portfolio[active];
  const step = dir => setActive(n=>(n+dir+portfolio.length)%portfolio.length);
  useEffect(()=>{
    const el = dialog.current;
    if(active!==null && !el.open) el.showModal();
  },[active]);
  return <section id="work" className="portfolio sky-section" aria-labelledby="portfolio-heading">
    <div className="section-shell portfolio-layout">
      <div className="portfolio-head"><div><p className="eyebrow"><i/> Selected work</p><h2 id="portfolio-heading" className="display">Portfolio.</h2></div>
        <p>Brand identities and websites.<br/>Select a piece for a closer look.</p></div>
      <div className="portfolio-grid">{portfolio.slice(start,start+perPage).map((p,i)=>
        <button className="portfolio-tile" key={p.file} onClick={()=>setActive(start+i)} aria-haspopup="dialog" aria-label={`View ${p.name}, ${p.kind}`}>
          <span className={`portfolio-art ${p.logo?"logo-art":""}`} style={{backgroundColor:p.color}}>
            <img src={src(p)} alt="" loading="lazy"/><span className="tile-open" aria-hidden="true">↗</span>
          </span>
          <span className="tile-caption"><b>{p.name}</b><small>{p.kind}</small></span>
        </button>)}</div>
      {pages>1 && <nav className="gallery-controls portfolio-controls" aria-label="Portfolio pages">
        <span className="sr-only" aria-live="polite">Page {start/perPage+1} of {pages}</span>
        <button aria-label="Previous portfolio page" onClick={()=>setFirst((start-perPage+portfolio.length)%portfolio.length)}>←</button>
        <button aria-label="Next portfolio page" onClick={()=>setFirst((start+perPage)%portfolio.length)}>→</button>
      </nav>}
    </div>
    <dialog className="portfolio-dialog" ref={dialog} aria-labelledby="art-title" onClose={()=>setActive(null)}
      onClick={e=>{if(e.target===e.currentTarget) dialog.current.close()}}
      onKeyDown={e=>{if(e.key==="ArrowLeft" || e.key==="ArrowRight"){e.preventDefault();step(e.key==="ArrowLeft"?-1:1)}}}>
      {item && <div className="art-viewer">
        <div className="art-bar"><div aria-live="polite"><strong id="art-title">{item.name}</strong><span>{item.kind}</span></div>
          <button autoFocus aria-label="Close artwork" onClick={()=>dialog.current.close()}>×</button></div>
        <img src={src(item)} alt={item.alt}/>
        <div className="art-bar"><span>{num(active+1)} / {num(portfolio.length)}</span><div className="gallery-controls">
          <button aria-label="Previous artwork" onClick={()=>step(-1)}>←</button><button aria-label="Next artwork" onClick={()=>step(1)}>→</button></div></div>
      </div>}
    </dialog>
  </section>
}
