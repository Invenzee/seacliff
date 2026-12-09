import { useEffect } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { studio } from "../data";

const { brand, legalName, email, phone, phoneHref, address, website, privacyPath, termsPath, effectiveDate } = studio;

function PrivacyBody() {
  return <>
    <h2>1. Introduction</h2>
    <p>Welcome to {brand} (“we,” “us,” or “our”). We value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, protect, and disclose information when you visit our website, use our services, submit information through our forms, or communicate with us through SMS, email, phone, or other communication channels.</p>
    <p>By using our website or services, you acknowledge the practices described in this Privacy Policy.</p>

    <h2>2. Information We Collect</h2>
    <p>We may collect the following types of information:</p>
    <h3>Personal Information</h3>
    <p>Depending on how you interact with us, we may collect your:</p>
    <ul>
      <li>Name</li>
      <li>Email address</li>
      <li>Phone number</li>
      <li>Company or business name</li>
      <li>Mailing address</li>
      <li>Other contact information you voluntarily provide</li>
    </ul>
    <h3>Communication Information</h3>
    <p>We may collect information contained in communications you send to us, including:</p>
    <ul>
      <li>SMS messages</li>
      <li>Email communications</li>
      <li>Phone communications</li>
      <li>Contact form submissions</li>
      <li>Other correspondence with {brand}</li>
    </ul>
    <h3>Website and Usage Information</h3>
    <p>We may collect information about how you interact with our website, including browser type, device information, IP address, pages visited, and other standard website usage information.</p>

    <h2>3. How We Use Your Information</h2>
    <p>We may use the information we collect to:</p>
    <ul>
      <li>Provide, operate, and maintain our services.</li>
      <li>Respond to inquiries and customer requests.</li>
      <li>Communicate with you about our services.</li>
      <li>Send appointment reminders, service updates, account notifications, and other requested communications.</li>
      <li>Send promotional or marketing communications when you have provided the appropriate consent.</li>
      <li>Process and manage customer requests and interactions.</li>
      <li>Improve our website, services, and customer experience.</li>
      <li>Maintain records of communications and consent.</li>
      <li>Prevent fraud, abuse, or unauthorized activity.</li>
      <li>Comply with applicable legal and regulatory requirements.</li>
    </ul>

    <h2>4. SMS Communications and Consent</h2>
    <p>If you voluntarily provide your mobile phone number and affirmatively opt in to receive SMS messages from {brand}, you consent to receive text messages from {brand} for the purposes described during the opt-in process.</p>
    <p>Depending on the consent provided, SMS communications may include:</p>
    <ul>
      <li>Service-related updates</li>
      <li>Appointment reminders</li>
      <li>Account notifications</li>
      <li>Customer service communications</li>
      <li>Important service notifications</li>
      <li>Promotional or marketing messages</li>
    </ul>
    <p>Message frequency may vary. Message and data rates may apply.</p>
    <p>Consent to receive SMS messages is not a condition of purchasing any goods or services from {brand}.</p>

    <h3>4.1 How We Collect SMS Consent</h3>
    <p>SMS consent may be collected through an approved {brand} website form, contact form, registration form, or other direct communication method where the user is clearly informed that they are agreeing to receive SMS messages.</p>
    <p>Where SMS consent is collected through a website form:</p>
    <ul>
      <li>The SMS consent checkbox is presented separately from other required terms.</li>
      <li>The SMS consent checkbox is not pre-checked.</li>
      <li>The user must take an affirmative action to provide SMS consent.</li>
      <li>The opt-in disclosure identifies {brand} as the sender of the messages.</li>
      <li>The disclosure explains the general purpose of the messages.</li>
      <li>The disclosure explains that message frequency may vary.</li>
      <li>The disclosure states that message and data rates may apply.</li>
      <li>The disclosure provides instructions for opting out by replying STOP.</li>
      <li>The disclosure provides instructions for obtaining help by replying HELP.</li>
      <li>Links to this Privacy Policy and our Terms of Service are provided where applicable.</li>
    </ul>

    <h3>4.2 SMS Opt-In Disclosure</h3>
    <p>When a user opts in to receive SMS messages from {brand}, the following or substantially similar disclosure may be presented:</p>
    <blockquote>“By checking this box, I agree to receive SMS text messages from {brand} regarding services, updates, notifications, and promotional communications. Message frequency may vary. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out at any time. Reply HELP for help. View our Privacy Policy and Terms of Service.”</blockquote>
    <p>Users are not required to provide SMS consent in order to submit a general inquiry or purchase services unless specifically stated otherwise for a particular service.</p>

    <h3>4.3 Opting Out of SMS Messages</h3>
    <p>You may stop receiving SMS messages from {brand} at any time by replying STOP to a message from us.</p>
    <p>After you send STOP, you may receive a confirmation message acknowledging your opt-out request. You will no longer receive SMS messages from that messaging program unless you subsequently provide consent to receive them again.</p>

    <h3>4.4 SMS Support</h3>
    <p>For assistance with SMS communications, reply HELP to a message from {brand} or contact us through our website:</p>
    <p>Website: <a href={website}>{website}</a></p>

    <h3>4.5 SMS Message Frequency and Rates</h3>
    <p>Message frequency may vary depending on the nature of the communication and your interaction with {brand}.</p>
    <p>Message and data rates may apply.</p>
    <p>SMS delivery is subject to your mobile carrier’s network availability, policies, and terms.</p>

    <h3>4.6 SMS Consent Records</h3>
    <p>We may maintain records of SMS consent for compliance, security, and customer service purposes. These records may include the date and time of consent, the method through which consent was obtained, the relevant form or webpage, and other information reasonably necessary to document the consent.</p>

    <h2>5. Sharing Your Information</h2>
    <p>We do not sell or rent your personal information to third parties.</p>
    <h3>Mobile Information and SMS Consent</h3>
    <p>We do not sell, rent, or share mobile phone numbers, SMS opt-in information, or SMS consent data with third parties or affiliates for their own marketing or promotional purposes.</p>
    <p>Your mobile phone number and SMS opt-in information will not be shared with third parties or affiliates for marketing purposes.</p>
    <p>We may use trusted service providers that assist us with operating our website, communications, customer service, or SMS delivery. Such providers may process information only as necessary to provide services to {brand} and are not authorized to use your mobile information or SMS consent for their own independent marketing purposes.</p>
    <p>We may also disclose information when required by law, legal process, court order, or governmental request, or when reasonably necessary to protect the rights, safety, security, or property of {brand}, our customers, or others.</p>
    <p>Mobile information and SMS opt-in data are excluded from any other category of information-sharing described in this Privacy Policy.</p>

    <h2>6. Data Security</h2>
    <p>We implement reasonable technical, administrative, and organizational safeguards designed to protect personal information against unauthorized access, disclosure, alteration, or misuse.</p>
    <p>However, no method of electronic transmission or storage is completely secure, and we cannot guarantee absolute security.</p>

    <h2>7. Data Retention</h2>
    <p>We retain personal information for as long as reasonably necessary to provide our services, maintain business and communication records, comply with legal and regulatory obligations, resolve disputes, enforce our agreements, and protect our legitimate business interests.</p>
    <p>SMS consent records may be retained as necessary to demonstrate compliance with applicable messaging requirements and to honor opt-out requests.</p>

    <h2>8. Your Privacy Rights</h2>
    <p>Depending on applicable law, you may have the right to:</p>
    <ul>
      <li>Request access to personal information we maintain about you.</li>
      <li>Request correction of inaccurate or incomplete information.</li>
      <li>Request deletion of certain personal information.</li>
      <li>Opt out of marketing communications.</li>
      <li>Opt out of SMS communications by replying STOP.</li>
      <li>Request information regarding how your personal information is used.</li>
    </ul>
    <p>To make a privacy-related request, please contact us through the information provided below.</p>

    <h2>9. Cookies and Website Technologies</h2>
    <p>Our website may use cookies and similar technologies to operate the website, understand website usage, improve functionality, and enhance the user experience.</p>
    <p>You may be able to control cookies through your browser settings. Disabling certain cookies may affect some website functionality.</p>

    <h2>10. Third-Party Websites and Services</h2>
    <p>Our website may contain links to third-party websites, platforms, or services.</p>
    <p>{brand} is not responsible for the privacy practices, security, or content of third-party websites. We encourage you to review the privacy policies of third-party websites before providing them with personal information.</p>

    <h2>11. Children’s Privacy</h2>
    <p>Our website and services are not directed toward children under the age of 13. We do not knowingly collect personal information from children under 13.</p>
    <p>If we become aware that we have collected personal information from a child under 13 without appropriate consent, we will take reasonable steps to delete that information.</p>

    <h2>12. Changes to This Privacy Policy</h2>
    <p>We may update this Privacy Policy from time to time to reflect changes to our services, business practices, legal requirements, or privacy practices.</p>
    <p>Any updates will be posted on this page with a revised effective date.</p>
    <p>We encourage you to review this Privacy Policy periodically for the latest information about our privacy practices.</p>

    <h2>13. Contact Us</h2>
    <p>If you have questions, concerns, or requests regarding this Privacy Policy or our SMS communications, please contact us:</p>
    <p>
      {legalName}<br/>
      Email: <a href={`mailto:${email}`}>{email}</a><br/>
      Phone: <a href={phoneHref}>{phone}</a><br/>
      Address: {address}<br/>
      Website: <a href={website}>{website}</a>
    </p>
    <p>For SMS support, you may also reply HELP to a {brand} SMS message.</p>
    <p>To stop receiving SMS messages, reply STOP at any time.</p>

    <h2>14. Terms of Service</h2>
    <p>For additional information regarding our SMS communications, including messaging practices, please review our Terms of Service:</p>
    <p>Terms of Service: <a href={termsPath}>Terms &amp; Conditions</a></p>
    <p>Our Privacy Policy is available at:</p>
    <p>Privacy Policy: <a href={privacyPath}>Privacy Policy</a></p>
    <p>By using our website or services and voluntarily opting in to receive SMS communications, you acknowledge this Privacy Policy and the applicable terms presented during the opt-in process.</p>
  </>;
}

function TermsBody() {
  return <>
    <p>These SMS Terms &amp; Conditions apply to text messages sent by {brand}. By providing your mobile phone number and voluntarily opting in to receive SMS messages from {brand}, you agree to the following terms.</p>

    <h2>1. SMS Consent</h2>
    <p>By providing your phone number and opting in to SMS communications, you expressly consent to receive text messages from {brand} regarding your inquiries, consultation requests, appointments, project updates, service-related communications, account or project notifications, and other relevant business communications.</p>
    <p>SMS consent is collected through {brand} website forms where users voluntarily provide their phone number and actively check an unchecked SMS consent checkbox. The SMS consent checkbox is presented separately from other terms and clearly identifies {brand} as the sender of the messages.</p>
    <p>Consent to receive SMS messages is not a condition of purchasing any products or services from {brand}.</p>

    <h2>2. Message Frequency</h2>
    <p>Message frequency may vary based on your interactions with {brand}, including inquiries, consultations, projects, appointments, service requests, and other communications.</p>

    <h2>3. Message and Data Rates</h2>
    <p>Message and data rates may apply depending on your mobile carrier and mobile service plan. {brand} is not responsible for any charges imposed by your mobile carrier.</p>

    <h2>4. Opt-Out</h2>
    <p>You can opt out of receiving SMS messages at any time by replying STOP to any message received from {brand}.</p>
    <p>After you send STOP, you may receive a confirmation message acknowledging your opt-out request. You will no longer receive SMS messages from the applicable messaging program unless you choose to opt in again.</p>

    <h2>5. Help</h2>
    <p>For assistance with SMS communications, reply HELP to any message or contact {brand} directly:</p>
    <p>
      Phone: <a href={phoneHref}>{phone}</a><br/>
      Email: <a href={`mailto:${email}`}>{email}</a>
    </p>

    <h2>6. Supported Carriers</h2>
    <p>SMS messaging is subject to availability and may not be supported by all mobile carriers or in all geographic areas. {brand} and participating mobile carriers are not responsible for delayed or undelivered messages.</p>

    <h2>7. Privacy and Information Sharing</h2>
    <p>Your personal information, including your mobile phone number and SMS consent information, will be handled in accordance with the {brand} Privacy Policy.</p>
    <p>{brand} does not sell, rent, or share mobile phone numbers, SMS opt-in information, or SMS consent data with third parties or affiliates for their own marketing or promotional purposes.</p>
    <p>Mobile phone numbers and SMS consent information will not be used or shared for third-party or affiliate marketing purposes.</p>
    <p>{brand} may use trusted service providers as necessary to provide website, communication, customer service, or SMS delivery services. Such providers are not authorized to use your mobile information or SMS consent for their own independent marketing purposes.</p>
    <p>For more information, please review our Privacy Policy:</p>
    <p>Privacy Policy: <a href={privacyPath}>Privacy Policy</a></p>

    <h2>8. Changes to SMS Terms</h2>
    <p>{brand} may update these SMS Terms &amp; Conditions from time to time to reflect changes to our messaging practices, services, or applicable requirements.</p>
    <p>Any updates will be posted on this page with a revised effective date.</p>

    <h2>9. Contact Information</h2>
    <p>
      {legalName}<br/>
      {address}<br/>
      Phone: <a href={phoneHref}>{phone}</a><br/>
      Email: <a href={`mailto:${email}`}>{email}</a><br/>
      Website: <a href={website}>{website}</a>
    </p>
    <p>Privacy Policy: <a href={privacyPath}>Privacy Policy</a></p>
    <p>Terms &amp; Conditions: <a href={termsPath}>Terms &amp; Conditions</a></p>
    <p>For SMS support, reply HELP to any {brand} SMS message.</p>
    <p>To stop receiving SMS messages, reply STOP at any time.</p>

    <h2>10. Agreement to These Terms</h2>
    <p>By voluntarily opting in to receive SMS messages from {brand}, you acknowledge that you have read, understood, and agreed to these SMS Terms &amp; Conditions.</p>
    <p>You may withdraw your SMS consent at any time by replying STOP to a {brand} SMS message.</p>
    <p>Message frequency may vary. Message and data rates may apply. Consent to receive SMS messages is not a condition of purchase.</p>
  </>;
}

const docs = {
  privacy: {
    title: "Privacy Policy",
    heading: "Privacy Policy",
    Body: PrivacyBody,
  },
  terms: {
    title: "Terms & Conditions",
    heading: "Terms & Conditions",
    Body: TermsBody,
  },
};

export default function Legal({ doc }) {
  const page = docs[doc];
  useEffect(() => {
    document.title = `${page.title} — ${brand}`;
    window.scrollTo(0, 0);
    return () => { document.title = "Seacliff — Brand and digital product studio"; };
  }, [page.title]);

  return <div className="legal-page">
    <Nav solid/>
    <main>
      <article className="legal-doc section-shell" aria-labelledby="legal-heading">
        <p className="eyebrow"><i/> Policies</p>
        <h1 id="legal-heading" className="display">{page.heading}</h1>
        <p className="legal-date">Effective Date: {effectiveDate}</p>
        <div className="legal-prose"><page.Body/></div>
      </article>
    </main>
    <Footer/>
  </div>;
}
