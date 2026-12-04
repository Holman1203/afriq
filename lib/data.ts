export type Slide = {
  img: string;
  alt: string;
  pos: string;
  tag: string;
  title: [string, string, string];
  text: string;
  cta: { label: string; href: string };
  stat: { big: string; label: string };
};

export const SLIDES: Slide[] = [
  {
    img: "field/team-group.jpg",
    alt: "AHDAI staff and community volunteers standing together after a clean-up exercise",
    pos: "50% 62%",
    tag: "Humanitarian aid & development · Since 2025",
    title: ["Life-saving aid now.", "Resilience", " that lasts."],
    text: "Emergency assistance and long-term development for vulnerable people affected by conflict and natural disasters across Northern Nigeria.",
    cta: { label: "Our programmes", href: "/programmes" },
    stat: { big: "8", label: "States served" },
  },
  {
    img: "field/cleanup-sweeping.jpg",
    alt: "Women in orange vests sweeping waste from open ground",
    pos: "50% 60%",
    tag: "WASH · Environmental health",
    title: ["Clean communities,", "healthier", " lives."],
    text: "Community clean-ups and hygiene activities keep shared spaces safe and reduce environmental health risks.",
    cta: { label: "WASH programme", href: "/programmes/wash" },
    stat: { big: "100%", label: "Woman-led" },
  },
  {
    img: "children/nursery-classroom.jpg",
    alt: "Young pupils in a nursery classroom in Yobe State",
    pos: "50% 45%",
    tag: "Education",
    title: ["Every child deserves", "to learn,", " always."],
    text: "Safe learning spaces, supported educators and school materials that keep children learning through crisis and displacement.",
    cta: { label: "Education programme", href: "/programmes/education" },
    stat: { big: "6", label: "Programme sectors" },
  },
  {
    img: "children/children-playing.jpg",
    alt: "Children playing together under trees in Potiskum, Yobe State",
    pos: "50% 60%",
    tag: "Communities we stand with",
    title: ["Standing with families", "through", " every crisis."],
    text: "Health, nutrition, protection and livelihoods delivered side by side with the communities we serve.",
    cta: { label: "Where we work", href: "/where-we-work" },
    stat: { big: "3", label: "Regions of Nigeria" },
  },
  {
    img: "children/children-yellow.jpg",
    alt: "Children in matching yellow outfits playing outdoors in Yobe State",
    pos: "50% 40%",
    tag: "Child protection",
    title: ["Safe children,", "stronger", " communities."],
    text: "Prevention, case support and community advocacy that protect children from harm and keep families together.",
    cta: { label: "Child protection", href: "/programmes/child-protection" },
    stat: { big: "2025", label: "Founded in Maiduguri" },
  },
];

export const FIELD_PHOTOS = [
  { img: "field/team-group-3.jpg", alt: "AHDAI team and community volunteers lined up for a group photo" },
  { img: "field/cleanup-sweeping.jpg", alt: "Women in orange vests sweeping waste from open ground" },
  { img: "field/volunteer-rake.jpg", alt: "Volunteer in an AHDAI vest raking rubbish from grassland" },
  { img: "field/cleanup-street.jpg", alt: "Women clearing litter along a town street" },
  { img: "field/cleanup-waste.jpg", alt: "Volunteers clearing a pile of plastic waste" },
];

export const FACTS = [
  { big: "2025", label: "Founded in Maiduguri" },
  { big: "6", label: "Programme sectors" },
  { big: "8", label: "States served" },
  { big: "3", label: "Regions of Nigeria" },
  { big: "100%", label: "Woman-led" },
];

export const VALUES = ["Humanity", "Integrity", "Accountability", "Teamwork", "Dedication"];

export type Programme = {
  slug: string;
  name: string;
  lede: string;
  intro: string;
  items: string[];
  activities: { title: string; text: string }[];
  img: string;
  pos: string;
};

export const PROGRAMMES: Programme[] = [
  {
    slug: "health",
    name: "Health",
    lede: "Primary and emergency care that reaches mothers, children and families.",
    intro: "Conflict and displacement cut families off from basic care. Our health programme brings essential services closer to the people who need them, with a focus on mothers, young children and communities facing emergencies.",
    items: ["Primary healthcare", "Maternal & child health", "Emergency medical response", "Disease surveillance"],
    activities: [
      { title: "Primary healthcare", text: "Essential consultations, treatment of common illnesses and referrals for communities with limited access to health facilities." },
      { title: "Maternal & child health", text: "Care before, during and after pregnancy, and support for the health of newborns and young children." },
      { title: "Emergency medical response", text: "Rapid health support for people affected by conflict, displacement, outbreaks and natural disasters." },
      { title: "Disease surveillance", text: "Community-level monitoring and reporting that helps detect and respond to outbreaks early." },
    ],
    img: "women-community.jpg",
    pos: "50% 40%",
  },
  {
    slug: "nutrition",
    name: "Nutrition",
    lede: "Preventing and treating malnutrition through community and facility-based care.",
    intro: "Malnutrition is one of the most serious threats to children in crisis-affected communities. We combine treatment for those already affected with prevention and counselling that protect families over the long term.",
    items: ["CMAM / OTP", "Stabilisation centres", "IYCF counselling", "Micronutrient supplementation", "Community-based Tom Brown approach"],
    activities: [
      { title: "CMAM / OTP", text: "Community-based management of acute malnutrition, including outpatient therapeutic programmes for children who can be treated at home." },
      { title: "Stabilisation centres", text: "Inpatient care for children with severe acute malnutrition and medical complications." },
      { title: "IYCF counselling", text: "Infant and young child feeding guidance for mothers and caregivers, including support for breastfeeding." },
      { title: "Micronutrient supplementation", text: "Provision of essential vitamins and minerals to vulnerable children and women." },
      { title: "Community-based Tom Brown approach", text: "Locally made, nutrient-rich supplementary food prepared with community members to prevent malnutrition." },
    ],
    img: "children/children-playing.jpg",
    pos: "50% 40%",
  },
  {
    slug: "wash",
    name: "WASH",
    lede: "Safe water, sanitation and hygiene to keep communities healthy.",
    intro: "Clean water and safe sanitation are the foundation of good health. Our WASH work reduces disease and restores dignity for households in camps, host communities and hard-to-reach areas.",
    items: ["Safe water", "Sanitation", "Hygiene promotion", "Environmental health"],
    activities: [
      { title: "Safe water", text: "Improving access to safe drinking water for households and communities." },
      { title: "Sanitation", text: "Safe, dignified sanitation facilities that reduce the spread of disease." },
      { title: "Hygiene promotion", text: "Community awareness on handwashing, safe water storage and menstrual hygiene." },
      { title: "Environmental health", text: "Activities that keep shared spaces clean and reduce environmental health risks." },
    ],
    img: "field/cleanup-site.jpg",
    pos: "50% 55%",
  },
  {
    slug: "child-protection",
    name: "Child Protection",
    lede: "Keeping children safe, supported and connected to their families.",
    intro: "Children affected by conflict face separation, violence and distress. We work with families and communities to keep children safe, help them recover and reunite them with the people who care for them.",
    items: ["Psychosocial support", "Child-friendly spaces", "Case management & family reunification", "Community advocacy"],
    activities: [
      { title: "Psychosocial support", text: "Structured activities and care that help children and caregivers cope with distress and trauma." },
      { title: "Child-friendly spaces", text: "Safe places where children can play, learn and receive support." },
      { title: "Case management & family reunification", text: "Individual support for children at risk, including tracing and reunifying separated children with their families." },
      { title: "Community advocacy", text: "Working with community leaders and families to prevent harm and strengthen protection for children." },
    ],
    img: "children/children-yellow.jpg",
    pos: "50% 30%",
  },
  {
    slug: "education",
    name: "Education",
    lede: "Keeping learning going for children affected by crisis.",
    intro: "Crisis should not mean the end of a child's education. We help children keep learning in safe environments and support the teachers who make that possible.",
    items: ["Emergency learning spaces", "Learning materials", "Educator capacity building"],
    activities: [
      { title: "Emergency learning spaces", text: "Safe, temporary learning environments for children whose schooling has been disrupted." },
      { title: "Learning materials", text: "Provision of books, stationery and teaching materials to learners and schools." },
      { title: "Educator capacity building", text: "Training and support for teachers and facilitators working in emergency settings." },
    ],
    img: "children/nursery-classroom.jpg",
    pos: "50% 60%",
  },
  {
    slug: "food-security-livelihoods",
    name: "Food Security & Livelihoods",
    lede: "Meeting immediate needs while rebuilding income and self-reliance.",
    intro: "Families recovering from crisis need food today and a way to provide for themselves tomorrow. We pair immediate assistance with skills and support that rebuild livelihoods.",
    items: ["Cash / food assistance", "Agricultural regeneration", "Vocational skills", "Financial literacy & micro-grants"],
    activities: [
      { title: "Cash / food assistance", text: "Food or cash support that helps vulnerable households meet their immediate needs." },
      { title: "Agricultural regeneration", text: "Support for farmers to restore crops, inputs and productive land." },
      { title: "Vocational skills", text: "Practical skills training that opens up new ways to earn an income." },
      { title: "Financial literacy & micro-grants", text: "Money-management training and small grants that help people start or restart a business." },
    ],
    img: "tree-planting.jpg",
    pos: "50% 50%",
  },
];

export type RegionKey = "NE" | "NW" | "NC";

// States where AHDAI operates (names match the map data in lib/nigeria-map.ts).
export const OPERATING_STATES: { name: string; label: string; region: RegionKey; lon?: number; lat?: number }[] = [
  { name: "Borno", label: "Borno", region: "NE", lon: 13.6, lat: 12.65 },
  { name: "Adamawa", label: "Adamawa", region: "NE" },
  { name: "Yobe", label: "Yobe", region: "NE" },
  { name: "Zamfara", label: "Zamfara", region: "NW" },
  { name: "Katsina", label: "Katsina", region: "NW" },
  { name: "Sokoto", label: "Sokoto", region: "NW" },
  { name: "Benue", label: "Benue", region: "NC" },
  { name: "Plateau", label: "Plateau (Jos)", region: "NC", lon: 8.89, lat: 9.92 },
];

// Head office
export const HQ = { name: "Maiduguri, Borno State", lon: 13.157, lat: 11.846 };

export const REGIONS: { key: RegionKey; name: string; states: string }[] = [
  { key: "NE", name: "North-East", states: "Borno · Adamawa · Yobe" },
  { key: "NW", name: "North-West", states: "Zamfara · Katsina · Sokoto" },
  { key: "NC", name: "North-Central", states: "Benue · Jos" },
];

export type Way = {
  key: string;
  title: string;
  img: string;
  pos: string;
  text: string;
  heading?: string;
  body?: string;
  cta?: string;
  ctaHref?: string;
};

export const WAYS: Way[] = [
  { key: "volunteer", title: "Volunteer", img: "field/volunteer-rake.jpg", pos: "40% 45%", text: "Offer your time and skills in the field or remotely." },
  { key: "partner", title: "Partner", img: "women-community.jpg", pos: "50% 40%", text: "Collaborate on programmes as a government, institutional, NGO or community partner.", heading: "Partner with AHDAI", body: "We work with government agencies, international institutions, NGOs and community-based organisations to deliver integrated humanitarian and development programmes.", cta: "Email our programme team", ctaHref: "mailto:head.program@afriqhdai.org" },
  { key: "sponsor", title: "Sponsor a programme", img: "children/nursery-classroom.jpg", pos: "50% 55%", text: "Fund a specific sector or activity.", heading: "Sponsor a programme", body: "Support a specific sector such as Health, Nutrition, WASH, Child Protection, Education or Food Security & Livelihoods.", cta: "Discuss sponsorship", ctaHref: "mailto:head.program@afriqhdai.org" },
  { key: "inkind", title: "Technical & in-kind", img: "tree-planting.jpg", pos: "50% 45%", text: "Provide expertise, supplies or services.", heading: "Technical & in-kind support", body: "Share expertise, equipment, supplies or services that strengthen our work in the field.", cta: "Offer support", ctaHref: "mailto:afriqhumanitarian@gmail.com" },
  { key: "donate", title: "Donate", img: "clean-water.jpg", pos: "50% 40%", text: "Every contribution helps vulnerable families recover and rebuild.", heading: "Donations", body: "Give by bank transfer to AHDAI's Polaris Bank account. Every contribution supports families recovering from conflict and natural disasters.", cta: "See bank details", ctaHref: "/donate" },
];

export type VField = {
  key: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "chips" | "textarea";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  wide?: boolean;
};

export const VOLUNTEER_STEPS: { title: string; sub: string; fields: VField[] }[] = [
  {
    title: "About you",
    sub: "Tell us who you are so our team can reach you.",
    fields: [
      { key: "name", label: "Full name", type: "text", required: true, placeholder: "e.g. Amina Bello", wide: true },
      { key: "email", label: "Email address", type: "email", required: true, placeholder: "you@example.com" },
      { key: "phone", label: "Phone number", type: "tel", required: true, placeholder: "+234 …" },
      { key: "location", label: "Where are you based?", type: "text", placeholder: "City, State", wide: true },
    ],
  },
  {
    title: "How you can help",
    sub: "Choose the areas where your skills fit best. Pick as many as you like.",
    fields: [
      {
        key: "interests",
        label: "Areas of interest",
        type: "chips",
        wide: true,
        options: ["Health", "Nutrition", "WASH", "Child protection", "Education", "Livelihoods", "Logistics", "Communications", "Administration"],
      },
      { key: "availability", label: "Availability", type: "select", required: true, options: ["Weekdays", "Weekends", "Full-time", "Flexible"] },
      { key: "mode", label: "How would you like to help?", type: "select", required: true, options: ["In the field", "Remotely", "Either"] },
    ],
  },
  {
    title: "Review & submit",
    sub: "Add anything relevant, then check your details before sending.",
    fields: [{ key: "experience", label: "Relevant experience", type: "textarea", placeholder: "Briefly describe any related work, studies or skills (optional)", wide: true }],
  },
];

export const CONTACTS = [
  { key: "phone", label: "Office", value: "+234 (0) 703 830 2393", href: "tel:+2347038302393" },
  { key: "email", label: "General email", value: "afriqhumanitarian@gmail.com", href: "mailto:afriqhumanitarian@gmail.com" },
  { key: "prog", label: "Programmes", value: "head.program@afriqhdai.org", href: "mailto:head.program@afriqhdai.org" },
];

export const TOPICS = ["General", "Partnership", "Sponsorship", "In-kind support", "Media"];

export type NavChild = { label: string; href: string; desc?: string };
export type NavItem = { label: string; href?: string; children?: NavChild[] };

// Main menu, modelled on a humanitarian-NGO structure: every item opens its own page.
export const NAV_MENU: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Who We Are",
    children: [
      { label: "About Us", href: "/about", desc: "Our story, approach and who we serve" },
      { label: "Mission & Vision", href: "/about/mission-vision", desc: "What we stand for and where we are headed" },
      { label: "Our Team", href: "/team", desc: "The people leading AHDAI" },
    ],
  },
  {
    label: "What We Do",
    children: [
      { label: "All Programmes", href: "/programmes", desc: "Six integrated sectors" },
      { label: "Health", href: "/programmes/health" },
      { label: "Nutrition", href: "/programmes/nutrition" },
      { label: "WASH", href: "/programmes/wash" },
      { label: "Protection", href: "/programmes/child-protection" },
      { label: "Food Security & Livelihoods", href: "/programmes/food-security-livelihoods" },
      { label: "Education", href: "/programmes/education" },
    ],
  },
  {
    label: "Our Highlight",
    children: [
      { label: "News & Stories", href: "/news", desc: "Updates from the field" },
      { label: "Gallery", href: "/gallery", desc: "Photos from our work" },
      { label: "Events", href: "/events", desc: "What is coming up" },
      { label: "Publications", href: "/publications", desc: "Reports and policies" },
      { label: "Our Impact", href: "/impact", desc: "Where and how we work" },
    ],
  },
  {
    label: "Reach Us",
    children: [
      { label: "Contact Us", href: "/contact", desc: "Phone, email and the head office" },
      { label: "Where We Work", href: "/where-we-work", desc: "The states we serve" },
      { label: "Our Office Location", href: "/contact#office", desc: "Maiduguri, Borno State" },
    ],
  },
  {
    label: "Join Us",
    children: [
      { label: "Volunteer & Partner", href: "/get-involved", desc: "Give your time or expertise" },
      { label: "Careers", href: "/careers", desc: "Work with AHDAI" },
    ],
  },
];

export const FOOTER_LINKS = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Safeguarding & PSEA", href: "/safeguarding" },
  { label: "Complaints & feedback", href: "/complaints" },
];

export const VALUE_DETAILS = [
  { name: "Humanity", text: "We put the dignity, safety and wellbeing of people affected by crisis at the centre of everything we do." },
  { name: "Integrity", text: "We act honestly and transparently, and we remain neutral and nonpartisan in our work." },
  { name: "Accountability", text: "We answer to the communities we serve, our partners and our donors for how we work and the resources we use." },
  { name: "Teamwork", text: "We work alongside communities, government, NGOs and partners because no one can do this alone." },
  { name: "Dedication", text: "We stay committed to vulnerable communities through emergencies and the long road to recovery." },
];

export const REGION_DETAILS: { key: RegionKey; name: string; states: string[]; img: string; pos: string }[] = [
  { key: "NE", name: "North-East", states: ["Borno", "Adamawa", "Yobe"], img: "field/team-group.jpg", pos: "50% 65%" },
  { key: "NW", name: "North-West", states: ["Zamfara", "Katsina", "Sokoto"], img: "tree-planting.jpg", pos: "50% 45%" },
  { key: "NC", name: "North-Central", states: ["Benue", "Plateau (Jos)"], img: "children/nursery-classroom.jpg", pos: "50% 55%" },
];

export const BANK = {
  bank: "Polaris Bank",
  accountName: "Afriq Humanitarian and Development Aid Initiative",
  accountNumber: "4092373753",
};

export const ORG = {
  name: "AFRIQ Humanitarian and Development Aid Initiative",
  short: "AHDAI",
  reg: "CAC/IT/NO-9080669",
  address: "No. A18 Kashim Shetima Plaza, Bama Road, opposite UNIMAID Gate 2, Maiduguri, Borno State, Nigeria.",
  phone: { label: "+234 (0) 703 830 2393", href: "tel:+2347038302393" },
  email: { label: "afriqhumanitarian@gmail.com", href: "mailto:afriqhumanitarian@gmail.com" },
  programmesEmail: { label: "head.program@afriqhdai.org", href: "mailto:head.program@afriqhdai.org" },
  director: {
    name: "Grace Yakubu",
    phone: { label: "+234 806 774 8790", href: "tel:+2348067748790" },
    email: { label: "executive.director@afriqhdai.org", href: "mailto:executive.director@afriqhdai.org" },
  },
};
