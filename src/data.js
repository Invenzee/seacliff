export const studio = {
  brand: "Seacliff",
  legalName: "Seacliff Ltd",
  email: "hello@seacliff.ltd",
  phone: "+1 (555) 010-2841",
  phoneHref: "tel:+15550102841",
  address: "120 Cliffside Drive, Suite 4, Newport, CA 92660, USA",
  website: "https://seacliff.ltd",
  privacyPath: "/privacy-policy",
  termsPath: "/terms-conditions",
  effectiveDate: "December 9, 2026",
};

export const cards = [
  {title:"Website Development", body:"Give visitors a clear route from their first click to a booking, purchase or enquiry. We design the pages and build the site behind them.", image:"/images/digital.jpg", tint:"#13bdeb", icon:"screen"},
  {title:"Logo Design", body:"A distinctive mark that holds up on a storefront, a phone screen and everything in between. Get usable files for print and digital.", image:"/images/strategy.jpg", tint:"#fa78c2", icon:"swirl"},
  {title:"Social Media Marketing", body:"Turn your brand voice into a publishing calendar, campaign creative and conversations worth following.", image:"/images/content.jpg", tint:"#79ca55", icon:"megaphone"},
  {title:"App Development", body:"Map the core task, shape the interface and build a web or mobile app around the way people actually use it.", image:"/images/process-3.jpg", tint:"#a65bed", icon:"screen"},
  {title:"SEO Optimization", body:"Help the right people find your pages. We connect search intent with useful content, clear site structure and technical fixes.", image:"/images/performance.jpg", tint:"#fc901a", icon:"chart"},
  {title:"Branding", body:"Put your positioning into words, colour, type and imagery. Give your team a guide they can use on the very next brief.", image:"/images/brand.jpg", tint:"#8756df", icon:"spark"},
];

export function serviceSlug(title) {
  return title.toLowerCase().replaceAll(" ", "-");
}
export function servicePath(title) {
  return "/services/" + serviceSlug(title);
}
export function serviceBySlug(slug) {
  return cards.find(card => serviceSlug(card.title) === slug);
}

export const audiences = [
  {title:"Business Owners",body:"Make it easier for local customers to find you, see what you offer and get in touch.",tint:"#a65bed",icon:"briefcase"},
  {title:"Startup Founders",body:"Take the first version of your product from a sketch to a working experience.",tint:"#15bce6",icon:"flag"},
  {title:"Coaches & Consultants",body:"Explain your expertise clearly and give prospective clients a simple way to book.",tint:"#fa78c2",icon:"users"},
  {title:"Established Teams",body:"Bring an existing identity, website or app up to date without losing what customers recognise.",tint:"#ff8a1d",icon:"building"},
];
export const faces = [1,2,3,4].map(n=>`/images/face-${n}.jpg`);

export const portfolio = [
  {file:"kool",name:"Kool",kind:"Logo design",alt:"White hand-lettered Kool wordmark with an arrow underline on vivid orange.",color:"#fa512b",logo:true},
  {file:"tutor-nest",name:"Tutor Nest",kind:"Learning platform",alt:"Tutor Nest course homepage with a yellow call to action and photography of online learners.",color:"#fff6d5"},
  {file:"cuzins-duzin",name:"Cuzin’s Duzin",kind:"Logo design",alt:"Illustrated pink doughnut and stacked Cuzin’s Duzin lettering on magenta.",color:"#d82580",logo:true},
  {file:"technofy-labs",name:"Technofy Labs",kind:"Agency website",alt:"Technofy Labs website with orange and white typography and overlapping design cards.",color:"#272423"},
  {file:"pickup-pals",name:"The Pickup Pals",kind:"Book website",alt:"Children’s book landing page featuring illustrated classmates and a turquoise book cover.",color:"#e7e7ff"},
  {file:"event-plan",name:"Event Plan",kind:"Event website",alt:"Dark concert website with red stage lights and a ticket booking button.",color:"#240d14"},
  {file:"tutor-nest-detail",name:"Tutor Nest",kind:"Learning features · Detail",alt:"Detail of Tutor Nest’s learning features, student portraits and course-management checklist.",color:"#f9f7eb"},
  {file:"technofy-labs-detail",name:"Technofy Labs",kind:"Studio introduction · Detail",alt:"Detail of the Technofy Labs studio introduction with a team photograph and orange typography.",color:"#f4f1ef"},
];

export const steps = [
  {n:"01",title:"Discover",image:"/images/process-1.jpg"},
  {n:"02",title:"Define the brief",body:"Agree on the audience, the job the product needs to do and the first release worth building.",image:"/images/process-2.jpg"},
  {n:"03",title:"Design & build",image:"/images/process-build.webp"},
  {n:"04",title:"Launch & refine",image:"/images/process-launch.webp"},
];

export const sampleTestimonials = [
  {service:"Website development",quote:"Customers used to call us just to find the booking form. Now it’s the first thing they see on the site.",role:"Business owner"},
  {service:"Branding & logo design",quote:"The identity guide finally gave our team a shared answer to ‘does this look like us?’ We use it every week.",role:"Brand lead"},
  {service:"App development",quote:"Trying the prototype showed us which steps to cut before we built the app. That changed the whole first release.",role:"Startup founder"},
];

export const faqs = [
  {q:"Can we start with just one service?",a:"Yes. You can brief us on a single logo, website, app, search audit or campaign. We’ll agree on the deliverables before work begins."},
  {q:"How do you estimate a website or app project?",a:"We look at the screens, content, integrations and tasks your users need to complete. Those details shape the scope, price and delivery schedule."},
  {q:"Can you work with our existing branding?",a:"Yes. Share your identity guidelines and existing assets. We can apply them to a new product or identify which parts need a refresh."},
  {q:"What happens after launch?",a:"We can plan a handover for your team or scope ongoing improvements, SEO and social campaigns around your next business goal."},
];
