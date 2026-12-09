import { sampleTestimonials } from "../data";

export default function Testimonials(){
  return <section className="testimonials" id="testimonials" aria-labelledby="testimonials-heading">
    <div className="section-shell">
      <p className="eyebrow"><i/> Testimonials</p>
      <div className="testimonial-heading"><h2 className="display" id="testimonials-heading">Client voices.</h2>
        <p>Illustrative testimonials for this preview.</p></div>
      <div className="quote-grid">{sampleTestimonials.map((item,i)=><figure className="quote-card" key={item.service}>
        <div className="quote-top"><span aria-hidden="true">“</span><small>{item.service}</small></div>
        <blockquote>{item.quote}</blockquote>
        <figcaption><strong>{item.role}</strong><span>Sample {String(i+1).padStart(2,"0")}</span></figcaption>
      </figure>)}</div>
    </div>
  </section>
}
