import { audiences, cards, faces, servicePath } from "../data";
import { ArrowLink, Icon } from "../icons";
import Contact from "../components/Contact";
import Clouds from "../components/Clouds";
import PageFrame from "./PageFrame";
import PageHero from "./PageHero";
import { aboutPage } from "./pageContent";

const values = [
  { title: "One brief", body: "Brand, product and launch share a single set of goals instead of three separate kickoffs." },
  { title: "Working versions", body: "You review a site, app or identity in context, not a deck of disconnected screens." },
  { title: "Stay through launch", body: "Designers, developers and marketers are still in the room when the work goes live." },
  { title: "Handover you can use", body: "Files, a CMS and a guide your team can pick up on the next brief." },
];

const principles = [
  ["Brief", "One shared brief for brand, product and launch.", "A separate brief for each specialist you hire."],
  ["Delivery", "Designers and developers review the same working prototype.", "Your team coordinates reviews between partners."],
  ["Launch", "One launch plan covering the build, search and social.", "Each partner hands over its own deliverables."],
];

export default function AboutPage() {
  return <PageFrame title={aboutPage.title}>
    <PageHero eyebrow="About Seacliff" lines={aboutPage.hero.lines} lede={aboutPage.hero.lede} stats={aboutPage.hero.stats}/>

    <section className="about page-block" id="story" aria-labelledby="story-heading">
      <div className="section-shell about-layout">
        <div className="about-head"><p className="eyebrow"><i/> The studio</p>
          <h2 id="story-heading" className="display">Designers,<br/>builders, marketers.</h2></div>
        <div className="about-body page-copy">
          <p className="about-lede">We design the identity people remember and build the websites and apps they use.</p>
          <p>Bring a sketch, an existing product or a problem customers keep running into. We turn it into a brief, work through it with you and stay involved through launch — whether that is a logo, a site, an app or the campaign around it.</p>
          <ArrowLink href="#contact" tone="blue">Talk to Seacliff</ArrowLink>
        </div>
      </div>
    </section>

    <section className="page-values page-block" id="values" aria-labelledby="values-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> How we work</p>
        <h2 id="values-heading" className="display">What we hold<br/>to on every brief.</h2>
        <div className="values-grid">{values.map(item =>
          <article className="value-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
        )}</div>
      </div>
    </section>

    <section className="audiences page-block" id="who" aria-labelledby="who-heading">
      <div className="section-shell">
        <h2 id="who-heading" className="display">Who we<br/>work with.</h2>
        <p className="section-intro">The brief changes with the business. Here are a few places we can start.</p>
        <div className="audience-grid">
          {audiences.map((a, i) => <article key={a.title} className={`audience audience-${i}`}>
            <span className="badge" style={{ background: a.tint }}><Icon name={a.icon}/></span>
            <h3>{a.title}</h3><p>{a.body}</p>
          </article>)}
          <div className="portrait-strip" aria-hidden="true">{faces.map(src => <img key={src} src={src} alt="" loading="lazy"/>)}</div>
        </div>
      </div>
    </section>

    <section className="page-services page-block" id="studio-services" aria-labelledby="studio-services-heading">
      <div className="section-shell">
        <p className="eyebrow"><i/> The work</p>
        <h2 id="studio-services-heading" className="display">Six services.<br/>One studio.</h2>
        <p className="page-copy section-intro">Start with one of them or brief us on a launch that needs several at once.</p>
        <div className="studio-service-grid">{cards.map(card =>
          <a className="studio-service-card" href={servicePath(card.title)} key={card.title}>
            <span className="badge" style={{ background: card.tint }}><Icon name={card.icon}/></span>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </a>
        )}</div>
      </div>
    </section>

    <section className="comparison sky-section page-block" id="together" aria-labelledby="together-heading">
      <Clouds/>
      <div className="section-shell comparison-layout">
        <div className="comparison-copy page-copy"><p className="eyebrow"><i/> Working together</p>
          <h2 id="together-heading" className="display">Who connects<br/>the dots?</h2>
          <p>When your logo, website and launch campaign share a deadline, someone has to keep them aligned. Here is how the work is organised.</p></div>
        <div className="comparison-cards">{["With Seacliff", "With other agencies"].map((title, i) =>
          <article className="comparison-card" key={title}>
            <p className="eyebrow">{i === 0 ? "One connected team" : "Separate specialists"}</p>
            <h3>{title}</h3>
            <dl>{principles.map(row => <div key={row[0]}><dt>{row[0]}</dt><dd>{row[i + 1]}</dd></div>)}</dl>
          </article>
        )}</div>
      </div>
    </section>

    <Contact/>
  </PageFrame>;
}
