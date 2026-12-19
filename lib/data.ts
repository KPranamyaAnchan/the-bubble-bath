// All site content in one place so pages and components stay simple.
// Images under /images/placeholders/ are neutral placeholders. Gallery and hall-of-fame entries
// that use them are commented out below; uncomment and swap in a real photo to bring one back.

export const site = {
  name: "The Bubble Bath",
  short: "TBB",
  tagline: "Fresh coats, happy tails.",
  phone: "099725 00708",
  phoneHref: "tel:+919972500708",
  whatsapp: "https://wa.me/919972500708",
  instagram: "https://www.instagram.com/thebubblebath22/",
  facebook: "https://www.facebook.com/atthebubblebath",
  address:
    "Max Sunflower, B 004, Ground Floor, 1235 ITPL Road, near Hope Farm Signal, Whitefield, Bangalore, Karnataka 560066",
  // The same address split up for Google's business details (lib/schema.ts).
  // This website address is the correct one; the Google Business Profile still shows an older
  // address (see mapQuery) and should be corrected to match.
  postalAddress: {
    streetAddress: "Max Sunflower, B 004, Ground Floor, 1235 ITPL Road, near Hope Farm Signal, Whitefield",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560066",
    addressCountry: "IN",
  },
  phoneIntl: "+91-9972500708",
  // Where the Google map and "Get directions" point (the salon's Google listing address).
  // The address shown on the site is `address` above.
  mapQuery:
    "The Bubble Bath, 002, Max Sunflower, Balaji Eternal Bliss Block-A, 1235, Whitefield Main Rd, near Hope Forum Circle, Maithri Layout, Whitefield, Bengaluru, Karnataka 560066",
  hours: ["Tue–Sun: 9 AM – 8:30 PM", "Mon: Closed"],
  // The same hours for Google's business details (keep in step with `hours` above).
  openDays: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "09:00",
  closes: "20:30",
  bookHref: "/contact",
  // Analytics (components/Analytics.tsx): Microsoft Clarity project and Google Analytics 4
  // measurement ID ("G-…"; Google Analytics stays off while it is empty).
  clarityId: "zv39xzqdw2",
  ga4Id: "G-4S385F1GRK",
  logo: "/images/logo.png",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  // Blogs are switched off until the posts are finalised. To bring them back, rename
  // app/_blogs to app/blogs and uncomment the next line.
  // { href: "/blogs", label: "Blogs" },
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
  seoTitle: string; // browser tab and Google result title for the service page
  short: string; // homepage card text
  description: string; // services page text
  icon: IconName;
  image: string;
};

export const services: Service[] = [
  {
    slug: "regular-bath",
    title: "Regular bath",
    seoTitle: "Dog Bath in Whitefield, Bengaluru",
    short: "Bath, conditioning, blow dry and a full coat brush-out.",
    description:
      "A gentle bath and conditioning with pet-safe products, then a blow dry and a full coat brush-out. Soft, clean and tangle-free.",
    icon: "bath",
    image: "/images/placeholders/service-regular-bath.svg",
  },
  {
    slug: "medicated-bath",
    title: "Medicated bath",
    seoTitle: "Medicated Bath for Dogs in Whitefield, Bengaluru",
    short: "A therapeutic bath for sensitive, itchy or irritated skin.",
    description:
      "A therapeutic bath with medicated shampoo for sensitive, itchy or irritated skin.",
    icon: "drop",
    image: "/images/placeholders/service-medicated-bath.svg",
  },
  {
    slug: "basic-grooming",
    title: "Basic grooming",
    seoTitle: "Basic Dog Grooming in Whitefield, Bengaluru",
    short: "Bath and blow dry, plus nails, ears, teeth, paws and hygiene trims.",
    description:
      "Everything in a regular bath, plus nail clip and file, ear cleaning, teeth brushing, under-paw cleaning, sanitary and underbelly trim, paw shaping and under-eye trim.",
    icon: "paw",
    image: "/images/placeholders/service-basic-grooming.svg",
  },
  {
    slug: "shape-out",
    title: "Shaping of extra hair",
    seoTitle: "Dog Hair Trim and Shaping in Whitefield, Bengaluru",
    short: "A tidy trim on chest, skirting, legs, tail and ears. Body coat untouched.",
    description:
      "We shape the chest, skirting, hands, legs, tail, behind the ears and the back. The body coat is left as it is.",
    icon: "scissors",
    image: "/images/placeholders/service-shape-out.svg",
  },
  {
    slug: "full-grooming",
    title: "Full grooming",
    seoTitle: "Full Dog Grooming and Haircut in Whitefield, Bengaluru",
    short: "All of basic grooming, plus a full body and face haircut.",
    description:
      "All the basic grooming services, plus a complete body and face haircut, styled to your dog's breed or your preference.",
    icon: "sparkle",
    image: "/images/placeholders/service-full-grooming.svg",
  },
  {
    slug: "deshedding",
    title: "Deshedding",
    seoTitle: "Dog Deshedding in Whitefield, Bengaluru",
    short: "Removes the loose undercoat to cut down shedding at home.",
    description:
      "Targeted removal of the loose, dead undercoat. Less hair around the house and a lighter, healthier coat.",
    icon: "brush",
    image: "/images/placeholders/service-deshedding.svg",
  },
  {
    slug: "customised",
    title: "Customised services",
    seoTitle: "Customised Dog Grooming in Whitefield, Bengaluru",
    short: "Tell us what your pup needs and we'll build the session around them.",
    description:
      "Not sure what to pick? Tell us about your pup and we'll put together a session that suits their coat, size and temperament.",
    icon: "heart",
    image: "/images/placeholders/service-customised.svg",
  },
  {
    slug: "oil-massage",
    title: "Relaxing oil massage",
    seoTitle: "Oil Massage for Dogs in Whitefield, Bengaluru",
    short: "A soothing oil massage that relaxes and nourishes the coat.",
    description:
      "A calming oil massage that eases tired muscles, soothes nervous pups and leaves the coat nourished and shiny.",
    icon: "bowl",
    image: "/images/placeholders/service-oil-massage.svg",
  },
];

// Detail page content for each service (/services/[slug]).
// Written from the service descriptions; the salon should check the timings and details.
export type ServiceDetail = {
  steps: { title: string; text: string }[];
  bestFor: string[];
  prep: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "regular-bath": {
    steps: [
      { title: "Deep-cleansing bath", text: "A warm wash with pet-safe shampoo to lift dirt, dust and odour." },
      { title: "Conditioning", text: "A gentle conditioner to soften the coat and protect the skin." },
      { title: "Full blow dry", text: "Dried right down to the skin so no damp patches are left behind." },
      { title: "Brush-out", text: "A full coat brush-out to leave it soft, fluffy and tangle-free." },
    ],
    bestFor: ["Pups due a refresh between grooms", "Short and medium coats", "Dogs back from muddy monsoon walks"],
    prep: ["Take your pup for a short walk before the visit", "Tell us about any skin allergies", "Bring their favourite treat"],
  },
  "basic-grooming": {
    steps: [
      { title: "Bath & blow dry", text: "Everything in a regular bath, from wash to brush-out." },
      { title: "Nails, ears & teeth", text: "Nail clip and file, ear cleaning and teeth brushing." },
      { title: "Paw care", text: "Under-paw cleaning and neat paw shaping." },
      { title: "Hygiene trims", text: "Sanitary, underbelly and under-eye trims for comfort." },
    ],
    bestFor: ["Monthly maintenance for every breed", "Puppies getting used to grooming", "Dogs who don't need a full haircut"],
    prep: ["Let us know if your pup is sensitive about paws or ears", "Mention any recent ear or skin infections", "Plan for around 1.5 to 2 hours"],
  },
  "shape-out": {
    steps: [
      { title: "Coat check", text: "We look at the coat and agree the shape you'd like." },
      { title: "Chest & skirting", text: "Tidy trims on the chest and skirting." },
      { title: "Legs, tail & ears", text: "Hands, legs, tail and behind the ears shaped neatly." },
      { title: "Final tidy", text: "The back is tidied while the body coat is left as it is." },
    ],
    bestFor: ["Long and fluffy coats", "Owners who want to keep the coat length", "A neat look between full grooms"],
    prep: ["Show us a photo of the look you like", "Brush out big tangles at home if you can", "Tell us how short is too short"],
  },
  "medicated-bath": {
    steps: [
      { title: "Skin check", text: "We look for redness, flaking or hot spots before we start." },
      { title: "Medicated wash", text: "A therapeutic medicated shampoo for sensitive or itchy skin." },
      { title: "Contact time", text: "The shampoo is left on long enough to work, then rinsed well." },
      { title: "Gentle dry", text: "A low-heat dry that's kind to irritated skin." },
    ],
    bestFor: ["Itchy, flaky or irritated skin", "Dogs prone to allergies", "Recovery after ticks or fleas"],
    prep: ["Bring any shampoo your vet has prescribed", "Share your vet's advice or diagnosis", "Avoid applying oils or creams on the day"],
  },
  deshedding: {
    steps: [
      { title: "Deshedding bath", text: "A bath that loosens the dead undercoat." },
      { title: "Undercoat removal", text: "Targeted brushing and tools to lift out loose undercoat." },
      { title: "Blow-out", text: "A strong blow dry to push out the remaining loose hair." },
      { title: "Finishing brush", text: "A final brush for a lighter, healthier coat." },
    ],
    bestFor: ["Double coats like Huskies and Golden Retrievers", "Labradors and other heavy shedders", "Seasonal coat changes"],
    prep: ["Expect a bigger session during shedding season", "Tell us if your dog is anxious around dryers", "Keep up regular brushing at home afterwards"],
  },
  "full-grooming": {
    steps: [
      { title: "Basic grooming", text: "Bath, blow dry, nails, ears, teeth, paws and hygiene trims." },
      { title: "Body haircut", text: "A complete body haircut, by breed style or your preference." },
      { title: "Face trim", text: "A careful face and head trim to finish the look." },
      { title: "Final fluff", text: "One last brush and fluff before pick-up." },
    ],
    bestFor: ["Shih Tzus, Poodles and Lhasa Apsos", "Breed-specific styles", "Long coats due a fresh cut"],
    prep: ["Bring a photo of the style you'd like", "Plan for around 2 to 3 hours", "Let us know if this is your pup's first full groom"],
  },
  "oil-massage": {
    steps: [
      { title: "Warm-up", text: "Your pup settles in while we check the coat and skin." },
      { title: "Oil massage", text: "A calming oil massage that eases tired muscles." },
      { title: "Coat nourishment", text: "The oil is worked through to nourish the coat." },
      { title: "Rest & finish", text: "A quiet rest so your pup goes home relaxed and shiny." },
    ],
    bestFor: ["Nervous or anxious pups", "Senior dogs with stiff muscles", "Dry, dull coats"],
    prep: ["Tell us about any joint or muscle problems", "Add a bath if you'd like the oil washed off", "Mention any oil or fragrance sensitivities"],
  },
  customised: {
    steps: [
      { title: "Tell us about your pup", text: "Share their coat, size, temperament and what they need." },
      { title: "We suggest a plan", text: "We put together the services that suit them best." },
      { title: "Groom at their pace", text: "One groomer, one dog, with breaks whenever needed." },
      { title: "Notes for home", text: "We share how it went and tips to keep them fresh." },
    ],
    bestFor: ["Pups with special needs", "Senior dogs or first-timers", "Anyone unsure what to book"],
    prep: ["Write down anything we should know", "Share any vet advice", "Call us if you'd like to talk it through first"],
  },
};

export const testimonials = [
  {
    name: "Nandu Narayanan",
    meta: "Parent of Soopi",
    rating: 5,
    quote:
      "They did a full groom on my Shih Tzu perfectly. You can feel the touch of an experienced groomer, and the whole team is genuine and professional. Finally found the perfect grooming shop for my pet.",
  },
  {
    name: "Sayooj Panoor",
    meta: "Parent of Coco",
    rating: 5,
    quote:
      "We’ve been coming here for two years. One of the best grooming centres in Whitefield, with very experienced staff and top-notch service. Highly recommended for all pet parents.",
  },
  {
    name: "Geetha J",
    meta: "Parent of Broly (Husky)",
    rating: 5,
    quote:
      "Broly isn’t a fan of baths, but the team stayed patient through every tantrum and did a wonderful job. Big thank you to Raj, Sanchari and the team. We’ll be back!",
  },
  {
    name: "Lochan Kumar",
    meta: "Yorkie parent",
    rating: 5,
    quote:
      "Took my Yorkie here for the first time. The staff was very polite and friendly to both my pet and us. The hairstyle I asked for was done up to my expectations. Overall, I’m satisfied with their service.",
  },
  {
    name: "Preksha Eliyab",
    meta: "Parent of Prince (Husky)",
    rating: 5,
    quote:
      "I took my husky Prince to The Bubble Bath and couldn’t be happier. Sanchari was so friendly, the place is spotless, and the groomers went above and beyond to keep Prince relaxed. His coat came out looking like true royalty. Highly recommend for a top-notch pampering session!",
  },
  {
    name: "Aruna Devi",
    meta: "Parent of a senior Shih Tzu",
    rating: 5,
    quote:
      "We just adopted a senior Shih Tzu who was severely matted. The team treated him with such kindness and took their time to make sure he was comfortable. He looks like a brand-new dog! They even gave me great tips on brushes to keep his coat healthy at home. Thank you, Bubble Bath team!",
  },
  {
    name: "Babi Kumar",
    meta: "Golden Retriever parent",
    rating: 5,
    quote:
      "I took my Golden Retriever for grooming and spa and they did an absolutely amazing job. They were gentle and professional, and my dog came back looking and smelling amazing. Highly recommend The Bubble Bath to all pet parents. Thank you, guys!",
  },
  {
    name: "Priyu Pri",
    meta: "Parent of Ginger",
    rating: 5,
    quote:
      "My pet’s name is Ginger and this was our first time using their service. It was really good, and they did a neat and clean job. We’ll be visiting again. Thanks for your service!",
  },
  {
    name: "Hiren Sharma",
    meta: "Golden Retriever parent",
    rating: 5,
    quote:
      "An excellent place to get your fur baby groomed! The staff are exceptionally well trained, not only in handling pets gently but also in spotting any skin or ear issues. My golden retriever always comes out gleaming, smelling amazing, with the softest, silkiest coat.",
  },
  {
    name: "Maitreyi Das",
    meta: "Parent of Hugo & Lola (Huskies)",
    rating: 5,
    quote:
      "Been coming here for two years and the service gets better each time. Absolute professionals! Each time Hugo and Lola walk out with their ribbons, bows and bandanas, my heart skips a little. My stinky boy Hugo comes back soft, cuddly and smelling of clean, crisp air.",
  },
  {
    name: "Priya Joseph",
    meta: "Parent of Coco (Cocker Spaniel)",
    rating: 5,
    quote:
      "The best grooming session my cocker spaniel has ever had. The staff were incredibly kind, even with a last-minute booking. Coco looked absolutely stunning, and the spa treatment left his coat shiny and irresistibly soft for days.",
  },
  {
    name: "Candice Sausman",
    meta: "Parent of Muffin",
    rating: 5,
    quote:
      "Very satisfied with the grooming session. The groomers are well qualified and polite, and Raj handled Muffin with real care. They understood exactly what we needed and dressed him up in a cute, colourful scarf afterwards. We’ll definitely be back.",
  },
  {
    name: "Jaya Ojha",
    meta: "Parent of Simba",
    rating: 5,
    quote:
      "Took Simba for the first time. He had several knots because he hates combing, and I was worried how he’d look. The end result was good, and most importantly, they treated him well. He was very happy when I picked him up, not scared at all.",
  },
  {
    name: "Biswa Prakash",
    meta: "Parent of Milo",
    rating: 5,
    quote:
      "The staff were professional and friendly, and they took great care of Milo. He came back looking and smelling fantastic. You really made him feel comfortable, and I could tell he was in good hands. I’ll definitely be returning!",
  },
  {
    name: "Harish Nathan",
    meta: "Parent of Maya (Husky)",
    rating: 5,
    quote:
      "The most amazing pet grooming place I’ve seen in Whitefield. Hassle-free appointments, customisable grooming and patient, skilled staff. Maya looks like a million dollars! A big shout-out to the team.",
  },
  {
    name: "Rajanee Shetty",
    meta: "Shih Tzu parent",
    rating: 5,
    quote:
      "I booked a grooming session for my Shih Tzu and I’m extremely happy with the experience. The owner and staff were incredibly professional, patient and gentle with my baby throughout. Will definitely be booking again!",
  },
  {
    name: "Suman Raw",
    meta: "Husky parent",
    rating: 5,
    quote:
      "Amazing grooming service! My husky was so well taken care of, and he still looked fresh and clean a week later. That usually doesn’t happen when we get him groomed. Thank you for an excellent service.",
  },
  {
    name: "Arun Venkatesh",
    meta: "Poodle parent",
    rating: 5,
    quote:
      "One of the best grooming services in Whitefield. I took my poodle for grooming and they did a fantastic job. They’re very patient and considerate with pets. Fully satisfied with their service.",
  },
  {
    name: "Keziya Kuvvarapu",
    meta: "Pet parent",
    rating: 5,
    quote:
      "The staff were not only professional but genuinely caring towards my baby. The grooming was done with great attention to detail, and the place is clean and hygienic. I highly recommend them for their excellent service and friendly atmosphere.",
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
  // Before/after cards: `image` is the AFTER photo; add the BEFORE photo here.
  before?: { image: string; alt: string };
}[] = [
  {
    title: "From scruffy to fluffy",
    category: "Before/After",
    before: {
      image: "/images/scruffy-to-fluffy-before.webp",
      alt: "Shih Tzu before grooming, with a shaggy, unkempt coat, sitting on a grooming table",
    },
    image: "/images/scruffy-to-fluffy-after.jpg",
    width: 722,
    height: 1599,
    alt: "The same Shih Tzu after grooming, with a neat, fluffy trim and a purple flower collar",
  },
  //   { title: "Spaniel ears, styled with care", category: "Before/After", image: "/images/placeholders/gallery-1.svg", width: 800, height: 640 },
  //   { title: "Clean paws, happy steps", category: "Dogs", image: "/images/placeholders/gallery-4.svg", width: 800, height: 920 },
  {
    title: "Gentle hands at work",
    category: "Salon",
    image: "/images/groomers-at-work.webp",
    width: 1268,
    height: 1240,
    alt: "Two masked groomers at The Bubble Bath trimming a Shih Tzu on a grooming table",
  },
  //   { title: "Small pup, big makeover", category: "Dogs", image: "/images/placeholders/gallery-10.svg", width: 800, height: 850 },
  { title: "Fresh out of the bubble bath", category: "Dogs", image: "/images/shih-tzu-duck-hat.jpg", width: 1500, height: 2000 },
  //   { title: "Teddy cut, done right", category: "Before/After", image: "/images/placeholders/gallery-5.svg", width: 800, height: 880 },
  // Removed from the gallery for now (the photo is still used on the About page):
  // {
  //   title: "The pack on our salon wall",
  //   category: "Salon",
  //   image: "/images/salon-dog-painting.webp",
  //   width: 1179,
  //   height: 1334,
  //   alt: "A large painting of five dogs hanging on a wall inside The Bubble Bath salon",
  // },
  {
    title: "Olive, bandana-ready",
    category: "Dogs",
    image: "/images/olive-bandana.webp",
    width: 1239,
    height: 1269,
    alt: "Olive the Golden Retriever, freshly groomed, wearing a colourful bandana",
  },
  {
    title: "Zane, dapper in a bow tie",
    category: "Dogs",
    image: "/images/zane-bow-tie.webp",
    width: 1241,
    height: 1268,
    alt: "Zane the Golden Retriever, freshly groomed, wearing a red tartan bow tie",
  },
  {
    title: "Neo and the pom-pom collar",
    category: "Dogs",
    image: "/images/neo-pompom-collar.jpg",
    width: 1206,
    height: 1185,
    alt: "Neo the Beagle, freshly groomed, wearing a pom-pom collar",
  },
  {
    title: "Nyx and the galaxy bow",
    category: "Dogs",
    image: "/images/nyx-galaxy-bow.webp",
    width: 1138,
    height: 1382,
    alt: "Nyx, a black and white dog, smiling after grooming and wearing a galaxy-print bow tie",
  },
  {
    title: "Hugo in full bloom",
    category: "Dogs",
    image: "/images/hugo-flower-bandana.webp",
    width: 1152,
    height: 1365,
    alt: "Hugo the red Labrador, freshly groomed, wearing a navy flower-print bandana",
  },
  {
    title: "Theo, soft as a cloud",
    category: "Dogs",
    image: "/images/theo-swirl-bandana.webp",
    width: 1168,
    height: 1347,
    alt: "Theo the Golden Retriever, freshly groomed, wearing a teal swirl-print bandana",
  },
  {
    title: "Pachi and the mint pom-poms",
    category: "Dogs",
    image: "/images/pachi-pom-pom-necklace.webp",
    width: 1217,
    height: 1293,
    alt: "Pachi, a small black dog, freshly groomed, wearing a green and white pom-pom necklace",
  },
  {
    title: "Bailey, pretty in pink",
    category: "Dogs",
    image: "/images/bailey-pink-pom-poms.webp",
    width: 1078,
    height: 1460,
    alt: "Bailey the Shih Tzu lying on a fluffy rug, wearing a pink pom-pom necklace",
  },
  {
    title: "Lola, all smiles in plaid",
    category: "Dogs",
    image: "/images/lola-plaid-bow.webp",
    width: 1086,
    height: 1448,
    alt: "Lola the Siberian Husky smiling, wearing a colourful plaid bow tie",
  },
  {
    title: "Luke, checked and charming",
    category: "Dogs",
    image: "/images/luke-gingham-bow.webp",
    width: 1086,
    height: 1448,
    alt: "Luke the red Labrador, freshly groomed, wearing a black and white gingham bow tie",
  },
  {
    title: "Simba's flower-power top knot",
    category: "Dogs",
    image: "/images/simba-flower-topknot.webp",
    width: 1102,
    height: 1428,
    alt: "Simba the Shih Tzu with a top knot and flower clip, wearing a flower necklace",
  },
  {
    title: "Long locks to puppy cut",
    category: "Before/After",
    before: {
      image: "/images/long-locks-before.webp",
      alt: "Shih Tzu before grooming, with a long, flowing brown and white coat",
    },
    image: "/images/long-locks-after.webp",
    width: 1167,
    height: 1347,
    alt: "The same Shih Tzu after grooming, with a short, rounded puppy cut and a pink ribbon",
  },
  {
    title: "Ron, relaxed and spotless",
    category: "Dogs",
    image: "/images/ron-spaniel.webp",
    width: 1209,
    height: 1300,
    alt: "Ron, a black and white spaniel, lying calmly on a fluffy rug after grooming",
  },
  {
    title: "Kobe, fringe on point",
    category: "Dogs",
    image: "/images/kobe-flower-collar.webp",
    width: 1177,
    height: 1337,
    alt: "Kobe the Lhasa Apso with a neat fringe, wearing a red and yellow flower collar",
  },
  {
    title: "Yorkie, tied with a bow",
    category: "Dogs",
    image: "/images/yorkie-green-ribbon.webp",
    width: 443,
    height: 438,
    alt: "A Yorkshire Terrier with a fresh trim, wearing a lime-green ribbon",
  },
  {
    title: "Smoke, rainbow-ready",
    category: "Dogs",
    image: "/images/smoke-rainbow-bandana.webp",
    width: 1073,
    height: 1465,
    alt: "Smoke the German Shepherd on a grooming table, wearing a rainbow-print bandana",
  },
  {
    title: "Nilou and the swirl bow",
    category: "Dogs",
    image: "/images/nilou-swirl-bow.webp",
    width: 1102,
    height: 1428,
    alt: "Nilou, a large fawn dog, sitting on a grooming table in a bright swirl-print bow tie",
  },
  {
    title: "The Three Musketeers: Oscar, Ollie and Andy",
    category: "Dogs",
    image: "/images/three-musketeers.webp",
    width: 575,
    height: 430,
    alt: "Oscar, Ollie and Andy, a yellow Labrador, a chocolate Labrador and a Rottweiler, sitting together in red, blue and yellow ribbons",
  },
  {
    title: "Lucky, bow on top",
    category: "Dogs",
    image: "/images/lucky-pink-bow.webp",
    width: 576,
    height: 561,
    alt: "Lucky, a black and white Shih Tzu with a long, silky coat and a pink hair bow",
  },
  {
    title: "Mini, ready for the runway",
    category: "Dogs",
    image: "/images/mini-pinscher.webp",
    width: 490,
    height: 576,
    alt: "Mini the Miniature Pinscher standing on a blue towel",
  },
  {
    title: "Solution, posing at the salon",
    category: "Dogs",
    image: "/images/solution-pug.webp",
    width: 503,
    height: 564,
    alt: "Solution the Pug sitting in front of The Bubble Bath's yellow logo wall",
  },
  {
    title: "Coco and Momo, double the fluff",
    category: "Dogs",
    image: "/images/coco-and-momo.webp",
    width: 502,
    height: 584,
    alt: "Coco and Momo, two long-coated small dogs, sitting side by side in front of The Bubble Bath's logo wall",
  },
  {
    title: "Leo, fluffy to dapper",
    category: "Before/After",
    before: {
      image: "/images/leo-before.webp",
      alt: "Leo the Shih Tzu before grooming, with a fluffy, untrimmed coat and a long beard",
    },
    image: "/images/leo-after.webp",
    width: 900,
    height: 1419,
    alt: "Leo after grooming, with a short, neat trim, a rounded face and a floral bow tie",
  },
  //   { title: "Poodle perfection", category: "Dogs", image: "/images/placeholders/gallery-11.svg", width: 800, height: 880 },
  //   { title: "Calm hands, calm pup", category: "Before/After", image: "/images/placeholders/gallery-3.svg", width: 800, height: 1020 },
  //   { title: "Before you ask: yes, that's the same dog", category: "Salon", image: "/images/placeholders/gallery-6.svg", width: 800, height: 580 },
  //   { title: "Blow-dry day", category: "Dogs", image: "/images/placeholders/gallery-9.svg", width: 800, height: 880 },
  //   { title: "Leaving softer than they came", category: "Before/After", image: "/images/placeholders/gallery-12.svg", width: 800, height: 930 },
];

export const hallOfFame = [
  {
    name: "Sara",
    image: "/images/shih-tzu-duck-hat.jpg",
    alt: "Sara the Shih Tzu, freshly groomed, in a yellow duck-print hat on a fluffy white rug",
  },
  {
    name: "Olive",
    image: "/images/olive-bandana.webp",
    alt: "Olive the Golden Retriever, freshly groomed, wearing a colourful bandana",
  },
  {
    name: "Yorkie",
    image: "/images/yorkie-green-ribbon.webp",
    alt: "A Yorkshire Terrier with a fresh trim, wearing a lime-green ribbon",
  },
  {
    name: "Neo",
    image: "/images/neo-pompom-collar.jpg",
    alt: "Neo the Beagle, freshly groomed, wearing a pom-pom collar",
  },
] as { name: string; image: string; alt?: string }[];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body?: "bath-guide"; // full article content key (see app/_blogs/[slug]/page.tsx)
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
