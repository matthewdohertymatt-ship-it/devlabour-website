// All copy and image paths of the site in one place.
// Anything marked TODO is a placeholder to confirm or replace before launch.

const img = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "DevLabour",
  claim: "Reliable labour hire across Sydney and FIFO sites",
  // TODO: real business address, email, phone and ABN
  address: "Sydney, NSW",
  email: "info@devlabour.com.au",
  phone: "0400 000 000",
  abn: "00 000 000 000",
  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "Crews available this week",
  title: "Skilled, site-ready workers when you need them",
  text: "Labour hire for builders, contractors and mine sites. Inducted, ticketed crews across Sydney and on FIFO rosters, often on site within 24 hours.",
  cta: "Request workers",
  ctaSecondary: "Looking for work?",
  image: img("photo-1587582423116-ec07293f0395", 1400),
  imageAlt: "Construction worker in a hard hat on a building frame",
  // TODO: replace with a real client review
  review: "“Called on a Monday, had six labourers on site Tuesday morning. Tickets sorted, PPE on, ready to work.”",
};

// About us photo strip: how fast it slides on its own, in pixels per second.
// 30 is a gentle drift. Try 20 for slower or 60 for faster. Set to 0 to turn auto-scroll off.
export const ABOUT_CAROUSEL_SPEED = 30;

export const about = {
  badge: "About us",
  title: "Labour hire built by people who know the site",
  text: "DevLabour supplies general labourers, skilled tradespeople and plant operators to construction, civil and mining projects. We are based in Sydney and work across metro sites, regional jobs and FIFO rosters. Every worker we send is inducted, carries the right tickets and turns up ready to go, so your project keeps moving and your site stays safe.",
  images: [
    { src: img("photo-1541888946425-d81bb19240f5", 900), alt: "Construction crew standing together on site" },
    { src: img("photo-1504307651254-35680f356dfd", 900), alt: "Two workers on a construction site" },
    { src: img("photo-1593313637552-29c2c0dacd35", 900), alt: "Worker on scaffolding carrying timber" },
    { src: img("photo-1577199001468-44c049e7603f", 900), alt: "Workers in hi-vis vests and hard hats" },
    { src: img("photo-1531834685032-c34bf0d84c77", 900), alt: "Crew working on a building frame" },
  ],
};

// TODO: confirm these numbers with the business
export const stats = [
  { value: 24, suffix: "h", title: "Typical turnaround", text: "Most requests filled with workers on site the next day" },
  { value: 500, suffix: "+", title: "Workers on our books", text: "Labourers, trades and operators ready across Sydney and regional NSW" },
  { value: 100, suffix: "%", title: "Ticketed and inducted", text: "White Card, site inductions and licences checked before every placement" },
  { value: 7, suffix: "", title: "Days a week", text: "Night shifts, weekends and shutdowns covered when you need them" },
];

export const services = {
  badge: "Services",
  title: "Workers for every stage of the job",
  text: "From a single labourer for a day to full crews on FIFO rosters",
  items: [
    {
      icon: "labour",
      title: "General labourers",
      text: "Reliable, fit and experienced labourers for site set-up, material handling, cleaning, concrete pours and everything in between. Available by the day, week or for the length of your project.",
      image: img("photo-1589939705384-5185137a7f0f"),
    },
    {
      icon: "trades",
      title: "Skilled trades",
      text: "Carpenters, formworkers, steel fixers, scaffolders and concreters with the experience to slot straight into your crew and work to your program.",
      image: img("photo-1646324554833-f0b6a479fa5d"),
    },
    {
      icon: "plant",
      title: "Plant operators",
      text: "Licensed operators for excavators, loaders, rollers, telehandlers and forklifts. We match the ticket and the experience to the machine and the site.",
      image: img("photo-1580901369227-308f6f40bdeb"),
    },
    {
      icon: "fifo",
      title: "FIFO and regional crews",
      text: "Mining, resources and regional infrastructure crews on fly-in fly-out rosters. We handle mobilisation, medicals and site-specific inductions so your team arrives ready.",
      image: img("photo-1523848309072-c199db53f137"),
    },
    {
      icon: "demo",
      title: "Demolition and site clean-up",
      text: "Strip-outs, demolition support, waste removal and final cleans. We leave your site tidy, safe and ready for the next trade or handover.",
      image: img("photo-1763478493873-1c9d502ef0e5"),
    },
    {
      icon: "traffic",
      title: "Traffic control",
      text: "Qualified traffic controllers and spotters to keep the public and your crew safe around road works, deliveries and site entries.",
      image: img("photo-1605475723782-a93ee7d7e74d"),
    },
  ],
};

// TODO: swap these for real projects once the business has photos and permission to name clients
export const work = {
  badge: "Projects",
  title: "Where our crews work",
  text: "From high-rise sites in the city to remote mine sites, we supply the people who get the job done.",
  items: [
    {
      title: "Commercial and residential builds",
      text: "Ongoing labour and trade support for builders across Sydney, from early works and formwork through to fit-out and final clean. We scale crews up and down as the program changes.",
      tags: ["Sydney metro", "Ongoing"],
      highlight: "One point of contact, one timesheet, and the same faces on site week after week.",
      crew: "Labourers · Carpenters · Formworkers · Cleaners",
      image: img("photo-1508450859948-4e04fabaa4ea", 2000),
      dark: false,
    },
    {
      title: "FIFO mining and shutdowns",
      text: "Experienced crews flown in for maintenance shutdowns and production support on mine sites. Medicals, inductions and travel are organised before anyone gets on the plane.",
      tags: ["FIFO", "Shutdowns"],
      highlight: "Crews mobilised, inducted and on the roster before day one.",
      crew: "Operators · Riggers · Trade assistants · Labourers",
      image: img("photo-1517089152318-42ec560349c0", 2000),
      dark: true,
    },
    {
      title: "Civil and earthworks",
      text: "Operators, pipe layers and labourers for roads, drainage and bulk earthworks across metro and regional NSW, with traffic control supplied when you need it.",
      tags: ["Civil", "Regional NSW"],
      highlight: "Ticketed operators matched to your machines and your site conditions.",
      crew: "Plant operators · Pipe layers · Traffic controllers",
      image: img("photo-1764422743505-97c9ea0e43f2", 2000),
      dark: false,
    },
  ],
};

// TODO: placeholder reviews. Replace with real client feedback before the site goes live.
export const testimonials = {
  badge: "Testimonials",
  title: "What builders say",
  text: "Feedback from the site managers and contractors we supply.",
  items: [
    { name: "Site Manager", company: "Commercial builder", text: "DevLabour got us out of a tight spot on a pour day. The boys turned up early, ready to work, and stayed until the job was done." },
    { name: "Project Manager", company: "Civil contractor", text: "Good operators, proper tickets, no drama. They understand what a site needs and they answer the phone." },
    { name: "Foreman", company: "Formwork company", text: "We have used them for months now. Same reliable carpenters every week, which makes my job a lot easier." },
    { name: "Shutdown Coordinator", company: "Mining services", text: "Mobilised a full crew for our shutdown with all the medicals and inductions done. Smooth from start to finish." },
    { name: "Director", company: "Residential builder", text: "Straightforward to deal with, fair rates and workers who actually care about the quality of their work." },
    { name: "Site Supervisor", company: "Demolition contractor", text: "Strip-out crew was fast and tidy. Site was left cleaner than we expected. Will be booking them again." },
    { name: "Operations Manager", company: "Infrastructure contractor", text: "When we needed to scale up quickly for a regional job, they found the people and got them there." },
    { name: "Construction Manager", company: "Fit-out company", text: "Reliable labour hire is hard to find in Sydney. DevLabour has been one of the few we keep coming back to." },
  ],
};

export const faq = {
  badge: "FAQ",
  title: "Answers to your questions",
  text: "For builders hiring workers, and for workers looking for the next job.",
  cta: "Get in touch",
  items: [
    {
      q: "How quickly can you get workers to site?",
      a: "For most requests in Sydney we can have workers on site the next day, and sometimes the same day. Larger crews and FIFO mobilisations usually take a few days to organise medicals, inductions and travel.",
    },
    {
      q: "What areas do you cover?",
      a: "We supply workers across the Sydney metro area and regional NSW, and crews on FIFO rosters for mining and resources projects further afield. If you have a job, ask us.",
    },
    {
      q: "Are your workers ticketed and insured?",
      a: "Yes. Every worker holds a current White Card and the licences their role needs, such as high-risk work licences or traffic control tickets. Workers are covered by our workers' compensation and public liability insurance.",
    },
    {
      q: "How are you charged for workers?",
      a: "You pay a single hourly rate per worker that covers wages, super, insurance and our margin. We handle payroll and timesheets so there is no extra paperwork for you.",
    },
    {
      q: "Can I hire for one day or for a whole project?",
      a: "Both. We fill single shifts, short-term cover and long-term placements, and we can scale crews up and down as your program changes.",
    },
    {
      q: "I'm looking for work. How do I join?",
      a: "Send us your details through the contact form and choose \"I'm looking for work\". Tell us your trade, tickets and where you can work, including whether you are open to FIFO. We will be in touch when a job matches.",
    },
    {
      q: "What do I need to start working with DevLabour?",
      a: "At minimum a White Card, your own steel-capped boots and the right to work in Australia. Trade qualifications, licences and FIFO experience open up more roles.",
    },
  ],
};

export const contact = {
  badge: "Contact",
  title: "Need workers? Need work?",
  text: "Tell us what you need and we will get back to you fast. Builders, let us know the roles, dates and site. Workers, tell us your trade and tickets.",
};

export const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
