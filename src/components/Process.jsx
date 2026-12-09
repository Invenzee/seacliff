import { steps } from "../data";
import { ArrowLink } from "../icons";
export default function Process(){
  return <section id="process" className="process">
    <div className="section-shell">
      <div className="process-copy"><h2 className="display">From first brief<br/>to launch day.</h2>
        <p>We sketch the experience, put a working version in your hands and use your feedback to shape the release.</p>
        <ArrowLink tone="blue">Talk to Seacliff</ArrowLink></div>
      <ol className="process-list">{steps.map((s,i)=><li key={s.n}>
        <img src={s.image} alt="" loading="lazy"/><div><h3><span>{s.n}</span> {s.title}</h3>{i===1 && <p>{s.body}</p>}</div>
      </li>)}</ol>
    </div>
  </section>
}
