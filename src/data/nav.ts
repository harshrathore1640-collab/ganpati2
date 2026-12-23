export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const stoneLinks = [
  { label: "Bijoliya Stone (Bhilwara Stone)", href: "/stone-collection/bijoliya-stone" },
  { label: "Granite", href: "/stone-collection/granite" },
  { label: "Rajasthan Black Granite", href: "/stone-collection/rajasthan-black-granite" },
  { label: "P White Granite", href: "/stone-collection/p-white-granite" },
  { label: "Jodhpur Sandstone", href: "/stone-collection/jodhpur-sandstone" },
];

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "Stone Collection", href: "/stone-collection", children: [{ label: "Compare all stones", href: "/stone-collection" }, ...stoneLinks] },
  {
    label: "Craftsmanship",
    href: "/craftsmanship",
    children: [
      { label: "All stonework and designs", href: "/craftsmanship" },
      { label: "Stone Chaukhat", href: "/craftsmanship#stone-chaukhat" },
      { label: "Front Elevations", href: "/craftsmanship#residential-front-elevations" },
      { label: "Entrance Gates", href: "/craftsmanship#stone-entrance-gates" },
      { label: "Mandir Stonework", href: "/craftsmanship#mandir-stonework" },
      { label: "The Art of Shaping Stone", href: "/art-of-shaping-stone" },
    ],
  },
  { label: "Signature Projects", href: "/signature-projects" },
  { label: "Catalog", href: "/#stone-catalog" },
  { label: "Contact", href: "/#visit-us" },
];

export const quoteHref = "/project-enquiries#enquiry-form";
