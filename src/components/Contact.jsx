import Clouds from "./Clouds";
import { cards } from "../data";

function openEnquiryDraft(event) {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const message = [
    values.get("message").trim(),
    "",
    values.get("name").trim(),
    values.get("email").trim(),
  ].join("\r\n");
  const subject = "Project enquiry — " + values.get("service");
  window.location.href = "mailto:hello@seacliff.ltd?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
}

export default function Contact({preset="General enquiry"}) {
  return <section className="contact" id="contact" aria-labelledby="enquiry-heading">
    <div className="section-shell contact-panel">
      <div className="contact-clouds sky-section" aria-hidden="true"><Clouds/></div>
      <img className="enquiry-person" src="/images/enquiry-figure.webp" alt="" loading="lazy"/>
      <form className="enquiry-form" aria-labelledby="enquiry-heading" onSubmit={openEnquiryDraft}>
        <h2 id="enquiry-heading" className="display">Project enquiry</h2>
        <div className="enquiry-fields">
          <label>Your name<input type="text" name="name" autoComplete="name" maxLength="100" required/></label>
          <label>Email address<input type="email" name="email" autoComplete="email" maxLength="254" required/></label>
          <label className="field-wide">Service
            <select name="service" defaultValue={preset}>
              <option>General enquiry</option>
              {cards.map(({title}) => <option key={title}>{title}</option>)}
            </select>
          </label>
          <label className="field-wide">Tell us about your project
            <textarea name="message" rows="4" maxLength="2000" required/>
          </label>
        </div>
        <button className="btn" type="submit">Open email draft <span aria-hidden="true">→</span></button>
      </form>
    </div>
  </section>;
}
