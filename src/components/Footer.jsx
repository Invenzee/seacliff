import { cards, studio } from "../data";
const columns=[
  ["Explore",[["About us","/#about"],["Portfolio","/#work"],["Our approach","/#approach"],["Testimonials","/#testimonials"],["FAQs","/#faq"],["Contact","/#contact"]]],
  ["Services",cards.map(card=>[card.title,"/#"+card.title.toLowerCase().replaceAll(" ","-")])],
  ["Connect",[["Send an enquiry",`mailto:${studio.email}`],["Contact","/#contact"],["Privacy Policy",studio.privacyPath],["Terms & Conditions",studio.termsPath]]]
];
const stickers=[["Video","#9dddf9",0,0,16,46],["Research","#a6bbf9",15,0,18,-19],["Paid Ads","#ffe489",33,0,19,19],["Social Media","#a3b9fa",52,1,26,-30],["Analytics","#adf197",76,2,20,38],["Perf","#a5f58d",7,38,15,-58],["SEO","#f8a2d9",27,39,12,-32],["Brand","#ffe58e",41,44,16,45],["Strategy","#a2dffa",70,54,23,-28]];
export default function Footer(){
  return <footer className="footer">
    <div className="section-shell">
      <div className="footer-heading">
      <h2 className="display">Your next launch<br/>starts here.</h2>
      <div className="stickers" aria-hidden="true">{stickers.map(([t,c,x,y,size,r])=><span key={t} style={{"--sticker":c,left:x+"%",bottom:y+"%",width:size+"%",rotate:r+"deg"}}>{t}</span>)}</div>
      </div><div className="footer-columns">
        <div><a href="#top"><img src="/logo.png" alt="Seacliff Ltd" className="h-auto w-[180px] object-contain"/></a><p>Brand. Product. Growth.</p></div>
        {columns.map(([title,links])=><div key={title}><h3>{title}</h3><ul>{links.map(([t,h])=><li key={t}><a href={h}>{t}</a></li>)}</ul></div>)}
      </div><small>&copy; {new Date().getFullYear()} Seacliff Ltd. All rights reserved.</small>
    </div>
  </footer>
}
