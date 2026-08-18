/* Vault Valley — catalog data.
   To add real photos: drop files in assets/photos/ and list them per item,
   e.g. photos: ["assets/photos/0134-a.jpg", "assets/photos/0134-b.jpg"]
   Until then the site renders archive-style SKU tiles automatically.
   To make BUY buttons live: fill in link1/link2 with the real listing URLs. */

const ITEMS = [
  { sku: "0134", title: "Vintage Carhartt Detroit Jacket", brand: "Carhartt", size: "L",
    sizeNote: "L · boxy, oversized on a M · pit-to-pit 24\"",
    cond: "Good — honest wear at cuffs, blanket lining intact",
    price: "68.00", price2: "68.00", m1: "Vinted", m2: "Depop", link1: "", link2: "",
    bin: "B-11", tile: "#E9E3FB", tags: ["90s", "workwear", "streetwear"],
    desc: "Mid-90s Detroit in that exact faded brown you can't buy new. Corduroy collar's still stiff, blanket lining has zero holes. This is the one I nearly kept.",
    photos: [] },
  { sku: "0131", title: "Lilac Zip Hoodie, Embroidered", brand: "Unbranded", size: "M",
    sizeNote: "M · true to size", cond: "Very good — no pilling",
    price: "54.00", m1: "Depop", link1: "",
    bin: "A-02", tile: "#C4B0FF", tags: ["streetwear", "90s"],
    desc: "Soft lilac fleece with a chain-stitch chest logo. Cuffs still have their snap. Wears roomy — I'd size down if you like it fitted.",
    photos: [] },
  { sku: "0129", title: "Cream Crochet Cardigan", brand: "Handmade", size: "M",
    sizeNote: "M · loose, drapey", cond: "Good — one small pull at hem",
    price: "42.00", m1: "Vinted", link1: "",
    bin: "A-07", tile: "#F7F5FB", tags: ["boho", "vintage preloved"],
    desc: "Hand-crocheted, probably 70s, definitely not machine made. Heavier than it looks. The pull at the hem is stable and barely visible worn.",
    photos: [] },
  { sku: "0127", title: "Pastel Shoulder Bag", brand: "Unbranded", size: "OS",
    sizeNote: "One size · 28cm across", cond: "Very good — clean lining",
    price: "36.00", price2: "38.00", m1: "Depop", m2: "eBay", link1: "", link2: "",
    bin: "C-01", tile: "#F7B99E", tags: ["y2k", "coquette"],
    desc: "Baby pink shoulder bag with the little zip pull intact. Lining is spotless, which is rare for these. Fits a phone, keys and not much else — as intended.",
    photos: [] },
  { sku: "0126", title: "Affliction Baby Tee", brand: "Affliction", size: "S",
    sizeNote: "S · fits UK 8–10", cond: "Good — print soft, no cracking",
    price: "28.00", m1: "Depop", link1: "",
    bin: "B-04", tile: "#E9E3FB", tags: ["y2k", "coquette"],
    desc: "Peach-washed and perfectly beat up. The wings print has gone soft rather than cracked, which almost never happens with these. Runs tiny — a true UK 8.",
    photos: [] },
  { sku: "0124", title: "Cargo Parachute Pants", brand: "Unbranded", size: "30",
    sizeNote: "W30 · adjustable toggle hem", cond: "Very good",
    price: "48.00", price2: "51.00", m1: "Vinted", m2: "Grailed", link1: "", link2: "",
    bin: "C-09", tile: "#F7F5FB", tags: ["y2k", "streetwear"],
    desc: "Proper parachute nylon, not a modern remake. Every toggle and cord still works. They rustle. That's the point.",
    photos: [] },
  { sku: "0121", title: "Faded Band Tee, Black", brand: "Unbranded", size: "S",
    sizeNote: "S · shrunk, cropped naturally", cond: "Good — thin at the shoulders",
    price: "34.00", m1: "Depop", link1: "",
    bin: "B-06", tile: "#C4B0FF", tags: ["90s", "grunge"],
    desc: "Washed down to that grey-black that only comes from twenty years of laundry. Thin at the shoulders — worn honestly, not damaged.",
    photos: [] },
  { sku: "0118", title: "Lilac Canvas High Top", brand: "Unbranded", size: "7",
    sizeNote: "UK 7 · unisex", cond: "Good — clean soles",
    price: "30.00", m1: "Vinted", link1: "",
    bin: "D-03", tile: "#E9E3FB", tags: ["y2k", "streetwear"],
    desc: "Lilac canvas, barely scuffed, original laces. Soles have plenty left in them.",
    photos: [] }
];

const SOLD = [
  { sku: "S0107", title: "Nike Swoosh Hoodie, Faded Navy", size: "M", price: "54.00", date: "14.07.26", tile: "#C4B0FF" },
  { sku: "S0104", title: "Floral Slip Dress", size: "S", price: "26.00", date: "11.07.26", tile: "#F7B99E" },
  { sku: "S0101", title: "Denim Trucker Jacket", size: "M", price: "58.00", date: "04.07.26", tile: "#E9E3FB" },
  { sku: "S0099", title: "Coach Leather Wallet", size: "OS", price: "38.00", date: "28.06.26", tile: "#F7F5FB" },
  { sku: "S0096", title: "Ruffle Blouse, Ivory", size: "M", price: "22.00", date: "22.06.26", tile: "#C4B0FF" },
  { sku: "S0093", title: "Pink Suede Skate Shoe", size: "8", price: "32.00", date: "19.06.26", tile: "#E9E3FB" }
];

const TAGS = ["y2k", "90s", "streetwear", "coquette", "grunge", "boho", "workwear", "vintage preloved"];
const SIZES = ["XS", "S", "M", "L", "30", "7", "OS"];

const TAG_COPY = {
  "y2k": "Pieces from roughly 1998 to 2004 — baby tees with the seams gone soft, butterfly hardware, low-rise everything, mesh you can see the light through.",
  "90s": "The decade that still dresses everyone. Workwear, band tees washed to grey, denim that got soft the honest way.",
  "streetwear": "Built to be worn hard — parachute nylon, heavyweight fleece, canvas that scuffs well.",
  "coquette": "Ribbon-adjacent. Baby pink, ruffles, little bags that hold nothing on purpose.",
  "grunge": "Thin shoulders, honest fading, black that turned grey the long way.",
  "boho": "Handmade and heavier than it looks. Crochet, drape, texture.",
  "workwear": "Chore coats and duck canvas with the wear earned, not printed on.",
  "vintage preloved": "The umbrella — if it's in here it's the age it says it is, and there's exactly one of it."
};
