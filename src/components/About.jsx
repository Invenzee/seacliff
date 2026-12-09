import { ArrowLink } from "../icons";

export default function About(){
  return <section id="about" className="about" aria-labelledby="about-heading">
    <div className="section-shell about-layout">
      <div className="about-head"><p className="eyebrow"><i/> About Seacliff</p>
        <h2 id="about-heading" className="display">One team for<br/>brand & digital.</h2></div>
      <div className="about-body"><p className="about-lede">We design the identity people remember and build the websites and apps they use.</p>
        <p>Bring us a sketch, an existing product or a problem your customers keep running into. Our designers, developers and marketers turn it into a brief, work through it with you and stay involved through launch.</p>
        <ArrowLink href="#work" tone="blue">Explore our portfolio</ArrowLink></div>
    </div>
  </section>
}
