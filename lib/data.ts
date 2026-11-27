export type Category = "Industrial" | "Residential" | "Commercial";
export type Badge = "Popular" | "Featured" | "New" | "Corner" | "Prime";

/** One block / row of plots from the Refinery Enclave layout plan. */
export interface Property {
  id: string;
  name: string;
  type: string;
  status: Category;
  badge: Badge;
  address: string;
  /** plot numbers as printed on the layout plan */
  plotNos: string;
  /** number of plots in this block */
  plots: number | null;
  /** area of a single plot (or range) in sq. yds. */
  areaLabel: string;
  /** total block area in sq. yds. (approx.) */
  totalArea: number | null;
  /** road width(s) the plots face */
  road: string;
  image: string;
  /** local land graphic used if the photo cannot load */
  fallback: string;
  description: string;
}

/* ══════════════════════════════════════════════════════════════════════════
   IMAGES — sab jagah DIRECT LINK use hua hai.
   Kisi bhi image ko badalna ho to us line ka  "https://..."  link replace kar do.
   PUBLIC FOLDER ki image bhi chalegi — in sab me se kuch bhi likho, sab sahi ho jayega:
        "/land/plot-1.png"   "./land/plot-1.png"   "land/plot-1.png"   "public/land/plot-1.png"
   (file public/land/plot-1.png me honi chahiye)
   Agar koi link load na ho to local land graphic (fallback) dikhega.
   ══════════════════════════════════════════════════════════════════════════ */
const SITE = "Refinery Enclave, Main Road, India";

/**
 * next/image ko local image "/" se shuru honi chahiye ("./land/x.png" dene par error aata hai).
 * Ye helper "./", "public/" ya bina slash wale path ko apne aap "/land/x.png" bana deta hai.
 * https:// links jaise ke waise rehte hain.
 */
const fixSrc = (s: string) =>
  /^(https?:)?\/\//i.test(s) ? s : "/" + s.replace(/^(\.\/|\/)?(public\/)?/, "");
const fixAll = <T extends Record<string, string>>(o: T): T =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fixSrc(v)])) as T;

const rawProperties: Property[] = [
  {
    id: "plots-01-04",
    name: "Main Road Frontage Plots",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "Prime",
    address: `${SITE} · next to Green Belt`,
    plotNos: "01 – 04",
    plots: 4,
    areaLabel: "483.06 / 444.9 sq.yds",
    totalArea: 1894,
    road: "12.0 m",
    image: "./land/roadplot.png",
    fallback: "/land/field-1.svg",
    description:
      "First row of plots right behind the main road and green belt. Three plots of 483.06 sq. yds and one corner plot of 444.9 sq. yds on a 12 m wide road — best visibility in the enclave.",
  },
  {
    id: "plots-05-11",
    name: "Grand Size Plots",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "Featured",
    address: `${SITE} · East side`,
    plotNos: "05 – 11",
    plots: 7,
    areaLabel: "516.9 sq.yds",
    totalArea: 3618,
    road: "12.0 m",
    image: "./land/plot-6.png",
    fallback: "/land/field-2.svg",
    description:
      "Seven equal plots of 516.9 sq. yds each, the largest regular size in the layout. Open frontage on a 12 m road with a 33.5 m depth.",
  },
  {
    id: "plots-12-18",
    name: "Community Side Plots",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "New",
    address: `${SITE} · beside Community Site`,
    plotNos: "12 – 18",
    plots: 7,
    areaLabel: "482.3 – 490.3 sq.yds",
    totalArea: 3384,
    road: "12.0 m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyfTWk549Bbye3Lsloi657POp9g7dVYmrhjaPHMp6a8p2uAfnYIasOT_c&s=10",
    fallback: "/land/field-3.svg",
    description:
      "Seven plots (one of 490.3 sq. yds and six of 482.3 sq. yds) located next to the 2,666.76 sq. yds community site. Quiet row with a wide 12 m road in front.",
  },
  {
    id: "plots-19-58",
    name: "Twin Row Plots (15 m Road)",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "Popular",
    address: `${SITE} · centre-east block`,
    plotNos: "19 – 58",
    plots: 40,
    areaLabel: "373.4 sq.yds",
    totalArea: 14937,
    road: "15.0 m / 12.0 m",
    image: "./land/plot7.png",
    fallback: "/land/field-4.svg",
    description:
      "The biggest block: 40 plots of 373.4 sq. yds in two facing rows along a 15 m wide road, with a 12 m road on the outer side. Ideal for buyers who want several adjoining plots.",
  },
  {
    id: "plots-59-96",
    name: "Wide Road Plots (20.22 m)",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "Featured",
    address: `${SITE} · centre-west block`,
    plotNos: "59 – 96",
    plots: 38,
    areaLabel: "454.4 – 459.1 sq.yds",
    totalArea: 17270,
    road: "20.22 m / 15.0 m",
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1000&q=80",
    fallback: "/land/field-5.svg",
    description:
      "38 plots of about 454 sq. yds facing the widest 20.22 m road in the enclave, with a 15 m road on the other side — easy access for heavy vehicles.",
  },
  {
    id: "plot-97",
    name: "Corner Plot 97",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "Corner",
    address: `${SITE} · south corner`,
    plotNos: "97",
    plots: 1,
    areaLabel: "505.2 sq.yds",
    totalArea: 505,
    road: "12.0 m / 20.22 m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_CPsDQqSU7UEb2LIgfZWgr2SIKXxfuQ7Zp479PLS85qhnN7vzChrrUPU&s=10",
    fallback: "/land/field-6.svg",
    description:
      "A single 505.2 sq. yds corner plot at the south end of the layout, touching two roads — extra frontage and easy turning space.",
  },
  {
    id: "plots-98-115",
    name: "Garden Row Plots",
    type: "Industrial Plot",
    status: "Industrial",
    badge: "Popular",
    address: `${SITE} · west block`,
    plotNos: "98 – 115",
    plots: 18,
    areaLabel: "354.2 – 354.9 sq.yds",
    totalArea: 6376,
    road: "9.0 m / 20.22 m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ99IpKgbiAby61urLEb0tnLqwwWrXZPmj2Fx5ETzLEDxXj1TfVc2VhoeOX&s=10",
    fallback: "/land/field-1.svg",
    description:
      "Compact single-row of 18 plots of 354.2 sq. yds (plot 115 is 354.9) between the 9 m and 20.22 m roads. A budget-friendly choice for smaller units.",
  },
  {
    id: "commercial-block",
    name: "Commercial Block",
    type: "Commercial Land",
    status: "Commercial",
    badge: "Prime",
    address: `${SITE} · main road facing`,
    plotNos: "Commercial",
    plots: 1,
    areaLabel: "5,332.6 sq.yds",
    totalArea: 5333,
    road: "20.22 m / 15.0 m",
    image: "https://housing-images.n7net.in/354cef8f/38e7daeb214b44ecbe82efa13ba20a5b/v0/medium.jpg",
    fallback: "/land/field-3.svg",
    description:
      "One large 5,332.6 sq. yds commercial parcel (5% of the layout) opposite the green belt, between the 20.22 m and 15 m roads. Suitable for market, showroom or service use.",
  },
  {
    id: "residential-a",
    name: "Residential Plots — Row A",
    type: "Residential Plot",
    status: "Residential",
    badge: "New",
    address: `${SITE} · residential zone, 9 m roads`,
    plotNos: "West strip",
    plots: null,
    areaLabel: "150.7 – 154.3 sq.yds",
    totalArea: null,
    road: "9.0 m",
    image: "https://manshagroup.in/wp-content/uploads/2025/10/Buy-Residential-Plots-for-Sale-in-Avadi-Chennai-%E2%80%93-Omshakthy.jpg",
    fallback: "/land/field-2.svg",
    description:
      "Smallest residential plots in the layout, about 150.7 sq. yds each, in a neat strip on a 9 m wide road. Best entry-level option for staff housing.",
  },
  {
    id: "residential-b",
    name: "Residential Plots — Row B",
    type: "Residential Plot",
    status: "Residential",
    badge: "Popular",
    address: `${SITE} · residential zone, 9 m roads`,
    plotNos: "Middle strip",
    plots: null,
    areaLabel: "159.8 – 166.8 sq.yds",
    totalArea: null,
    road: "9.0 m",
    image: "https://www.justlead.in/upload/propertyimages/copyJL_1618291679505873_1626-sq-ft-residential-plot-land-for-sale-hadapsar-in-pune_800.jpeg",
    fallback: "/land/field-4.svg",
    description:
      "Mid-size residential plots of about 159.8 sq. yds in two facing rows, with 9 m roads on both sides and the CETP site at one end.",
  },
  {
    id: "residential-c",
    name: "Residential Plots — Row C",
    type: "Residential Plot",
    status: "Residential",
    badge: "Featured",
    address: `${SITE} · residential zone, 9 m roads`,
    plotNos: "East strip",
    plots: null,
    areaLabel: "169.2 – 182.5 sq.yds",
    totalArea: null,
    road: "9.0 m",
    image: "https://5.imimg.com/data5/EW/JA/RQ/SELLER-40596620/residential-plot-service.jpg",
    fallback: "/land/field-5.svg",
    description:
      "Largest residential plots, mostly 169.2 sq. yds with a few up to 182.5 sq. yds, placed next to the green plots along a 9 m road.",
  },
];

export const properties: Property[] = rawProperties.map((p) => ({
  ...p,
  image: fixSrc(p.image),
  fallback: fixSrc(p.fallback),
}));

export const heroImages = fixAll({
  main: "./land/plot-1.png",
  second: "./land/plot-2.png",
  third: "./land/plot-4.png",
  about1: "./land/plot-4.png",
  about2: "./land/plot-3.png",
  cta: "./land/plot-6.png",
});

export const heroFallbacks = fixAll({
  main: "/land/field-1.svg",
  second: "/land/field-2.svg",
  about1: "/land/field-5.svg",
  about2: "/land/field-4.svg",
  cta: "/land/field-3.svg",
});

/** Numbers taken from the Refinery Enclave plan table. */
export const landSummary = {
  totalSqYds: 106653,
  acres: 22.035,
  rows: [
    { label: "Industrial Plot Area", sqyds: 47993.98, pct: 45, color: "#0B3B73" },
    { label: "Residential Plot Area", sqyds: 15997.99, pct: 15, color: "#F5A623" },
    { label: "Commercial", sqyds: 5332.66, pct: 5, color: "#2E8BFF" },
    { label: "Community", sqyds: 2666.76, pct: 2.5, color: "#7A8599" },
    { label: "Green Area", sqyds: 2741.23, pct: 2.6, color: "#3FA45B" },
  ],
};

export const roads = [
  { w: "20.22 m", t: "Main spine roads" },
  { w: "15.0 m", t: "Inner link roads" },
  { w: "12.0 m", t: "Plot access roads" },
  { w: "9.0 m", t: "Residential roads" },
];

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
  rating: number;
}

/** Testimonial photos: direct link (ya public folder path "/images/people/rajesh.jpg") dono chalenge. */
const rawTestimonials: Testimonial[] = [
  {
    name: "Rajesh Sharma",
    role: "Industrial plot buyer",
    text: "The layout plan was clear, every plot size and road width was marked. We picked our plot in one visit and the paperwork was simple.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYkjIbHuiR_vm0xHhRIzAZgdtMI0K-h8y3xxGZD03hmg&s", // ya public folder: "/images/people/rajesh.jpg"
    rating: 5,
  },
  {
    name: "Amandeep Singh",
    role: "Land investor",
    text: "Honest pricing and clean, well-marked land. Having wide roads and a green belt around the plots made the decision easy.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6bcuOoImMm9hiCdIe8Xi8Bs0n7lYqhRjQspGBRZhx5A&s=10",
    rating: 5,
  },
  {
    name: "Poonam Verma",
    role: "Residential plot owner",
    text: "I could compare plot sizes on my phone and book a site visit between meetings. The team walked me to my plot on the ground.",
    image: "https://media.istockphoto.com/id/1313502972/photo/portrait-of-beautiful-woman-having-fun.jpg?s=612x612&w=0&k=20&c=DHGWp3wIoSlpjK9xFdARpgpyo4t-hIzuqOSx5ZyRsHA=",
    rating: 4.5,
  },
  {
    name: "Karan Malhotra",
    role: "Factory owner",
    text: "We bought three adjoining plots on the 15 m road. Clear boundaries, transparent terms and quick registry support.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvSkI-4hfsmmJnwjrL-FSNbdffMKCPJXmVkQRutlz3CQ&s=10",
    rating: 5,
  },
];

export const testimonials: Testimonial[] = rawTestimonials.map((t) => ({ ...t, image: fixSrc(t.image) }));

export const faqs = [
  {
    q: "How do I book a site visit?",
    a: "Open any plot block, tap “Book a Site Visit” and choose a time. Our team meets you at the enclave and shows you the exact plot on the ground with the layout plan.",
  },
  {
    q: "Are the plot sizes and roads as per the layout plan?",
    a: "Yes. Every size on this website is taken from the approved Refinery Enclave plan. All plot areas are in square yards (gaj; 1 gaj = 9 sq. ft.) and road widths range from 9 m to 20.22 m.",
  },
  {
    q: "Which plot types are available?",
    a: "Industrial plots (45% of land), residential plots (15%) and one large commercial block (5%). Community, green belt and CETP areas are reserved and not for sale.",
  },
  {
    q: "Can I buy more than one plot together?",
    a: "Yes. Most blocks have adjoining plots in the same row, so you can combine two or more plots for a bigger frontage — just tell us the plot numbers.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. Site visits and enquiries are free. Registry, development or any other charges are shared in writing before you sign anything.",
  },
  {
    q: "Do you help with documents and registry?",
    a: "Our team guides you through title checks, agreement and registry, and can connect you with trusted partners for financing.",
  },
];

export const stats = [
  { n: 22, s: " Acres", l: "Planned Land" },
  { n: 115, s: "", l: "Industrial Plots" },
  { n: 20, s: " m", l: "Widest Road (20.22 m)" },
  { n: 45, s: "%", l: "Industrial Area" },
];

export const formatArea = (p: Property) => p.areaLabel;
export const formatTotal = (p: Property) =>
  p.totalArea == null
    ? "Multiple plots"
    : p.plots && p.plots > 1
      ? `${p.plots} plots · ${p.totalArea.toLocaleString("en-IN")} sq.yds`
      : `${p.totalArea.toLocaleString("en-IN")} sq.yds`;