import { img } from "@/data/images";

export const velvetColors = [
  { name: "Burgundy", swatch: "bg-[#6B1F3A]" },
  { name: "Rose Pink", swatch: "bg-[#E8A5B5]" },
  { name: "Cream", swatch: "bg-[#F3E6D0]" },
  { name: "Black", swatch: "bg-[#2B2328]" },
  { name: "Emerald", swatch: "bg-[#1F5A44]" },
  { name: "Navy", swatch: "bg-[#2B4C8C]" },
];
const pick = (...names) => velvetColors.filter((c) => names.includes(c.name));
const generic = [
  { name: "Blush", swatch: "bg-[#F2C9CF]" },
  { name: "Ivory", swatch: "bg-[#F3E6D0]" },
  { name: "Wine", swatch: "bg-[#6B3548]" },
];

const base = {
  velvet: { material: "Premium velvet, cotton lining, hand-stitched floral appliqué", care: "Spot clean with a soft dry cloth. Store in the dust bag away from moisture.", time: "5–7 working days" },
  floral: { material: "Velvet and cotton blend with hand-made fabric flowers", care: "Wipe gently with a dry cloth. Avoid water and direct sunlight.", time: "4–6 working days" },
  bouquet: { material: "Hand-crafted satin and paper flowers with wrapped stems", care: "Keep dry, dust lightly with a soft brush. Lasts for years.", time: "3–5 working days" },
  resin: { material: "Food-safe epoxy resin with dried flowers and gold foil", care: "Wipe with a damp cloth. Keep away from heat above 45°C.", time: "5–8 working days" },
  keychain: { material: "Resin, beads, and pearl charms on a gold-tone ring", care: "Avoid water and perfume contact. Wipe with a dry cloth.", time: "2–4 working days" },
  teddy: { material: "Ultra-soft plush with satin ribbon, polyester fill", care: "Surface wash only. Air dry away from direct heat.", time: "3–5 working days" },
  pot: { material: "Ceramic pot with hand-made everlasting flowers", care: "Dust with a soft brush. No watering needed.", time: "3–5 working days" },
  jewelry: { material: "Hypoallergenic alloy, resin petals, freshwater-style pearls", care: "Store dry in the pouch. Avoid perfume and water.", time: "3–5 working days" },
  gajra: { material: "Fabric and bead flowers on a stitched cotton base", care: "Store flat in the box. Keep dry.", time: "2–4 working days" },
  diary: { material: "A5 hardcover with velvet and floral embroidery, 160 gsm pages", care: "Keep in a cool, dry place. Avoid liquids.", time: "4–6 working days" },
};

// slug, name, category, price, oldPrice, rating, reviews, imageKey, imageOffset, colors, description, tags
const rows = [
  ["floral-velvet-bag", "Floral Velvet Bag", "velvet-bags", 1499, 1999, 4.9, 124, "velvet", 0, pick("Burgundy", "Rose Pink", "Cream", "Black"), "A premium handmade velvet bag with beautiful floral embroidery. Perfect for weddings, parties and special occasions.", ["best", "featured"]],
  ["royal-velvet-clutch", "Royal Velvet Clutch", "velvet-bags", 1299, 1599, 4.8, 86, "velvet", 1, pick("Burgundy", "Emerald", "Navy"), "A slim evening clutch in rich velvet, finished with a hand-sewn rosebud cluster.", ["featured"]],
  ["pearl-handle-velvet-bag", "Pearl Handle Velvet Bag", "velvet-bags", 1899, 2299, 4.9, 97, "velvet", 2, pick("Burgundy", "Cream", "Black"), "Structured velvet handbag with a pearl-beaded handle and gold-tone clasp.", ["best"]],
  ["rosebud-mini-velvet-bag", "Rosebud Mini Velvet Bag", "velvet-bags", 1399, null, 4.7, 52, "velvet", 0, pick("Rose Pink", "Cream"), "A mini velvet bag with a detachable chain and dainty rosebud embroidery.", []],
  ["garden-bloom-tote", "Garden Bloom Floral Bag", "floral-bags", 1199, 1499, 4.8, 73, "floralBag", 0, generic, "A roomy floral-appliqué bag, handmade for everyday elegance.", ["featured"]],
  ["blossom-sling-bag", "Blossom Sling Bag", "floral-bags", 1099, null, 4.6, 41, "floralBag", 1, generic, "Lightweight sling bag with a cascade of hand-made fabric blossoms.", []],
  ["peony-handbag", "Peony Floral Handbag", "floral-bags", 1449, 1799, 4.9, 66, "floralBag", 2, generic, "Statement handbag topped with an oversized handmade peony.", ["best"]],
  ["rose-bouquet", "Rose Bouquet", "bouquets", 1299, 1599, 4.9, 210, "bouquet", 0, [{ name: "Red", swatch: "bg-[#B53A52]" }, { name: "Pink", swatch: "bg-[#E8A5B5]" }, ...generic.slice(1, 2)], "A forever-fresh bouquet of handmade roses, wrapped in blush tissue and satin ribbon.", ["best", "featured"]],
  ["pastel-bloom-bouquet", "Pastel Bloom Bouquet", "bouquets", 1599, null, 4.8, 58, "bouquet", 1, generic, "Soft pastel mixed flowers arranged by hand — a gift that never wilts.", []],
  ["ivory-peony-bouquet", "Ivory Peony Bouquet", "bouquets", 1899, 2199, 4.7, 34, "bouquet", 2, generic, "An elegant bridal-style bouquet of ivory peonies and eucalyptus.", []],
  ["resin-flower-coaster", "Resin Flower Coaster Set", "resin", 999, 1299, 4.7, 61, "resin", 0, generic, "Set of 2 resin coasters with pressed flowers and gold foil.", ["featured"]],
  ["resin-floral-tray", "Resin Floral Trinket Tray", "resin", 1299, null, 4.8, 45, "resin", 1, generic, "A glossy trinket tray with real pressed petals sealed in resin.", []],
  ["resin-name-keychain", "Resin Floral Keychain", "keychains", 499, 699, 4.8, 142, "keychain", 0, generic, "Personalised resin keychain with a pearl charm and pressed flowers.", ["best"]],
  ["pearl-rose-keychain", "Pearl Rose Keychain", "keychains", 799, null, 4.7, 78, "keychain", 1, generic, "Fedol-style rose keychain with pearl beads and gold hardware.", ["featured"]],
  ["ribbon-teddy-bear", "Ribbon Teddy Bear", "teddy-bears", 1999, 2499, 4.9, 187, "teddy", 0, [{ name: "Brown", swatch: "bg-[#B98B66]" }, { name: "Cream", swatch: "bg-[#F3E6D0]" }, { name: "Pink", swatch: "bg-[#F2C9CF]" }], "A cuddly teddy bear with a satin burgundy bow — the perfect gift.", ["best", "featured"]],
  ["cuddle-panda", "Cuddle Panda", "teddy-bears", 1799, null, 4.8, 92, "teddy", 1, [{ name: "Classic", swatch: "bg-[#2B2328]" }], "A super-soft panda plush with a floral ribbon.", []],
  ["mini-bear-bouquet", "Mini Bear Bouquet", "teddy-bears", 2299, 2699, 4.9, 49, "teddy", 2, generic, "A mini teddy nested inside a handmade rose bouquet.", []],
  ["blush-rose-flower-pot", "Blush Rose Flower Pot", "flower-pots", 1299, null, 4.8, 64, "pot", 0, generic, "Everlasting handmade roses in a ceramic pot — for desks and shelves.", ["featured"]],
  ["tulip-garden-pot", "Tulip Garden Pot", "flower-pots", 1099, 1399, 4.6, 37, "pot", 1, generic, "A bright tulip arrangement that adds spring to any corner.", []],
  ["elegant-pearl-earrings", "Elegant Pearl Earrings", "jewelry", 1299, 1599, 4.8, 103, "jewelry", 0, generic, "Handmade floral earrings with pearl drops and resin petals.", ["best"]],
  ["petal-necklace", "Petal Drop Necklace", "jewelry", 1599, null, 4.7, 55, "jewelry", 1, generic, "A delicate necklace with a resin petal pendant.", []],
  ["bridal-bead-bracelet", "Bridal Bead Bracelet", "jewelry", 999, 1299, 4.6, 29, "jewelry", 2, generic, "Pearl and crystal bracelet made for mehndi and wedding events.", []],
  ["jasmine-gajra", "Jasmine Gajra", "gajras", 599, null, 4.9, 156, "gajra", 0, generic, "Handmade jasmine-style gajra that you can reuse again and again.", ["best"]],
  ["rose-bridal-gajra", "Rose Bridal Gajra", "gajras", 899, 1099, 4.8, 71, "gajra", 1, generic, "Pair of rose gajras with pearl accents for bridal looks.", []],
  ["floral-diary", "Floral Diary", "diaries", 799, 999, 4.8, 119, "diary", 0, [{ name: "Burgundy", swatch: "bg-[#6B1F3A]" }, { name: "Pink", swatch: "bg-[#E8A5B5]" }, ...generic.slice(1, 2)], "A5 hardcover diary with velvet cover and floral embroidery.", ["best", "featured"]],
  ["blossom-journal", "Blossom Journal", "diaries", 699, null, 4.6, 44, "diary", 1, generic, "Lay-flat journal with pressed-flower cover and gold edge.", []],
];

const catKey = { "velvet-bags": "velvet", "floral-bags": "floral", bouquets: "bouquet", resin: "resin", keychains: "keychain", "teddy-bears": "teddy", "flower-pots": "pot", jewelry: "jewelry", gajras: "gajra", diaries: "diary" };

export const products = rows.map(([slug, name, category, price, oldPrice, rating, reviews, key, off, colors, description, tags]) => {
  const pool = img[key];
  const images = [0, 1, 2].map((i) => pool[(off + i) % pool.length]);
  return {
    slug, name, category, price, oldPrice, rating, reviews, colors, description,
    images,
    image: images[0],
    bestSeller: tags.includes("best"),
    featured: tags.includes("featured"),
    customizable: category === "velvet-bags" || category === "floral-bags",
    ...base[catKey[category]],
    specs: [["Category", category.replace("-", " ")], ["Handmade", "Yes, in Lahore"], ["Production time", base[catKey[category]].time]],
  };
});

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const getRelated = (p, n = 4) => products.filter((x) => x.category === p.category && x.slug !== p.slug).concat(products.filter((x) => x.category !== p.category)).slice(0, n);
