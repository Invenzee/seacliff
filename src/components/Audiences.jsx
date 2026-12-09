import { audiences, faces } from "../data";
import { Icon } from "../icons";
export default function Audiences() {
  return <section className="audiences" id="audiences">
    <div className="section-shell">
      <h2 className="display">Who we<br/>work with.</h2>
      <p className="section-intro">The brief changes with the business. Here are a few places we can start.</p>
      <div className="audience-grid">
        {audiences.map((a,i)=><article key={a.title} className={`audience audience-${i}`}>
          <span className="badge" style={{background:a.tint}}><Icon name={a.icon}/></span><h3>{a.title}</h3><p>{a.body}</p>
        </article>)}
        <div className="portrait-strip" aria-hidden="true">{faces.map(src=><img key={src} src={src} alt="" loading="lazy"/>)}</div>
      </div>
    </div>
  </section>
}
