import { createMockProductImage } from "../utils/mockImage";

const definitions = [
  ["tempo-cleats", "Tempo Match Cleats", "Soccer", 35, "Gently used", "#d62839", "C"],
  ["diamond-bat", "Diamond Maple Bat", "Baseball", 55, "Like new", "#1d4ed8", "B"],
  ["street-dribble", "Street Dribble Basketball", "Basketball", 22, "Refreshed", "#ea580c", "O"],
  ["gridiron-helmet", "Gridiron Youth Helmet", "Football", 48, "Gently used", "#15803d", "H"],
  ["ice-lane-skates", "Ice Lane Skates", "Hockey", 62, "Refreshed", "#0891b2", "S"],
  ["village-cricket", "Village Cricket Bat", "Cricket", 40, "Gently used", "#7c3aed", "C"],
  ["sideline-shin-guards", "Sideline Shin Guards", "Soccer", 18, "Like new", "#d62839", "S"],
  ["power-swing-glove", "Power Swing Glove", "Baseball", 16, "Gently used", "#1d4ed8", "G"],
  ["halfcourt-hoops", "Halfcourt Hoop Shoes", "Basketball", 44, "Gently used", "#ea580c", "H"],
  ["breakaway-stick", "Breakaway Hockey Stick", "Hockey", 58, "Refreshed", "#0891b2", "H"],
];

export const products = definitions.map(
  ([slug, name, sport, price, condition, accent, symbol], index) => ({
    id: index + 1,
    slug,
    name,
    sport,
    price,
    condition,
    accent,
    featured: index < 4,
    description:
      "A dependable piece of gear chosen for athletes who want quality equipment without the full price of buying new.",
    tags: [sport.toLowerCase(), condition.toLowerCase(), "affordable", "cleaned"],
    image: createMockProductImage({ name, sport, accent, symbol }),
  }),
);

export const sports = ["All sports", ...new Set(products.map((product) => product.sport))];
