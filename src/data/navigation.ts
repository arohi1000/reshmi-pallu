export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  highlight?: boolean;
  children?: NavCategory[];
}

export interface NavCategory {
  title: string;
  items: { title: string; href: string }[];
}

export const navigationData: NavItem[] = [
  {
    title: "Best Sellers",
    href: "#",
    children: [
      {
        title: "Shop by Category",
        items: [
          { title: "Sarees", href: "#" },
          { title: "Suits", href: "#" },
        ],
      },
    ],
  },
  {
    title: "NEW Arrivals",
    href: "#",
    badge: "NEW",
    children: [
      {
        title: "New Arrivals",
        items: [
          { title: "All New", href: "#" },
          { title: "Sarees", href: "#" },
          { title: "Suits", href: "#" },
        ],
      },
    ],
  },
  {
    title: "Winter Collection",
    href: "#",
    children: [
      {
        title: "Winter Collection",
        items: [{ title: "All Winter Things", href: "#" }],
      },
    ],
  },
  {
    title: "End of Season Sale",
    href: "#",
    highlight: true,
  },
  {
    title: "Sarees",
    href: "#",
    children: [
      {
        title: "All Sarees",
        items: [{ title: "View All Sarees", href: "#" }],
      },
      {
        title: "By Occasion",
        items: [
          { title: "Festive", href: "#" },
          { title: "Valentine", href: "#" },
          { title: "Wedding", href: "#" },
          { title: "Partywear & Cocktails", href: "#" },
          { title: "Pooja", href: "#" },
          { title: "Ready to Wear", href: "#" },
          { title: "Summer", href: "#" },
          { title: "Winter", href: "#" },
        ],
      },
      {
        title: "By Fabric",
        items: [
          { title: "Satin", href: "#" },
          { title: "Chiffon", href: "#" },
          { title: "Organza", href: "#" },
          { title: "Sequin", href: "#" },
          { title: "Cotton", href: "#" },
          { title: "Banarasi", href: "#" },
          { title: "Silk", href: "#" },
          { title: "Net", href: "#" },
          { title: "Embroidered", href: "#" },
          { title: "Viscose Blend", href: "#" },
        ],
      },
      {
        title: "Special Collections",
        items: [
          { title: "Saree with Stitched Blouses", href: "#" },
          { title: "Celebrity Looks", href: "#" },
          { title: "Hidden Gems", href: "#" },
          { title: "Reshmi Pallu Luxury", href: "#" },
        ],
      },
      {
        title: "Blouses",
        items: [
          { title: "Festive", href: "#" },
          { title: "Pooja", href: "#" },
          { title: "Casual & Work", href: "#" },
          { title: "Knit", href: "#" },
        ],
      },
    ],
  },
  {
    title: "Suits",
    href: "#",
    children: [
      {
        title: "Women's",
        items: [
          { title: "All Suits", href: "#" },
          { title: "Festive", href: "#" },
          { title: "Work Wear", href: "#" },
          { title: "Casual Outing", href: "#" },
          { title: "Schiffli", href: "#" },
          { title: "Kurtas Only", href: "#" },
          { title: "Pyjama & Pants", href: "#" },
          { title: "Dupatta", href: "#" },
          { title: "Unstitched", href: "#" },
        ],
      },
      {
        title: "Men's",
        items: [
          { title: "All Men", href: "#" },
          { title: "Kurta", href: "#" },
          { title: "Churidar & Pyjama", href: "#" },
        ],
      },
    ],
  },
  {
    title: "Indo Western",
    href: "#",
    children: [
      {
        title: "Indo Western",
        items: [
          { title: "All Pre-Draped", href: "#" },
          { title: "Lehenga & Sharara", href: "#" },
          { title: "Less Than 1 Minute Saree", href: "#" },
        ],
      },
    ],
  },
  {
    title: "Wedding Glamour",
    href: "#",
    children: [
      {
        title: "Wedding Collection",
        items: [
          { title: "Haldi Glow 💛", href: "#" },
          { title: "Mehndi Magic 💚", href: "#" },
          { title: "Sangeet Spark 💜", href: "#" },
          { title: "Wedding & Reception ❤️", href: "#" },
          { title: "Cocktail & Party 🖤", href: "#" },
          { title: "The Bridesmaid 🌷", href: "#" },
          { title: "Wedding Gifting 🩵", href: "#" },
          { title: "Wedding Accessories ✨", href: "#" },
        ],
      },
    ],
  },
  {
    title: "Accessories",
    href: "#",
    children: [
      {
        title: "Accessories",
        items: [
          { title: "Jewellery", href: "#" },
          { title: "Potli & Bags", href: "#" },
          { title: "Belts", href: "#" },
          { title: "Saree Shapers", href: "#" },
          { title: "Jackets/Capes/Shawls", href: "#" },
        ],
      },
    ],
  },
  {
    title: "One of a Kind",
    href: "#",
  },
];

export const announcementOffers = [
  {
    text: "Get flat Rs. 300 off on a minimum purchase of Rs. 2499 - Use Code",
    code: "LOVE300",
  },
  {
    text: "Use",
    code: "WELCOME5",
    suffix: "for 5% off your first purchase!",
  },
  {
    text: "Use Code",
    code: "B2G5",
    suffix: "- Buy 2 Get 5% off",
  },
  {
    text: "Use Code",
    code: "B3G7",
    suffix: "- Buy 3 Get 7% off",
  },
];
