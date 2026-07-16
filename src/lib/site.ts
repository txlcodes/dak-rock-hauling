export const site = {
  name: "Dak Rock Hauling",
  shortName: "Dak Rock Hauling",
  phone: "(509) 230-4469",
  phoneHref: "tel:+15092304469",
  email: "info@dakrockhauling.com", // placeholder — confirm with client
  address: "Spokane, WA", // mobile hauling business, no storefront
  mapsHref: "https://maps.google.com/?q=Spokane,+WA",
  hours: "Call ahead to confirm today's hours",
  tagline: "Spokane & Cheney's rock, gravel & junk hauling crew — loaded up and gone.",
  serving: "Rock, gravel, dirt & junk hauling for Spokane, Cheney & the surrounding area",
  city: "Spokane",
  region: "Cheney", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #123456" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Rock, Gravel & Junk Hauling",
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Spokane & Cheney's Rock, Gravel & Junk Hauling Crew",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Rock, gravel and dirt hauling plus full-service junk removal and dump runs — Dak Rock Hauling keeps Spokane and Cheney properties clear and job sites moving, one load at a time.",
  footerVisitLine: "Mobile hauling — we come to you",
  footerAreaSuffix: "and surrounding Spokane County, Washington communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got a load that needs to move?",
  ctaHeadingAccent: "We'll haul it.",
  ctaSub:
    "Call or text with what you've got — rock and gravel delivered, or junk and debris gone. We'll give you a straight quote and get it scheduled.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Dak Rock Hauling. What can we help you haul?",
    quick: [
      { key: "quote", label: "💰 Get a quote" },
      { key: "schedule", label: "📅 Schedule a haul" },
      { key: "material", label: "🪨 Rock & gravel delivery" },
      { key: "location", label: "📍 Do you serve my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Get a quote",
      schedule: "Schedule a haul",
      material: "Rock & gravel delivery",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what do you need — rock/gravel delivered, or junk/debris hauled away?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Dak Rock Hauling | Rock, Gravel & Junk Hauling in Spokane & Cheney, WA",
      description:
        "Dak Rock Hauling is Spokane & Cheney, WA's hauling crew: rock, gravel and dirt delivered, plus junk removal and dump runs for homeowners and contractors. Call (509) 230-4469.",
      keywords: [
        "hauling Spokane WA",
        "rock hauling Spokane",
        "gravel delivery Cheney WA",
        "junk removal Spokane",
        "dump runs Spokane County",
        "dirt hauling Spokane",
        "debris removal Cheney WA",
        "material delivery Spokane",
      ],
    },
    services: {
      title: "Services | Dak Rock Hauling — Rock, Gravel & Junk Hauling in Spokane & Cheney, WA",
      description:
        "Rock, gravel and dirt hauling, junk removal, dump runs and debris cleanup — Dak Rock Hauling serving Spokane, Cheney and the surrounding area. Call (509) 230-4469.",
    },
    contact: {
      title: "Contact | Dak Rock Hauling — Spokane & Cheney, WA",
      description:
        "Call or text (509) 230-4469 to schedule rock, gravel or junk hauling anywhere in Spokane, Cheney and the surrounding area.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/100049428353950", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Spokane,+WA", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Rock & Gravel Delivery",
  "Dirt Hauling",
  "Junk Removal",
  "Dump Runs",
  "Debris Removal",
  "Property Cleanout",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Hauling Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Rock & Gravel Hauling", icon: "truck" },
  { label: "Junk Removal", icon: "trash" },
  { label: "Dump Runs", icon: "wrench" },
  { label: "Debris Removal", icon: "gauge" },
];

// "Tired of…" pain points
export const painPoints = [
  "Calling three haulers and hearing nothing back",
  "A quoted price that changes once the truck shows up",
  "Junk sitting in the yard for weeks waiting on a pickup date",
  "No easy way to get rock or gravel delivered without a huge minimum",
  "Renting a trailer just to make one dump run",
  "Crews that leave the site messier than they found it",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Rock, Gravel & Dirt Delivered",
    desc: "Need material dropped at the job site or the driveway? We haul it in and place it where you need it — no huge minimum order.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear quote before we load up. You'll never get a bigger number after the truck's already on site.",
  },
  {
    icon: "boxes",
    title: "Junk & Debris Gone, Fast",
    desc: "Furniture, yard waste, construction debris, cleanouts — we load it, haul it, and dispose of it properly.",
  },
  {
    icon: "warehouse",
    title: "Local & Family-Run",
    desc: "A Spokane/Cheney crew, not a call center — straight answers, fair prices, and a truck that actually shows up.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Rock, gravel and dirt hauling for any job size",
  "Upfront pricing before any work begins",
  "Fast junk removal and dump runs",
  "Residential and commercial work, done right",
  "A clean site when we leave — every time",
];

// Honest trust strip
export const trustBadges = [
  "Licensed & Insured",
  "Upfront Pricing",
  "Same-Week Scheduling",
  "Residential & Commercial",
  "Mobile — We Come to You",
  "Local & Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "Rock & Gravel Hauling",
    desc: "Rock, gravel, sand and fill material hauled and delivered right where your project needs it — driveways, landscaping beds, or a full job site.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Dirt Hauling & Grading Support",
    desc: "Excess dirt hauled off, or clean fill brought in — we help move the ground so your project can move forward.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Junk Removal",
    desc: "Old furniture, appliances, yard waste and general clutter — loaded up and hauled away so you don't have to lift a finger.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Dump Runs",
    desc: "Don't own a trailer or don't want to make the drive? Call it in and we'll make the dump run for you — fast and hassle-free.",
    img: "/images/tools.jpg",
  },
  {
    title: "Construction Debris Removal",
    desc: "Remodel leftovers, demo debris, scrap material — cleared off the job site so your crew can keep working.",
    img: "/images/faucet.jpg",
  },
  {
    title: "Property & Yard Cleanouts",
    desc: "Full property cleanouts for moves, estate cleanups or overgrown yards — one call and it's handled, start to finish.",
    img: "/images/commercial.jpg",
  },
];

export const reasons = [
  {
    title: "Real Hauling, Real Equipment",
    desc: "Rock, gravel, dirt and junk hauled by a crew that shows up with the right truck for the job — not a warm body with a pickup.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we load up. No surprise numbers once the truck's already there.",
  },
  {
    title: "Fast Turnaround",
    desc: "Most jobs scheduled within the week — call in the morning, done before you know it.",
  },
  {
    title: "Hometown, Not a Call Center",
    desc: "A local, family-run crew serving Spokane and Cheney — straight answers and fair prices, every job.",
  },
];

export const steps = [
  {
    title: "Call or Text",
    desc: "Tell us what's going on — rock and gravel delivery, a junk pile, or a full property cleanout. A photo helps.",
  },
  {
    title: "We Quote It Straight",
    desc: "We give you a clear, upfront price based on the load and the job — no guessing games.",
  },
  {
    title: "We Schedule the Haul",
    desc: "Pick a day that works and we'll be there — usually within the week.",
  },
  {
    title: "We Load & Deliver",
    desc: "Material delivered where you need it, or junk and debris loaded up and hauled out — done right.",
  },
  {
    title: "Site Left Clean",
    desc: "We don't leave a mess behind. The job's done when the site looks better than when we got there.",
  },
];

export const testimonials = [
  {
    name: "Mike T. (placeholder)",
    area: "Spokane, WA",
    text: "Had a truckload of gravel delivered for the driveway and Dak Rock had it there the same week, right where I needed it dumped. Easy to deal with, fair price.",
  },
  {
    name: "Sarah K. (placeholder)",
    area: "Cheney, WA",
    text: "Cleared out a garage full of junk in about an hour. Showed up on time, quoted it upfront, and left the place cleaner than when they got there.",
  },
  {
    name: "Dan R. (placeholder)",
    area: "Airway Heights, WA",
    text: "Needed a few loads of fill dirt hauled off a job site fast — these guys made it happen with zero runaround. Will call again for the next project.",
  },
];

export const areas = [
  "Spokane",
  "Cheney",
  "Airway Heights",
  "Medical Lake",
  "Spokane Valley",
  "Four Lakes",
  "Fairfield",
  "Deer Park",
  "Nine Mile Falls",
  "Liberty Lake",
  "Rockford",
  "Mead",
];

export const faqs = [
  {
    q: "What kind of hauling do you do?",
    a: "Rock, gravel, dirt and fill material delivery, plus junk removal, dump runs, construction debris removal and full property cleanouts. If it needs to be moved, call and we'll tell you if we can haul it.",
  },
  {
    q: "How fast can you get a load out to me?",
    a: "Most jobs are scheduled within the week — often faster. Call or text with what you need and we'll give you a real timeline.",
  },
  {
    q: "Do you give a price before starting the job?",
    a: "Always. You'll get a clear, upfront quote before any material is delivered or any load is hauled away — no surprise numbers once the truck shows up.",
  },
  {
    q: "Do you deliver rock and gravel, or just haul junk away?",
    a: "Both. We deliver rock, gravel, dirt and fill material to your job site or driveway, and we haul junk, debris and cleanout loads away. One call covers either direction.",
  },
  {
    q: "Is there a minimum order for rock or gravel delivery?",
    a: "We work with homeowners and contractors alike, so bring us the job — big or small — and we'll quote it fairly. Call and describe what you need.",
  },
  {
    q: "Do you do full property cleanouts?",
    a: "Yes — moves, estate cleanouts, overgrown yards and general clutter. We'll load it, haul it, and leave the property clean.",
  },
  {
    q: "Do you handle residential and commercial jobs?",
    a: "We do. From a homeowner's driveway delivery to a contractor's job-site debris haul, we handle both under one call.",
  },
  {
    q: "Do you have a shop I can visit?",
    a: "We're a mobile hauling crew — no storefront. Call or text and we'll come to you anywhere in Spokane, Cheney and the surrounding area.",
  },
];

export const gallery = [
  { img: "/images/pipes.jpg", title: "Rock & gravel hauling" },
  { img: "/images/fittings.jpg", title: "Dirt hauling & fill" },
  { img: "/images/fixtures.jpg", title: "Junk removal" },
  { img: "/images/tools.jpg", title: "Dump runs" },
  { img: "/images/faucet.jpg", title: "Construction debris removal" },
  { img: "/images/commercial.jpg", title: "Property & yard cleanouts" },
  { img: "/images/repair-plumber.jpg", title: "Loaded up and on the road" },
  { img: "/images/home.jpg", title: "Clean sites, every job" },
];
