import { ArrowLink } from "../icons";

export default function PageHero({ eyebrow, lines, lede, stats, label }) {
  return <section id="top" className="hero">
    <div className="hero-sky" aria-hidden="true"/>
    <div className="section-shell">
      <div className="hero-copy">
        {eyebrow ? <p className="eyebrow"><i/> {eyebrow}</p> : null}
        <h1 aria-label={label || lines.join(" ")}>{lines.map(line =>
          <span className="hero-line" key={line} aria-hidden="true"><span>{line}</span></span>
        )}</h1>
        <p>{lede}</p>
        <ArrowLink href="#contact">Start a project</ArrowLink>
      </div>
      <img className="hero-person" src="/images/hero-man.png" width="797" height="795" alt="" fetchPriority="high"/>
      <div className="hero-stats">
        {stats.map(([name, labelText]) =>
          <div className="stat" key={name}><strong>{name}</strong><span>{labelText}</span></div>
        )}
      </div>
    </div>
  </section>;
}
