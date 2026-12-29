/** Central business details and site-wide settings. Change values here, not in templates. */
export const SITE = {
  name: "FunPlay Systems",
  legalName: "Fun Play Systems Private Limited",
  url: "https://funplaysystems.com",
  foundingYear: 2002,
  gtmId: "GTM-NGVPJR8R",
  tagline: "Designer, Manufacturer & Supplier of Outdoor Play Equipment",
  email: { sales: "sales@funplaysystems.com", afterSales: "aftersales@funplaysystems.com", leads: "marketing@funplaysystems.com" },
  phone: {
    sales: { display: "+91 902 830 2266", tel: "+919028302266" },
    afterSales: { display: "+91 738 530 0921", tel: "+917385300921" },
  },
  address: {
    street: "Unit No. 5, S. Nanda Business Park, Survey No. 33/2, Opp. Anupam Stationery, Shiv Shankar Road, Sagpada, Devdhal, Kaman Bhiwandi Road",
    locality: "Vasai East",
    district: "Palghar",
    region: "Maharashtra",
    postalCode: "401208",
    country: "IN",
  },
  geo: { lat: 19.3719319, lng: 72.9066678 },
  hours: { days: "Monday to Saturday", opens: "09:00", closes: "18:30" },
  googleBusinessProfile:
    "https://www.google.com/maps/place/Fun+Play+Systems+Pvt+Ltd/@19.3719369,72.9040929,1084m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3be7a549da045c69:0x4a34161c050b4718!8m2!3d19.3719319!4d72.9066678!16s%2Fg%2F11lfchg1kl",
  social: {
    facebook: "https://www.facebook.com/Fun-Play-Systems-224395631674041/",
    linkedin: "https://www.linkedin.com/company/fun-play-systems-pvt.-ltd-/",
    youtube: "https://www.youtube.com/@funplay_india",
    instagram: "https://www.instagram.com/funplayindia/",
  },
} as const;

export const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli", "Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
];

export const CUSTOMER_TYPES = [
  "Architect", "Builder", "Clubs and Resort", "Corporate", "Dealer", "Government", "Hotels", "Society", "School", "Others",
];

type NavLink = { href: string; label: string; sub?: string };
/** A main menu item. With `groups` it gets a dropdown, one column per group; `all` is the link under the columns. */
export type NavItem = NavLink & { groups?: { title?: string; links: NavLink[] }[]; all?: NavLink };

export const NAV = {
  main: [
    {
      href: "/Products.html",
      label: "Products",
      groups: [
        {
          title: "By range",
          links: [
            { href: "/corecraft.html", label: "CoreCraft", sub: "Strength Redefined" },
            { href: "/funplay-originals.html", label: "Funplay Originals", sub: "Joyful Active Play" },
            { href: "/nexlev-series.html", label: "NexLev Series", sub: "Advanced Play Solutions" },
          ],
        },
        {
          title: "By type",
          links: [
            { href: "/outdoor-play-equipment.html", label: "Outdoor Playground Equipment" },
            { href: "/commercial-playground-equipment.html", label: "Commercial Playground Equipment" },
            { href: "/corecraft/play-lands.html", label: "Multi Play Stations" },
            { href: "/corecraft/individual-equipment/swing.html", label: "Swings" },
            { href: "/playground-slides.html", label: "Slides" },
            { href: "/corecraft/individual-equipment/climber.html", label: "Climbers" },
            { href: "/corecraft/individual-equipment/see-saw.html", label: "See-Saws" },
            { href: "/preschool-playground-equipment.html", label: "Preschool Equipment" },
            { href: "/soft-play-equipment.html", label: "Indoor and Soft Play" },
            { href: "/open-air-gym-equipment-manufacturer-and-supplier-in-india.html", label: "Outdoor Gym" },
            { href: "/corecraft/garden-decor.html", label: "Benches and Gazebos" },
          ],
        },
      ],
      all: { href: "/Products.html", label: "All Products" },
    },
    {
      href: "/industry.html",
      label: "Industries",
      groups: [
        {
          links: [
            { href: "/industry.html", label: "All Industries" },
            { href: "/school.html", label: "Schools" },
            { href: "/builders.html", label: "Builders and Societies" },
            { href: "/playground-equipment-for-resorts.html", label: "Resorts and Hotels" },
            { href: "/playground-equipment-for-parks.html", label: "Parks and Municipal" },
          ],
        },
      ],
    },
    {
      href: "/Projects.html",
      label: "Projects",
      groups: [
        {
          links: [
            { href: "/Projects.html", label: "All Projects" },
            { href: "/clientele.html", label: "Clientele" },
            { href: "/gallery.html", label: "Gallery" },
          ],
        },
      ],
    },
    {
      href: "/about-us.html",
      label: "About",
      groups: [
        {
          links: [
            { href: "/about-us.html", label: "About Us" },
            { href: "/careers.html", label: "Careers" },
            { href: "/faq.html", label: "FAQs" },
            { href: "/contact-us.html", label: "Contact Us" },
          ],
        },
      ],
    },
    { href: "/blog.html", label: "Blog" },
  ] as NavItem[],
  footer: [
    {
      title: "Our Services",
      links: [
        { href: "/outdoor-play-equipment.html", label: "Outdoor Playground Equipment" },
        { href: "/commercial-playground-equipment.html", label: "Commercial Playgrounds" },
        { href: "/open-air-gym-equipment-manufacturer-and-supplier-in-india.html", label: "Outdoor Gym Equipment" },
        { href: "/preschool-playground-equipment.html", label: "Preschool Equipment" },
        { href: "/soft-play-equipment.html", label: "Indoor and Soft Play" },
        { href: "/playground-equipment-for-resorts.html", label: "Resorts and Hotels" },
        { href: "/playground-equipment-for-parks.html", label: "Parks and Municipal" },
      ],
    },
    {
      title: "Our Products",
      links: [
        { href: "/corecraft.html", label: "CoreCraft" },
        { href: "/funplay-originals.html", label: "Funplay Originals" },
        { href: "/nexlev-series.html", label: "NexLev Series" },
        { href: "/corecraft/play-lands.html", label: "Multi Play Stations" },
        { href: "/outdoor-playground-swing-sets-manufacturers-in-india.html", label: "Swing Sets" },
        { href: "/playground-slides.html", label: "Slides" },
        { href: "/Products.html", label: "All Products", strong: true },
      ],
    },
    {
      title: "Quick Links",
      links: [
        { href: "/Projects.html", label: "Projects" },
        { href: "/clientele.html", label: "Clientele" },
        { href: "/industry.html", label: "Industries" },
        { href: "/gallery.html", label: "Gallery" },
        { href: "/blog.html", label: "Blog" },
        { href: "/faq.html", label: "FAQs" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about-us.html", label: "About Us" },
        { href: "/careers.html", label: "Careers" },
        { href: "/contact-us.html", label: "Contact Us" },
      ],
    },
  ] as { title: string; links: { href: string; label: string; strong?: boolean }[] }[],
};
