import { ArrowLink } from "../icons";

export default function Hero() {
  return <section id="top" className="hero">
    <div className="hero-sky" aria-hidden="true"/>
    <div className="section-shell">
      <div className="hero-copy">
        <h1 aria-label="Design it. Launch it."><span className="hero-line" aria-hidden="true"><span>Design it.</span></span><span className="hero-line" aria-hidden="true"><span>Launch it.</span></span></h1>
        <p>Seacliff is a digital product agency for teams building a brand, launching a website or bringing an app to market.</p>
        <ArrowLink href="#contact">Start a project</ArrowLink>
      </div>
      <img className="hero-person" src="/images/hero-man.png" width="797" height="795" alt="" fetchPriority="high"/>
      <div className="hero-stats">
        {[[ "Seacliff", "Digital product studio" ],[ "Design", "Logos & branding" ],[ "Develop", "Websites & apps" ],[ "Grow", "Search & social" ]].map(([name,label])=>
          <div className="stat" key={name}><strong>{name}</strong><span>{label}</span></div>)}
      </div>
    </div>
  </section>
}
