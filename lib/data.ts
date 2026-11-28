export const SLIDES = [
  { img: "field/team-group.jpg", alt: "AHDAI staff and community volunteers standing together after a clean-up exercise", label: "Our team & volunteers", pos: "50% 62%" },
  { img: "field/cleanup-sweeping.jpg", alt: "Women in orange vests sweeping waste from open ground", label: "Community clean-up", pos: "50% 60%" },
  { img: "children-smiles.jpg", alt: "Smiling children waving", label: "Communities we stand with", pos: "50% 35%" },
  { img: "field/volunteers-team.jpg", alt: "AHDAI volunteers in high-visibility vests clearing a waste site", label: "Environmental health in action", pos: "50% 45%" },
  { img: "clean-water.jpg", alt: "Child drinking from a tap at sunset", label: "WASH — safe water", pos: "50% 40%" },
  { img: "children-hands.jpg", alt: "Children joining hands", label: "Child protection", pos: "50% 30%" },
];

export const FIELD_PHOTOS = [
  { img: "field/team-group-3.jpg", alt: "AHDAI team and community volunteers lined up for a group photo" },
  { img: "field/cleanup-sweeping.jpg", alt: "Women in orange vests sweeping waste from open ground" },
  { img: "field/volunteer-rake.jpg", alt: "Volunteer in an AHDAI vest raking rubbish from grassland" },
  { img: "field/cleanup-street.jpg", alt: "Women clearing litter along a town street" },
  { img: "field/volunteers-vests.jpg", alt: "AHDAI volunteers in vests supervising a clean-up" },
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
    img: "children-smiles.jpg",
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
    img: "children-hands.jpg",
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
    img: "classroom.jpg",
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

// Stylised tile cartogram of Northern Nigeria
export const TILES: { abbr: string; name: string; col: number; row: number; region: RegionKey | null }[] = [
  { abbr: "SO", name: "Sokoto", col: 2, row: 1, region: "NW" },
  { abbr: "KT", name: "Katsina", col: 3, row: 1, region: "NW" },
  { abbr: "KN", name: "Kano", col: 4, row: 1, region: null },
  { abbr: "JI", name: "Jigawa", col: 5, row: 1, region: null },
  { abbr: "YO", name: "Yobe", col: 6, row: 1, region: "NE" },
  { abbr: "BO", name: "Borno", col: 7, row: 1, region: "NE" },
  { abbr: "KE", name: "Kebbi", col: 1, row: 2, region: null },
  { abbr: "ZA", name: "Zamfara", col: 2, row: 2, region: "NW" },
  { abbr: "KD", name: "Kaduna", col: 3, row: 2, region: null },
  { abbr: "BA", name: "Bauchi", col: 5, row: 2, region: null },
  { abbr: "GO", name: "Gombe", col: 6, row: 2, region: null },
  { abbr: "AD", name: "Adamawa", col: 7, row: 2, region: "NE" },
  { abbr: "NI", name: "Niger", col: 2, row: 3, region: null },
  { abbr: "FC", name: "FCT Abuja", col: 3, row: 3, region: null },
  { abbr: "NA", name: "Nasarawa", col: 4, row: 3, region: null },
  { abbr: "PL", name: "Plateau (Jos)", col: 5, row: 3, region: "NC" },
  { abbr: "TA", name: "Taraba", col: 6, row: 3, region: null },
  { abbr: "KW", name: "Kwara", col: 1, row: 4, region: null },
  { abbr: "KO", name: "Kogi", col: 3, row: 4, region: null },
  { abbr: "BE", name: "Benue", col: 4, row: 4, region: "NC" },
];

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
  { key: "volunteer", title: "Volunteer", img: "field/volunteers-vests.jpg", pos: "60% 40%", text: "Offer your time and skills in the field or remotely." },
  { key: "partner", title: "Partner", img: "women-community.jpg", pos: "50% 40%", text: "Collaborate on programmes as a government, institutional, NGO or community partner.", heading: "Partner with AHDAI", body: "We work with government agencies, international institutions, NGOs and community-based organisations to deliver integrated humanitarian and development programmes.", cta: "Email our programme team", ctaHref: "mailto:head.program@afriqhdai.org" },
  { key: "sponsor", title: "Sponsor a programme", img: "classroom.jpg", pos: "50% 55%", text: "Fund a specific sector or activity.", heading: "Sponsor a programme", body: "Support a specific sector such as Health, Nutrition, WASH, Child Protection, Education or Food Security & Livelihoods.", cta: "Discuss sponsorship", ctaHref: "mailto:head.program@afriqhdai.org" },
  { key: "inkind", title: "Technical & in-kind", img: "tree-planting.jpg", pos: "50% 45%", text: "Provide expertise, supplies or services.", heading: "Technical & in-kind support", body: "Share expertise, equipment, supplies or services that strengthen our work in the field.", cta: "Offer support", ctaHref: "mailto:afriqhumanitarian@gmail.com" },
  { key: "donate", title: "Donate", img: "clean-water.jpg", pos: "50% 40%", text: "Every contribution helps vulnerable families recover and rebuild.", heading: "Donations", body: "Verified donation details will be published here once approved by AHDAI. In the meantime, please contact us to discuss how you can give.", cta: "Contact us to give", ctaHref: "/contact" },
];

export type Field = { key: string; label: string; type: string; required: boolean; placeholder: string };

export const VOLUNTEER_STEPS: Field[][] = [
  [
    { key: "name", label: "Full name", type: "text", required: true, placeholder: "" },
    { key: "email", label: "Email", type: "email", required: true, placeholder: "" },
    { key: "phone", label: "Phone number", type: "tel", required: true, placeholder: "+234" },
  ],
  [
    { key: "location", label: "Location", type: "text", required: false, placeholder: "City, State" },
    { key: "skills", label: "Skills / area of interest", type: "text", required: false, placeholder: "e.g. Nutrition, logistics" },
    { key: "availability", label: "Availability", type: "text", required: false, placeholder: "e.g. Weekends" },
  ],
  [{ key: "experience", label: "Relevant experience", type: "text", required: false, placeholder: "Briefly describe any related work" }],
];

export const CONTACTS = [
  { key: "phone", label: "Office", value: "+234 (0) 703 830 2393", href: "tel:+2347038302393" },
  { key: "email", label: "General email", value: "afriqhumanitarian@gmail.com", href: "mailto:afriqhumanitarian@gmail.com" },
  { key: "prog", label: "Programmes", value: "head.program@afriqhdai.org", href: "mailto:head.program@afriqhdai.org" },
];

export const TOPICS = ["General", "Partnership", "Sponsorship", "In-kind support", "Media"];

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Where we work", href: "/where-we-work" },
  { label: "Contact", href: "/contact" },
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
  { key: "NC", name: "North-Central", states: ["Benue", "Plateau (Jos)"], img: "classroom.jpg", pos: "50% 55%" },
];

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
