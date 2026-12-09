import { useState } from "react";
import { ArrowLink } from "../icons";
import Contact from "../components/Contact";
import PageFrame from "./PageFrame";
import PageHero from "./PageHero";
import { servicePages } from "./pageContent";

export default function ServicePage({ card }) {
  const page = servicePages[card.title.toLowerCase().replaceAll(" ", "-")];
  const [open, setOpen] = useState(0);
  return <PageFrame title={card.title}>
    <PageHero eyebrow={card.title} lines={page.lines} lede={page.lede} stats={page.stats} label={page.lines.join(" ")}/>

    <section className="about page-block" aria-labelledby="problem-heading">
      <div className="section-shell about-layout">
        <div className="about-head"><p className="eyebrow"><i/> The brief</p>
          <h2 id="problem-heading" className="display">{page.problem.heading}</h2></div>
        <div className="about-body page-copy">
          <p className="about-lede">{page.problem.lede}</p>
          <p>{page.problem.body}</p>
          <ArrowLink href="#contact" tone="blue">Start a project</ArrowLink>
        </div>
      </div>
    </section>

    <section className="page-values page-block" aria-labelledby="deliver-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> Deliverables</p>
        <h2 id="deliver-heading" className="display">{page.deliver.heading}</h2>
        <div className="values-grid">{page.deliver.items.map(item =>
          <article className="value-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
        )}</div>
      </div>
    </section>

    <section className="page-steps page-block" aria-labelledby="process-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> Process</p>
        <h2 id="process-heading" className="display">{page.process.heading}</h2>
        <ol className="page-step-list">{page.process.steps.map(step =>
          <li className="page-step" key={step.n}>
            <span>{step.n}</span>
            <div><h3>{step.title}</h3><p>{step.body}</p></div>
          </li>
        )}</ol>
      </div>
    </section>

    <section className="page-fit page-block" aria-labelledby="fit-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> Fit</p>
        <h2 id="fit-heading" className="display">{page.fit.heading}</h2>
        <div className="fit-grid">{page.fit.items.map(item =>
          <article className="fit-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
        )}</div>
      </div>
    </section>

    <section className="page-include sky-section page-block" aria-labelledby="include-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> Scope</p>
        <h2 id="include-heading" className="display">{page.included.heading}</h2>
        <ul className="include-list">{page.included.items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="page-proof page-block" aria-labelledby="proof-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> After the work</p>
        <h2 id="proof-heading" className="display">{page.proof.heading}</h2>
        <div className="proof-grid">{page.proof.items.map(item =>
          <article className="proof-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
        )}</div>
      </div>
    </section>

    <section className="faq page-block" aria-labelledby="service-faq-heading">
      <div className="section-shell">
        <div><h2 id="service-faq-heading" className="display">Questions<br/>about this work</h2>
          <p>If you did not find the answer you need, send a brief and we will follow up.</p>
          <b>Ready to start?</b><ArrowLink tone="blue">Talk to Seacliff</ArrowLink></div>
        <div className="faq-items">{page.faqs.map(({ q, a }, i) =>
          <article key={q} className={open === i ? "expanded" : ""}>
            <h3><button aria-controls={`service-answer-${i}`} id={`service-question-${i}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}<span aria-hidden="true">{open === i ? "−" : "+"}</span></button></h3>
            <p id={`service-answer-${i}`} role="region" aria-labelledby={`service-question-${i}`} hidden={open !== i}>{a}</p>
          </article>
        )}</div>
      </div>
    </section>

    <Contact preset={card.title}/>
  </PageFrame>;
}
