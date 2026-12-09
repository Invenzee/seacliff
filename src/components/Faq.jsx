import { useState } from "react";
import { faqs } from "../data";
import { ArrowLink } from "../icons";
export default function Faq(){
  const [open,setOpen]=useState(0);
  return <section className="faq" id="faq">
    <div className="section-shell">
      <div><h2 className="display">Frequently<br/>asked questions</h2>
        <p>If you didn’t find the answer you need,<br/>please get in touch with us.</p>
        <b>Have a question about your project?</b><ArrowLink tone="blue">Talk to Seacliff</ArrowLink></div>
      <div className="faq-items">{faqs.map(({q,a},i)=><article key={q} className={open===i?"expanded":""}>
        <h3><button aria-controls={`answer-${i}`} id={`question-${i}`} aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}>{q}<span aria-hidden="true">{open===i?"−":"+"}</span></button></h3>
        <p id={`answer-${i}`} role="region" aria-labelledby={`question-${i}`} hidden={open!==i}>{a}</p>
      </article>)}</div>
    </div>
  </section>
}
