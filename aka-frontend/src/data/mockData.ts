import { Category, Industry, Product, Project } from "../types";

export const categories: Category[] = [
  {
    id: "water-bottles",
    name: "Water Bottles",
    description: "Eco-friendly, vacuum-insulated temperature control flasks and copper bottles.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "laptop-bags",
    name: "Laptop Bags",
    description: "Premium corporate and professional bags with customized corporate branding.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "apparel",
    name: "Apparel",
    description: "High-quality hoodies, polo t-shirts, and hats customized with corporate logos.",
    image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "diaries-pens",
    name: "Diaries & Pens",
    description: "Elegant vegan leather planners, notebooks, and executive brass pens.",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "mugs-drinkware",
    name: "Mugs & Drinkware",
    description: "Premium ceramic mugs, bamboo tumblers, and double-wall glass drinkware.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop"
  }
];

export const industries: Industry[] = [
  {
    id: "tech-startups",
    name: "Tech & Startups",
    description: "Sleek matte-finish water flasks, high-grade laptop sleeves, and modern apparel for high-growth engineering teams.",
    iconName: "Laptop"
  },
  {
    id: "healthcare",
    name: "Healthcare & Biotech",
    description: "Antimicrobial water bottles, sterile tech bags, and premium soft-cotton scrubs for frontline medical networks.",
    iconName: "HeartPulse"
  },
  {
    id: "education",
    name: "Universities & Education",
    description: "Eco-friendly welcome kits, customized diaries, brass pens, and collegiate hooded sweatshirts for institutional events.",
    iconName: "GraduationCap"
  },
  {
    id: "manufacturing",
    name: "Heavy Industry & Logistics",
    description: "Rugged double-walled copper mugs, durable utility gear bags, and heavy-duty logo-marked uniforms.",
    iconName: "Factory"
  },
  {
    id: "finance",
    name: "Corporate & Finance",
    description: "Exquisite vegan leather portfolios, executive ballpoint pens, and custom premium insulated coffee tumblers.",
    iconName: "Shield"
  }
];

export const statistics = [
  {
    value: "30+",
    label: "Corporate Clients",
    description: "Partners ranging from high-growth tech firms to Fortune 500 banks."
  },
  {
    value: "10000+",
    label: "Items Supplied",
    description: "Beautiful bespoke items delivered globally with pristine brand accuracy."
  },
  {
    value: "99.4%",
    label: "Client Retention",
    description: "Unparalleled customer experience leading to multi-year seasonal orders."
  },
  {
    value: "100%",
    label: "Eco Vetted",
    description: "All products prioritize low carbon footprints and sustainable packaging."
  }
];

export const processSteps = [
  {
    step: "1",
    title: "Discovery & Curation",
    description: "Share your event requirements, target quantities, and design guidelines. We curate a premium list of items matching your budget."
  },
  {
    step: "2",
    title: "Digital Mockups & Proofing",
    description: "Our in-house design team produces photorealistic digital mockups showing your branding on each selected item for approval."
  },
  {
    step: "3",
    title: "Sample Verification",
    description: "We manufacture and ship physical pilot samples to your office for hand-touch approval of materials, colors, and printing."
  },
  {
    step: "4",
    title: "Bulk Production",
    description: "Your batch is fabricated with advanced high-fidelity screen printing, laser etching, or debossing with intense quality control checks."
  },
  {
    step: "5",
    title: "Eco Packaging & Global Delivery",
    description: "Items are packed in premium customized gift boxes with personalized cards and delivered directly to your office coordinates or individual employee homes."
  }
];

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    name: "Insulated Thermal Hydration Flask",
    description: "Vacuum double-walled 18/8 food-grade stainless steel bottle. Keeps drinks cold for 24 hours and hot for 12 hours. Sweat-proof powder-coated finish ready for logo engraving.",
    category: "water-bottles",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop",
    minimumOrder: 50,
    customizationAvailable: true,
    features: ["Double-wall vacuum insulation", "18/8 food-grade stainless steel", "BPA-free leaky proof lid", "Scratch-resistant powder coating"],
    materials: "Premium 18/8 Stainless Steel, Bamboo cap accents"
  },
  {
    id: "prod-2",
    name: "Sanchika® Commuter Tech Backpack",
    description: "Expertly engineered water-resistant professional pack. Features a dedicated padded 16-inch laptop pocket, hidden anti-theft compartments, integrated USB charging, and handcrafted vegan leather trim. Designed for executive welcome kits.",
    category: "laptop-bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
    minimumOrder: 25,
    customizationAvailable: true,
    features: ["Padded 16\" Laptop Compartment", "Premium Vegan Leather Base", "Water-resistant coating with YKK zippers", "Luggage pass-through strap"],
    materials: "Recycled PET Fabric, Premium PU Vegan Leather, Metallic hardware"
  },
  {
    id: "prod-3",
    name: "Classic Organic Pima Polo Tee",
    description: "Extraordinarily soft organic Pima cotton polo. Double-needle stitched hems, side vents, and clean rib-knit collar. Perfectly structured for premium high-fidelity chest embroidery.",
    category: "apparel",
    image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=800&auto=format&fit=crop",
    minimumOrder: 100,
    customizationAvailable: true,
    features: ["100% Certified Organic Pima Cotton", "Pre-shrunk luxury weave", "Side-seam ventilation", "Reinforced placket with pearl buttons"],
    materials: "100% Organic Pima Cotton"
  },
  {
    id: "prod-4",
    name: "A5 Vegan Leather Notebook & Brass Pen Duo",
    description: "A gorgeous executive gift set containing a hardbound A5 vegan leather journal with 160 pages of 120gsm fountain pen-friendly paper, paired with a solid weighted brass ballpoint pen.",
    category: "diaries-pens",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop",
    minimumOrder: 50,
    customizationAvailable: true,
    features: ["Handstitched vegan leather cover", "120gsm ink-proof cream sheets", "Expandable inner back pocket", "Engravable Solid Brass Pen"],
    materials: "Eco-friendly PU Leather, FSC certified paper, Solid Brass"
  },
  {
    id: "prod-5",
    name: "Double-Wall Borosilicate Coffee Tumbler",
    description: "Insulated double-wall glass tumbler with a secure splash-proof natural bamboo lid and reusable silicone sleeve. Perfect for high-end cafe branding and on-the-go professionals.",
    category: "mugs-drinkware",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
    minimumOrder: 100,
    customizationAvailable: true,
    features: ["Heat-resistant borosilicate glass", "Double-wall thermal comfort", "Splash-proof raw bamboo press-fit lid", "Custom printed silicone sleeve"],
    materials: "Borosilicate Glass, Organic Matured Bamboo, Food-grade Silicone"
  },
  {
    id: "prod-6",
    name: "Bespoke Premium Onboarding Welcome Kit",
    description: "A beautifully curated welcome box for new hires or premium clients. Includes the Sanchika® Commuter Tech Backpack, Insulated Thermal Flask, and the A5 Vegan Leather Notebook Set, all branded with your corporate emblem and wrapped in a premium customized rigid gift box.",
    category: "laptop-bags",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
    minimumOrder: 10,
    customizationAvailable: true,
    features: ["Premium customizable rigid box", "Full multi-item custom branding", "Handwritten customized greeting cards", "Individual courier tracking enabled"],
    materials: "Recycled Cardboard presentation box, Foam cushioning inserts"
  }
];

export const mockProjects: Project[] = [
  {
    id: "proj-1",
    title: "Global Tech Retreat Welcome Swag",
    description: "Provided 1,500 fully customized welcome boxes for a Fortune 500 tech company's annual retreat. The kit included custom-embroidered Pima cotton hoodies, engraved stainless steel water flasks, and sleek matching tech-commuter backpacks.",
    industry: "Tech & Startups",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop",
    productsSupplied: ["Classic Organic Pima Polo Tee", "Insulated Thermal Hydration Flask", "Sanchika® Commuter Tech Backpack"],
    quantity: 1500,
    completionDate: "October 2025"
  },
  {
    id: "proj-2",
    title: "Hospital Network Appreciation Gift Kits",
    description: "Designed and distributed high-end healthcare appreciation hampers to 4,500 frontline medical professionals. Included double-wall insulated coffee tumblers, specialized travel bags, and custom laser-etched notebooks.",
    industry: "Healthcare & Biotech",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    productsSupplied: ["Double-Wall Borosilicate Coffee Tumbler", "A5 Vegan Leather Notebook & Brass Pen Duo"],
    quantity: 4500,
    completionDate: "December 2025"
  },
  {
    id: "proj-3",
    title: "Executive Onboarding Welcome Package",
    description: "Curated bespoke vegan leather diaries, premium heavy-weight metal brass pens, and vacuum flasks inside dynamic luxury wooden boxes for a leading international banking network's private partner program.",
    industry: "Corporate & Finance",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop",
    productsSupplied: ["A5 Vegan Leather Notebook & Brass Pen Duo", "Insulated Thermal Hydration Flask"],
    quantity: 350,
    completionDate: "January 2026"
  }
];
