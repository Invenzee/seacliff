import Clouds from "./Clouds";

const rows = [
  ["Brief","One shared brief for brand, product and launch.","A separate brief for each specialist you hire."],
  ["Delivery","Designers and developers review the same working prototype.","Your team coordinates reviews between partners."],
  ["Launch","One launch plan covering the build, search and social.","Each partner hands over its own deliverables."],
];
export default function Beyond(){
  return <section id="approach" className="comparison sky-section" aria-labelledby="compare-heading">
    <Clouds/>
    <div className="section-shell comparison-layout">
      <div className="comparison-copy"><p className="eyebrow"><i/> Working together</p>
        <h2 id="compare-heading" className="display">Who connects<br/>the dots?</h2>
        <p>When your logo, website and launch campaign share a deadline, someone has to keep them aligned. Here’s how the work is organised.</p></div>
      <div className="comparison-cards">{["With Seacliff","With other agencies"].map((title,i)=>
        <article className="comparison-card" key={title}><p className="eyebrow">{i===0?"One connected team":"Separate specialists"}</p><h3>{title}</h3>
          <dl>{rows.map(row=><div key={row[0]}><dt>{row[0]}</dt><dd>{row[i+1]}</dd></div>)}</dl>
        </article>)}</div>
    </div>
  </section>
}
