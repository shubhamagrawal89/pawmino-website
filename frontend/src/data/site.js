// Centralised brand & content data for Pawmino
// All product/blog/review content is hardcoded for this frontend-only marketing site.

export const BRAND = {
  name: "Pawmino",
  tagline: "Care for Pets. Made Simple.",
  domain: "pawmino.in",
  email: "pets.pawmino@gmail.com",
  logo: "https://customer-assets.emergentagent.com/job_3b5ce8b8-53e4-4f4b-96de-de643351eb19/artifacts/oizp3sw6_Pawmino%20Logo.png",
  social: {
    instagram: "https://instagram.com/pawminoindia",
    facebook: "https://www.facebook.com/profile.php?id=61591475180305",
    youtube: "https://youtube.com/@pawmino",
  },
  location: {
    address: "Axis Pennmark, Bengaluru, India",
    mapsShareUrl: "https://maps.app.goo.gl/uywR2EWSc2dir9zB9",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=12.9100625,77.5959764&hl=en&z=15&output=embed",
  },
};

// Brand-level Amazon storefront (search URL covering all Pawmino products).
// Used by general "Shop on Amazon" CTAs in hero, CTA banners and footer.
export const MARKETPLACES = {
  amazon: "https://www.amazon.in/s?k=pawmino",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
  { label: "Why Pawmino", to: "/why-pawmino" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
];

export const WHY_PAWMINO = [
  {
    icon: "Sparkles",
    title: "Premium Quality",
    desc: "Carefully engineered materials and finishes built to last well beyond the first season.",
  },
  {
    icon: "ShieldCheck",
    title: "Pet Safe Materials",
    desc: "Non-toxic, BPA-free and skin-friendly — safe for the most sensitive paws and coats.",
  },
  {
    icon: "PawPrint",
    title: "Designed for Cats & Dogs",
    desc: "Versatile products tested with multi-pet households across breeds and ages.",
  },
  {
    icon: "Feather",
    title: "Thoughtfully Designed",
    desc: "Minimal, intuitive forms that fit beautifully into your home and your pet's routine.",
  },
  {
    icon: "HeartHandshake",
    title: "Trusted by Pet Parents",
    desc: "Loved by a growing community of conscious pet parents across India.",
  },
  {
    icon: "Sun",
    title: "Everyday Comfort",
    desc: "Soft touch, quiet motors and ergonomic forms — built for daily rituals with your pet.",
  },
];

export const CATEGORIES = [
  {
    slug: "pet-grooming",
    name: "Pet Grooming",
    blurb: "Salon-grade care, at home.",
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/banun1os_1.jpg",
  },
  {
    slug: "pet-toys",
    name: "Pet Toys",
    blurb: "Play that stimulates and soothes.",
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/n0gu9kw5_op1.jpg",
  },
  {
    slug: "combos",
    name: "Pet Care Combos",
    blurb: "Smart bundles for play & grooming.",
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/23sx3pzf_1.jpg",
  },
];

export const PRODUCTS = [
  {
    slug: "steam-brush",
    name: "Pawmino Steam Brush",
    category: "Pet Grooming",
    shortDesc:
      "A 3-in-1 steam grooming brush that detangles, conditions and de-sheds with a gentle warm mist.",
    longDesc:
      "Engineered for daily grooming rituals, the Pawmino Steam Brush combines a soft steam mist with precision bristles to deeply hydrate the coat, lift loose fur and calm anxious pets — all in one quiet, ergonomic tool.",
    features: [
      "Gentle warm steam mist",
      "Self-cleaning bristle bed",
      "Quiet motor — low anxiety",
      "USB-C rechargeable",
      "Detachable water tank",
    ],
    benefits: [
      "Reduces shedding by up to 90%",
      "Soothes skin and lifts dander",
      "Calms anxious pets during grooming",
      "Keeps your home cleaner",
    ],
    howToUse: [
      "Fill the tank with clean water and switch on.",
      "Glide along the natural direction of the coat.",
      "Empty the bristle bed after each session.",
      "Wipe the head clean and air-dry.",
    ],
    suitableFor: "Cats and dogs of all breeds, ages 3 months and above.",
    specs: [
      { label: "Material", value: "Food-grade silicone + ABS body" },
      { label: "Power", value: "USB-C, 5V / 1A" },
      { label: "Battery", value: "Up to 60 mins continuous" },
      { label: "Tank capacity", value: "30 ml" },
      { label: "Weight", value: "245 g" },
      { label: "In the box", value: "Steam Brush, USB-C cable, manual" },
    ],
    faqs: [
      { q: "Is the Steam Brush safe?", a: "Yes — the mist is gentle and warm, never hot, and the bristles are skin-friendly." },
      { q: "Can cats use it?", a: "Absolutely. It's tested with cats of all coat types — most adapt within a few sessions." },
      { q: "Can dogs use it?", a: "Yes, from small breeds to large double-coated dogs." },
      { q: "How do I clean it?", a: "Empty the water tank, detach the bristle bed and rinse under lukewarm water." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/banun1os_1.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0GQQSH1XZ",
  },
  {
    slug: "slicker-brush",
    name: "Pawmino Slicker Brush",
    category: "Pet Grooming",
    shortDesc:
      "A self-cleaning slicker brush with retractable fine pins for tangle-free coats in seconds.",
    longDesc:
      "Designed with curved ergonomics and ultra-fine retractable pins, the Pawmino Slicker Brush untangles knots, removes loose hair and finishes the coat with a glossy, salon-soft feel.",
    features: [
      "Self-cleaning one-click button",
      "Curved ergonomic handle",
      "Fine retractable pins",
      "Skin-friendly bead tips",
      "Lightweight aluminium body",
    ],
    benefits: [
      "Removes tangles without pulling",
      "Reduces grooming time in half",
      "Improves coat shine and texture",
      "Comfortable, no-slip grip",
    ],
    howToUse: [
      "Brush along the coat in short strokes.",
      "Press the release button to clean out collected fur.",
      "Wipe with a dry cloth after use.",
    ],
    suitableFor: "Medium and long-coat cats and dogs.",
    specs: [
      { label: "Material", value: "Aluminium body, fine steel pins" },
      { label: "Pin tips", value: "Bead-coated for skin safety" },
      { label: "Cleaning", value: "One-click self-cleaning" },
      { label: "Weight", value: "180 g" },
      { label: "Dimensions", value: "180 × 95 × 40 mm" },
      { label: "In the box", value: "Slicker Brush, care card" },
    ],
    faqs: [
      { q: "Will it hurt my pet?", a: "No — the pin tips are softened to prevent scratching." },
      { q: "How often should I use it?", a: "2–3 times a week for medium coats, daily for long coats during shedding." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/kbkxp16d_61a54sXTXeL._SL1436_.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0GZWL66GK",
  },
  {
    slug: "rolling-ball",
    name: "Interactive Rolling Ball",
    category: "Pet Toys",
    shortDesc:
      "A smart, self-rolling motion ball that keeps indoor pets curious, active and entertained.",
    longDesc:
      "The Interactive Rolling Ball uses gentle motion sensors and unpredictable movement patterns to mimic real prey — keeping cats and small dogs mentally and physically engaged, even when you're not home. Comes with a soft rope for added play modes.",
    features: [
      "Smart motion sensors",
      "Auto on/off after inactivity",
      "USB-C rechargeable",
      "Soft scratch-free shell",
      "Quiet motor with rope add-on",
    ],
    benefits: [
      "Beats indoor boredom",
      "Encourages healthy exercise",
      "Stimulates natural hunting instincts",
      "Safe for unsupervised play",
    ],
    howToUse: [
      "Charge fully for first use.",
      "Place on a smooth floor and switch on.",
      "Let your pet explore — the ball pauses when idle.",
    ],
    suitableFor: "Cats and small to medium dogs.",
    specs: [
      { label: "Material", value: "Scratch-free polycarbonate shell" },
      { label: "Power", value: "USB-C rechargeable" },
      { label: "Battery", value: "Up to 8 hours play time" },
      { label: "Modes", value: "Slow / Normal / Auto-pause" },
      { label: "Weight", value: "110 g" },
      { label: "In the box", value: "Rolling Ball, USB-C cable, manual" },
    ],
    faqs: [
      { q: "Is it loud?", a: "The motor is whisper-quiet — perfect for noise-sensitive pets." },
      { q: "Will it scratch my floor?", a: "No, the shell is soft-finish and floor-safe." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/n0gu9kw5_op1.jpg",
    amazonUrl: "https://www.amazon.in/PAWMINO-Rolling-Light-Silicone-Plastic/dp/B0GZVZ7W4C",
  },
  {
    slug: "play-groom-combo",
    name: "Play & Groom Combo",
    category: "Pet Care Combos",
    shortDesc:
      "Smart play meets easy deshedding — the Rolling Ball paired with a soft grooming glove.",
    longDesc:
      "A thoughtful bundle for pet parents who want it all — the Pawmino Interactive Rolling Ball for stimulating play, plus a soft deshedding glove for gentle, hands-on grooming. One box. Two everyday rituals.",
    features: [
      "Interactive Rolling Ball included",
      "Soft deshedding glove",
      "All-in-one play + grooming bundle",
      "Pet-safe materials",
      "Great gift for new pet parents",
    ],
    benefits: [
      "Two essentials, one premium box",
      "Saves over buying separately",
      "Perfect for first-time pet parents",
      "Gift-ready packaging",
    ],
    howToUse: [
      "Use the Rolling Ball for daily play sessions.",
      "Slip on the grooming glove and stroke along the coat to collect loose fur.",
      "Peel off the collected hair after each session.",
    ],
    suitableFor: "Cats and dogs of all breeds.",
    specs: [
      { label: "Includes", value: "Rolling Ball + Grooming Glove" },
      { label: "Glove material", value: "Soft silicone tips on stretch fabric" },
      { label: "Ball power", value: "USB-C rechargeable" },
      { label: "Glove fit", value: "One-size, ambidextrous" },
      { label: "In the box", value: "Rolling Ball, USB-C cable, Grooming Glove, manual" },
    ],
    faqs: [
      { q: "Is the glove machine-washable?", a: "Yes — hand-wash recommended for longest life." },
      { q: "Will the ball work with cats and dogs?", a: "Yes — both adapt to the motion patterns quickly." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/23sx3pzf_1.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0H1RLD7JS",
  },
  {
    slug: "smart-pet-care-combo",
    name: "Smart Pet Care Combo",
    category: "Pet Care Combos",
    shortDesc:
      "Groom & Play set — a soft silicone grooming pad paired with the Interactive Rolling Ball.",
    longDesc:
      "Built for everyday pet rituals — the Smart Pet Care Combo brings together a soft silicone grooming pad and the Pawmino Interactive Rolling Ball. Two thoughtful tools that make grooming gentler and playtime smarter.",
    features: [
      "Silicone grooming & bath pad",
      "Interactive Rolling Ball included",
      "Skin-friendly bristles",
      "USB-C rechargeable ball",
      "Gift-ready bundle",
    ],
    benefits: [
      "Easy grooming + stimulating play",
      "Better value than buying separately",
      "Soft on skin, fun for pets",
      "Compact, travel-friendly",
    ],
    howToUse: [
      "Use the silicone pad with shampoo for bath time or dry for daily massage and deshedding.",
      "Rinse the pad after use.",
      "Use the Rolling Ball for active playtime sessions.",
    ],
    suitableFor: "Cats and small to medium dogs.",
    specs: [
      { label: "Includes", value: "Silicone Grooming Pad + Rolling Ball" },
      { label: "Pad material", value: "Food-grade silicone bristles" },
      { label: "Ball power", value: "USB-C rechargeable" },
      { label: "Pad cleaning", value: "Rinse with water" },
      { label: "In the box", value: "Silicone Pad, Rolling Ball, USB-C cable, manual" },
    ],
    faqs: [
      { q: "Can I use the pad with shampoo?", a: "Yes — it works beautifully as a bath-time massage pad." },
      { q: "Is the ball safe for unsupervised play?", a: "Yes, but supervise the first few sessions to make sure your pet enjoys it." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/ckz97hh1_1.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0H1R9M8YL",
  },
  {
    slug: "grooming-glove-steam-combo",
    name: "Grooming Glove & Steam Brush Combo",
    category: "Pet Care Combos",
    shortDesc:
      "A 2-in-1 grooming set — the Pawmino Steam Brush paired with a soft silicone deshedding glove.",
    longDesc:
      "Built for everyday grooming rituals — the Pawmino Steam Brush gently lifts loose fur and conditions the coat, while the blue silicone deshedding glove makes hands-on grooming feel effortless and bonding. Perfect for daily care of both dogs and cats.",
    features: [
      "Pawmino Steam Brush with USB-C cable",
      "Soft silicone deshedding glove",
      "2-in-1 grooming + deshedding",
      "Pet-safe, skin-friendly materials",
      "Gift-ready premium packaging",
    ],
    benefits: [
      "Steam clean + easy deshedding in one box",
      "Saves over buying separately",
      "Great gift for new pet parents",
      "Bonding hands-on grooming experience",
    ],
    howToUse: [
      "Fill the Steam Brush tank and glide along the coat to gently lift loose fur.",
      "Slip on the silicone glove and stroke along the body to collect remaining hair.",
      "Peel off the collected fur after each session and wipe both tools clean.",
    ],
    suitableFor: "Cats and dogs of all breeds.",
    specs: [
      { label: "Includes", value: "Steam Brush + Deshedding Glove" },
      { label: "Steam brush power", value: "USB-C, 5V / 1A" },
      { label: "Glove material", value: "Soft silicone tips on stretch fabric" },
      { label: "Glove fit", value: "One-size, ambidextrous" },
      { label: "In the box", value: "Steam Brush, USB-C charging cable, Blue Grooming Glove, manual" },
    ],
    faqs: [
      { q: "Is the glove machine-washable?", a: "Hand-wash recommended for the longest life of the silicone tips." },
      { q: "Can I use the steam brush every day?", a: "Yes — daily short sessions work beautifully for most coats." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/21fmg379_1.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0H1QTMQLS",
  },
  {
    slug: "rolling-ball-steam-brush-combo",
    name: "Rolling Ball & Steam Brush Combo",
    category: "Pet Care Combos",
    shortDesc:
      "Indoor play meets premium grooming — the Auto-Rolling Ball with tail paired with the Pawmino Steam Brush.",
    longDesc:
      "An everything-they-need set for indoor pets — the Auto-Rolling Ball with soft tail keeps cats and small dogs entertained for hours, while the Pawmino Steam Brush turns daily grooming into a quiet, soothing ritual.",
    features: [
      "Auto-rolling motion ball with soft rope tail",
      "Pawmino Steam Brush with USB-C cable",
      "Indoor play + premium grooming bundle",
      "USB-C rechargeable",
      "Whisper-quiet motor",
    ],
    benefits: [
      "Beats boredom for indoor pets",
      "Daily grooming made effortless",
      "Saves over buying separately",
      "Gift-ready premium packaging",
    ],
    howToUse: [
      "Charge both products fully before first use.",
      "Use the Steam Brush for daily grooming — short, gentle strokes along the coat.",
      "Switch on the Rolling Ball during play time and let your pet chase and pounce.",
    ],
    suitableFor: "Cats and small to medium dogs.",
    specs: [
      { label: "Includes", value: "Auto-Rolling Ball + Steam Brush" },
      { label: "Power", value: "USB-C rechargeable (both)" },
      { label: "Ball features", value: "Auto-pause, soft rope tail, scratch-free shell" },
      { label: "Steam tank", value: "30 ml" },
      { label: "In the box", value: "Steam Brush, Rolling Ball, USB-C cables, manual" },
    ],
    faqs: [
      { q: "Will the ball scratch my floor?", a: "No — the shell is soft-finish and floor-safe." },
      { q: "Is the steam brush safe for cats?", a: "Yes — the mist is gentle and warm, never hot, and the bristles are skin-friendly." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/dnvafyd6_121.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0H1R2FR2M",
  },
  {
    slug: "pet-bathing-brush",
    name: "Pet Bathing Brush",
    category: "Pet Grooming",
    shortDesc:
      "A 2-in-1 silicone bath brush with built-in shampoo dispenser for gentle bath time and daily massage.",
    longDesc:
      "Bath time, reimagined. The Pawmino Pet Bathing Brush combines a soft silicone scrub head with a built-in shampoo dispenser, making baths quicker, less stressful and surprisingly enjoyable — for both pet and parent.",
    features: [
      "Built-in shampoo / soap dispenser",
      "Soft silicone bristles",
      "Doubles as a daily massage brush",
      "Easy-grip ergonomic design",
      "Skin-friendly, pet-safe materials",
    ],
    benefits: [
      "Faster, calmer bath sessions",
      "Soothes skin & stimulates circulation",
      "Removes loose fur during bathing",
      "Easy to rinse and store",
    ],
    howToUse: [
      "Fill the dispenser chamber with your pet's shampoo.",
      "Press gently while brushing to release shampoo through the bristles.",
      "Massage along the coat and rinse thoroughly with water.",
    ],
    suitableFor: "Cats and dogs of all coat types.",
    specs: [
      { label: "Material", value: "Food-grade silicone + ABS body" },
      { label: "Dispenser capacity", value: "~60 ml" },
      { label: "Use", value: "Wet or dry grooming" },
      { label: "Cleaning", value: "Rinse with water after each use" },
      { label: "In the box", value: "Bathing Brush + Silicone Massage Pad" },
    ],
    faqs: [
      { q: "Can I use any shampoo?", a: "Yes — works best with liquid pet shampoos. Dilute very thick ones with a little water." },
      { q: "Is it safe on sensitive skin?", a: "Yes — the silicone bristles are soft and skin-friendly." },
    ],
    image: "https://customer-assets.emergentagent.com/job_paw-luxury-1/artifacts/l7bq923b_122.jpg",
    amazonUrl: "https://www.amazon.in/dp/B0H6G2GVM4",
  },
];

export const REVIEWS = [
  {
    name: "Aanya Mehra",
    location: "Mumbai",
    petType: "Persian Cat parent",
    quote:
      "The Steam Brush completely changed our grooming routine. My cat actually purrs through it now.",
  },
  {
    name: "Rohan Kapoor",
    location: "Bengaluru",
    petType: "Golden Retriever parent",
    quote:
      "Premium feel, thoughtful design and genuinely less hair on the couch. Worth every rupee.",
  },
  {
    name: "Sara Iyer",
    location: "Delhi",
    petType: "Indie Dog parent",
    quote:
      "Pawmino feels like a brand that actually understands pets. Beautifully made products.",
  },
  {
    name: "Kabir Shah",
    location: "Pune",
    petType: "Maine Coon parent",
    quote:
      "The rolling ball is genius. My cat plays with it for hours and I finally get to work in peace.",
  },
];

export const BLOG_POSTS = [
  {
    slug: "how-to-reduce-pet-shedding",
    title: "How to Reduce Pet Shedding: A Pet Parent's Guide",
    excerpt:
      "From diet to grooming rhythm — practical, science-backed ways to keep your home (and clothes) fur-free.",
    readTime: "6 min read",
    category: "Grooming",
    cover: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    body: `Shedding is natural — but excessive shedding is a sign your pet's coat needs more support. Start with a balanced diet rich in Omega-3 fatty acids, ensure regular hydration, and build a weekly grooming ritual using a quality de-shedding brush.\n\nWarm-mist steam grooming, like the Pawmino Steam Brush, helps lift dead fur from the undercoat without irritating the skin. Aim for 2–3 sessions a week during peak seasons. Pair this with monthly baths using a pH-balanced shampoo for the best results.`,
  },
  {
    slug: "cat-grooming-tips",
    title: "Cat Grooming Tips Every Owner Should Know",
    excerpt:
      "Cats are self-cleaners — but a thoughtful routine makes a world of difference for long-haired breeds.",
    readTime: "5 min read",
    category: "Cats",
    cover: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    body: `Most cats groom themselves, but they still benefit from gentle assistance — especially Persians, Maine Coons and Ragdolls. Start sessions short, work in the direction of the coat, and always reward with calm praise.\n\nUse a soft slicker for tangles and a steam brush for de-shedding. Avoid bathing unless absolutely necessary; cats prefer dry grooming. Keep nails trimmed and check ears weekly for cleanliness.`,
  },
  {
    slug: "dog-grooming-guide",
    title: "The Complete Dog Grooming Guide",
    excerpt:
      "Breed-specific tips, bath schedules and the tools every pet parent actually needs.",
    readTime: "7 min read",
    category: "Dogs",
    cover: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    body: `Different breeds need different care. Double-coated dogs (Huskies, Goldens) need regular de-shedding. Short-haired breeds (Labradors, Beagles) benefit from weekly brushing to distribute natural oils.\n\nBathe every 4–6 weeks unless your dog is unusually dirty. Use lukewarm water, a dog-specific shampoo, and dry thoroughly to prevent skin infections. Don't forget nails, ears, and dental care — they're as important as the coat.`,
  },
  {
    slug: "interactive-toys-indoor-pets",
    title: "Interactive Toys for Indoor Pets",
    excerpt:
      "Why mental stimulation matters as much as walks — and the toys that actually work.",
    readTime: "4 min read",
    category: "Toys & Play",
    cover: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    body: `Indoor pets need more than food and naps — they need stimulation. Interactive toys engage natural instincts: hunting, pouncing, problem-solving.\n\nRolling motion balls, treat puzzles and feather wands work brilliantly for cats. For dogs, snuffle mats and chew puzzles channel energy into healthy behaviour. Rotate toys weekly to keep them novel.`,
  },
  {
    slug: "choosing-the-right-brush",
    title: "Choosing the Right Brush for Your Pet's Coat",
    excerpt:
      "Slicker, steam, bristle or pin — here's how to pick the right brush for your pet's coat type.",
    readTime: "5 min read",
    category: "Grooming",
    cover: "https://images.unsplash.com/photo-1626897844961-c15509dde465?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    body: `The right brush is the difference between a calm grooming session and a stressed one. Short-coated pets do well with bristle or rubber brushes. Long-coated pets need slickers and de-matting tools.\n\nSteam brushes are a modern upgrade — gentle, multi-functional, and ideal for sensitive pets. Whatever you choose, build positive associations: brush in short sessions and finish with affection.`,
  },
  {
    slug: "pet-care-essentials",
    title: "Pet Care Essentials Every New Parent Needs",
    excerpt:
      "Bringing a pet home? Here's the curated starter kit that actually matters.",
    readTime: "5 min read",
    category: "Pet Parenting",
    cover: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    body: `New pet parents often over-buy. Focus on essentials: a comfortable bed, food-grade bowls, breed-appropriate food, ID tag, basic grooming kit, and one stimulating toy.\n\nAdd quality over quantity — one premium brush is worth ten cheap ones. Most importantly, give your pet time to settle. Consistency, patience and gentle routines build trust faster than any product.`,
  },
];

export const GLOBAL_FAQS = [
  {
    q: "Is the Steam Brush safe?",
    a: "Yes — the mist is gentle and warm, never hot. All materials are skin-friendly and pet-safe.",
  },
  {
    q: "Can cats use Pawmino products?",
    a: "Absolutely. Our products are designed and tested with both cats and dogs in mind.",
  },
  {
    q: "Can dogs use Pawmino products?",
    a: "Yes — from small breeds to large double-coated dogs.",
  },
  {
    q: "How do I clean the Steam Brush?",
    a: "Empty the water tank, detach the bristle bed and rinse under lukewarm water. Let it air-dry before storing.",
  },
  {
    q: "Where can I buy Pawmino products?",
    a: "Pawmino products are exclusively available on Amazon India. We're also coming soon to Blinkit and Swiggy Instamart.",
  },
  {
    q: "Do you offer a warranty?",
    a: "Yes — every Pawmino product comes with a manufacturer warranty. Reach out to our support for assistance.",
  },
  {
    q: "How long does shipping take?",
    a: "Shipping is handled directly by Amazon — please refer to their delivery estimates on the product page.",
  },
];

export const AVAILABLE_ON = [
  { name: "Amazon", status: "live", url: MARKETPLACES.amazon },
  { name: "Blinkit", status: "soon", url: "#" },
  { name: "Swiggy Instamart", status: "soon", url: "#" },
];
