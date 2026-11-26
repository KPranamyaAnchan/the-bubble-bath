// All site content in one place so pages and components stay simple.
// Images under /images/placeholders/ are neutral placeholders — replace them with real photos.

export const site = {
  name: "The Bubble Bath",
  short: "TBB",
  tagline: "Fresh coats, happy tails.",
  phone: "+91 99725 00708",
  phoneHref: "tel:+919972500708",
  whatsapp: "https://wa.me/919972500708",
  instagram: "https://www.instagram.com/thebubblebath22/",
  facebook: "https://www.facebook.com/atthebubblebath",
  address:
    "002, Max Sunflower, Balaji Eternal Bliss Block-A, 1235, Whitefield Main Rd, near Hope Forum Circle, Maithri Layout, Whitefield, Bengaluru",
  hours: ["Tue–Sun: 9 AM – 8:30 PM", "Mon: Closed"],
  bookHref: "/contact",
  logo: "/images/logo.png",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blogs", label: "Blogs" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
];

export type IconName =
  | "bath"
  | "scissors"
  | "paw"
  | "bowl"
  | "brush"
  | "sparkle"
  | "heart"
  | "drop"
  | "bone"
  | "flower";

export type Service = {
  slug: string;
  title: string;
  short: string; // homepage card text
  description: string; // services page text
  icon: IconName;
  homeIcon: IconName;
  image: string;
};

export const services: Service[] = [
  {
    slug: "regular-bath",
    title: "Regular bath",
    short: "Bath, conditioning, blow dry and a full coat brush-out.",
    description:
      "A gentle bath and conditioning with pet-safe products, then a blow dry and a full coat brush-out. Soft, clean and tangle-free.",
    icon: "bath",
    homeIcon: "bath",
    image: "/images/placeholders/service-regular-bath.svg",
  },
  {
    slug: "basic-grooming",
    title: "Basic grooming",
    short: "Bath and blow dry, plus nails, ears, teeth, paws and hygiene trims.",
    description:
      "Everything in a regular bath, plus nail clip and file, ear cleaning, teeth brushing, under-paw cleaning, sanitary and underbelly trim, paw shaping and under-eye trim.",
    icon: "paw",
    homeIcon: "scissors",
    image: "/images/placeholders/service-basic-grooming.svg",
  },
  {
    slug: "shape-out",
    title: "Shape out of the extra hair",
    short: "A tidy trim on chest, skirting, legs, tail and ears. Body coat untouched.",
    description:
      "We shape the chest, skirting, hands, legs, tail, behind the ears and the back. The body coat is left as it is.",
    icon: "scissors",
    homeIcon: "paw",
    image: "/images/placeholders/service-shape-out.svg",
  },
  {
    slug: "medicated-bath",
    title: "Medicated bath",
    short: "A therapeutic bath for sensitive, itchy or irritated skin.",
    description:
      "A therapeutic bath with medicated shampoo for sensitive, itchy or irritated skin.",
    icon: "drop",
    homeIcon: "bowl",
    image: "/images/placeholders/service-medicated-bath.svg",
  },
  {
    slug: "deshedding",
    title: "Deshedding",
    short: "Removes the loose undercoat to cut down shedding at home.",
    description:
      "Targeted removal of the loose, dead undercoat. Less hair around the house and a lighter, healthier coat.",
    icon: "brush",
    homeIcon: "bowl",
    image: "/images/placeholders/service-deshedding.svg",
  },
  {
    slug: "full-grooming",
    title: "Full grooming",
    short: "All of basic grooming, plus a full body and face haircut.",
    description:
      "All the basic grooming services, plus a complete body and face haircut, styled to your dog's breed or your preference.",
    icon: "sparkle",
    homeIcon: "bowl",
    image: "/images/placeholders/service-full-grooming.svg",
  },
  {
    slug: "oil-massage",
    title: "Relaxing oil massage",
    short: "A soothing oil massage that relaxes and nourishes the coat.",
    description:
      "A calming oil massage that eases tired muscles, soothes nervous pups and leaves the coat nourished and shiny.",
    icon: "bowl",
    homeIcon: "bowl",
    image: "/images/placeholders/service-oil-massage.svg",
  },
  {
    slug: "customised",
    title: "Customised services",
    short: "Tell us what your pup needs and we'll build the session around them.",
    description:
      "Not sure what to pick? Tell us about your pup and we'll put together a session that suits their coat, size and temperament.",
    icon: "heart",
    homeIcon: "bowl",
    image: "/images/placeholders/service-customised.svg",
  },
];

export const testimonials = [
  {
    name: "Nandu Narayanan",
    meta: "Parent of Soopi · Google review",
    quote:
      "They did a full groom on my Shih Tzu perfectly. You can feel the touch of an experienced groomer, and the whole team is genuine and professional. Finally found the perfect grooming shop for my pet.",
  },
  {
    name: "Sayooj Panoor",
    meta: "Parent of Coco · Google review",
    quote:
      "We’ve been coming here for two years. One of the best grooming centres in Whitefield, with very experienced staff and top-notch service. Highly recommended for all pet parents.",
  },
  {
    name: "Geetha J",
    meta: "Parent of Broly (Husky) · Google review",
    quote:
      "Broly isn’t a fan of baths, but the team stayed patient through every tantrum and did a wonderful job. Big thank you to Raj, Sanchari and the team. We’ll be back!",
  },
  // Add more real reviews here — a paw button appears for each one.
];

export type GalleryCategory = "Dogs" | "Before/After" | "Salon";

export const galleryItems: {
  title: string;
  category: GalleryCategory;
  image: string;
  width: number;
  height: number;
  alt?: string; // describes the photo; falls back to the title
}[] = [
  { title: "Spaniel ears, styled with care", category: "Before/After", image: "/images/placeholders/gallery-1.svg", width: 800, height: 640 },
  { title: "Clean paws, happy steps", category: "Dogs", image: "/images/placeholders/gallery-4.svg", width: 800, height: 920 },
  {
    title: "Gentle hands at work",
    category: "Salon",
    image: "/images/groomers-at-work.webp",
    width: 1268,
    height: 1240,
    alt: "Two masked groomers at The Bubble Bath trimming a Shih Tzu on a grooming table",
  },
  { title: "Small pup, big makeover", category: "Dogs", image: "/images/placeholders/gallery-10.svg", width: 800, height: 850 },
  { title: "Fresh out of the bubble bath", category: "Dogs", image: "/images/shih-tzu-duck-hat.jpg", width: 1500, height: 2000 },
  { title: "Teddy cut, done right", category: "Before/After", image: "/images/placeholders/gallery-5.svg", width: 800, height: 880 },
  {
    title: "The pack on our salon wall",
    category: "Salon",
    image: "/images/salon-dog-painting.webp",
    width: 1179,
    height: 1334,
    alt: "A large painting of five dogs hanging on a wall inside The Bubble Bath salon",
  },
  { title: "Poodle perfection", category: "Dogs", image: "/images/placeholders/gallery-11.svg", width: 800, height: 880 },
  { title: "Calm hands, calm pup", category: "Before/After", image: "/images/placeholders/gallery-3.svg", width: 800, height: 1020 },
  { title: "Before you ask: yes, that's the same dog", category: "Salon", image: "/images/placeholders/gallery-6.svg", width: 800, height: 580 },
  { title: "Blow-dry day", category: "Dogs", image: "/images/placeholders/gallery-9.svg", width: 800, height: 880 },
  { title: "Leaving softer than they came", category: "Before/After", image: "/images/placeholders/gallery-12.svg", width: 800, height: 930 },
];

// TODO: replace the remaining placeholders and "Dog Name" captions with real pups.
export const hallOfFame = [
  {
    name: "Sara",
    image: "/images/shih-tzu-duck-hat.jpg",
    alt: "Sara the Shih Tzu, freshly groomed, in a yellow duck-print hat on a fluffy white rug",
  },
  { name: "Dog Name", image: "/images/placeholders/hall-of-fame-2.svg" },
  { name: "Dog Name", image: "/images/placeholders/hall-of-fame-3.svg" },
  { name: "Dog Name", image: "/images/placeholders/hall-of-fame-4.svg" },
] as { name: string; image: string; alt?: string }[];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body?: "bath-guide"; // full article content key (see app/blogs/[slug]/page.tsx)
  tags?: string[];
};

export const posts: Post[] = [
  {
    slug: "how-often-should-you-groom-your-dog",
    title: "How Often Should You Groom Your Dog?",
    excerpt:
      "A coat-by-coat guide to grooming frequency, and why monthly maintenance grooming makes such a difference.",
    category: "Grooming Guide",
    date: "Oct 2026",
    readTime: "5 min read",
    image: "/images/placeholders/blog-featured.svg",
  },
  {
    slug: "5-signs-your-dog-needs-a-groom",
    title: "5 Signs Your Dog Needs a Groom",
    excerpt: "Matted fur, long nails and that lingering smell: the signals your pup is ready for a visit.",
    category: "Grooming Tips",
    date: "Oct 2026",
    readTime: "3 min read",
    image: "/images/placeholders/blog-post-1.svg",
  },
  {
    slug: "why-nail-trims-matter",
    title: "Why Nail Trims Matter More Than You Think",
    excerpt: "Long nails change how your dog walks. Here's why regular trims protect their joints.",
    category: "Health",
    date: "Sep 2026",
    readTime: "4 min read",
    image: "/images/placeholders/blog-post-2.svg",
  },
  {
    slug: "monsoon-coat-care-bengaluru",
    title: "Monsoon Coat Care for Bengaluru Dogs",
    excerpt: "Damp fur, muddy paws and skin trouble: how to keep coats healthy through the rains.",
    category: "Seasonal Care",
    date: "Sep 2026",
    readTime: "4 min read",
    image: "/images/placeholders/blog-post-3.svg",
  },
  {
    slug: "flea-and-tick-prevention",
    title: "Flea & Tick Prevention: A Pet Parent's Guide",
    excerpt: "Simple habits that keep fleas and ticks away, and what to do if you spot one.",
    category: "Health",
    date: "Aug 2026",
    readTime: "5 min read",
    image: "/images/placeholders/blog-post-4.svg",
  },
  {
    slug: "your-puppys-first-grooming-visit",
    title: "Your Puppy's First Grooming Visit",
    excerpt: "How to make a puppy's first groom calm, short and positive.",
    category: "Puppy Care",
    date: "Aug 2026",
    readTime: "4 min read",
    image: "/images/placeholders/blog-post-5.svg",
  },
  {
    slug: "poodle-cuts-explained",
    title: "Poodle Cuts Explained",
    excerpt: "Teddy, lamb or sporting clip? A quick guide to popular poodle styles.",
    category: "Breed Guide",
    date: "Jul 2026",
    readTime: "5 min read",
    image: "/images/placeholders/blog-post-6.svg",
  },
  {
    slug: "how-often-should-you-bathe-your-dog-in-bengaluru",
    title: "How Often Should You Really Bathe Your Dog in Bengaluru?",
    excerpt:
      "Humidity, monsoon mud and city dust all change your dog's bath schedule. Here's a simple guide.",
    category: "Coat Care",
    date: "14 Nov 2026",
    readTime: "4 min read",
    image: "/images/placeholders/blog-cover.svg",
    body: "bath-guide",
    tags: ["Dog Bathing", "Monsoon Care"],
  },
];

// Posts shown on the Blogs listing page (featured + grid), in design order.
export const featuredPost = posts[0];
export const listedPosts = posts.slice(1, 7);

export const faqs = [
  {
    q: "Do I need to book an appointment?",
    a: "Yes, we groom one pup at a time, so booking ahead guarantees your slot. Call or WhatsApp us to book.",
  },
  {
    q: "How long does a grooming session take?",
    a: "A regular bath takes about an hour. Full grooming can take two to three hours depending on your dog's size, coat and temperament. We never rush a nervous pup.",
  },
  {
    q: "Which breeds do you groom?",
    a: "All of them. We groom small, large and giant breeds, from Shih Tzus and Poodles to Huskies and Golden Retrievers.",
  },
  {
    q: "What products do you use?",
    a: "Only gentle, pet-safe shampoos and conditioners. For sensitive or itchy skin we offer a medicated bath.",
  },
  {
    q: "How do you keep the salon hygienic?",
    a: "Tools are sterilised after every groom, tables are sanitised between pups, and every dog gets fresh, clean towels.",
  },
  {
    q: "Can I stay with my dog during the groom?",
    a: "Some pups settle better without their parents around, but you're welcome to stay for the first visit so they feel at home.",
  },
  {
    q: "What are your opening hours?",
    a: "We're open Tuesday to Sunday, 9 AM to 8:30 PM. We're closed on Mondays.",
  },
];
