export type Demo = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-11-27". The feed is sorted newest first. */
  date: string;
  category: "Web" | "App";
  /** File name in public/demos, e.g. "lomra-storyboard-v1.mp4". */
  video: string;
  /** Optional poster image in public/demos. */
  poster?: string;
  /** Width / height. Defaults to 16 / 9. */
  ratio?: number;
  links?: { label: string; href: string }[];
};

export const mediaUrl = (file: string) => `/demos/${file}`;

// Put the clip and poster in public/demos, then add an entry here.
// Files are cached for a year (next.config.ts), so bump the -vN suffix when replacing one.
const demos: Demo[] = [
  {
    slug: "lomra-storyboard",
    title: "Lomra: from canvas to storyboard",
    description: "Select reference images on the canvas, draft a three-shot storyboard, and edit shot descriptions and durations.",
    date: "2026-12-01",
    category: "App",
    video: "lomra-storyboard-v1.mp4",
    poster: "lomra-storyboard-v1.jpg",
    ratio: 16 / 10,
    links: [{ label: "Lomra", href: "/work/lomra" }],
  },
  {
    slug: "slipio-review",
    title: "Slipio: slips to Google Sheets",
    description: "Upload transfer slips, review the fields OCR pulled out, and save the rows to a Google Sheet.",
    date: "2026-11-29",
    category: "Web",
    video: "slipio-review-v1.mp4",
    poster: "slipio-review-v1.jpg",
    ratio: 16 / 10,
    links: [{ label: "Slipio", href: "/work/slipio" }],
  },
  {
    slug: "amory-storefront",
    title: "Amory storefront: cart and coupons",
    description: "Browse a server's store, add items to the cart, and apply a coupon on top of a running campaign discount.",
    date: "2026-11-28",
    category: "Web",
    video: "amory-store-v1.mp4",
    poster: "amory-store-v1.jpg",
    ratio: 16 / 10,
    links: [{ label: "Amory", href: "/work/amory" }],
  },
  {
    slug: "amory-admin",
    title: "Amory admin: catalog and promotions",
    description: "The staff side: manage products, campaigns, and coupons, then check sales in statistics.",
    date: "2026-11-28",
    category: "Web",
    video: "amory-admin-v1.mp4",
    poster: "amory-admin-v1.jpg",
    ratio: 16 / 10,
    links: [{ label: "Amory", href: "/work/amory" }],
  },
];

export const sortedDemos = [...demos].sort((a, b) => b.date.localeCompare(a.date));
