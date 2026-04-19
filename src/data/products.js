import { createMockProductImage } from "../utils/mockImage";
import baseballBatImage from "../../product-images/baseball-bat.png";
import baseballGloveImage from "../../product-images/baseball-glove.png";
import basketballImage from "../../product-images/basketball.png";
import basketballShoesImage from "../../product-images/basketball-shoes.png";
import cleatsImage from "../../product-images/cleats.png";
import cricketBatImage from "../../product-images/cricket-bat.png";
import footballHelmetImage from "../../product-images/football-helmet.png";
import hockeySkatesImage from "../../product-images/hockey-skates.png";
import hockeyStickImage from "../../product-images/hockey-stick.png";
import shinGuardsImage from "../../product-images/shin-guards.png";

const detailImages = {
  "tempo-cleats": cleatsImage,
  "diamond-bat": baseballBatImage,
  "street-dribble": basketballImage,
  "gridiron-helmet": footballHelmetImage,
  "ice-lane-skates": hockeySkatesImage,
  "village-cricket": cricketBatImage,
  "sideline-shin-guards": shinGuardsImage,
  "power-swing-glove": baseballGloveImage,
  "halfcourt-hoops": basketballShoesImage,
  "breakaway-stick": hockeyStickImage,
};

const definitions = [
  [
    "tempo-cleats",
    "Tempo Match Cleats",
    "Soccer",
    35,
    "Gently used",
    "#d62839",
    "C",
    "Lightweight soccer cleats with solid grip and only minor wear on the studs. A good choice for players who need dependable game-day traction without paying full retail price.",
  ],
  [
    "diamond-bat",
    "Diamond Maple Bat",
    "Baseball",
    55,
    "Like new",
    "#1d4ed8",
    "B",
    "Balanced maple bat with a clean barrel and almost no signs of use. Great for a player who wants a quality bat that still feels close to brand new.",
  ],
  [
    "street-dribble",
    "Street Dribble Basketball",
    "Basketball",
    22,
    "Refreshed",
    "#ea580c",
    "O",
    "Indoor-outdoor basketball with a fresh grip surface and even bounce. Ideal for driveway practice, gym runs, or anyone replacing an older worn ball.",
  ],
  [
    "gridiron-helmet",
    "Gridiron Youth Helmet",
    "Football",
    48,
    "Gently used",
    "#15803d",
    "H",
    "Youth football helmet with a secure fit, clean padding, and normal cosmetic wear. A practical option for families getting ready for the next season on a budget.",
  ],
  [
    "ice-lane-skates",
    "Ice Lane Skates",
    "Hockey",
    62,
    "Refreshed",
    "#0891b2",
    "S",
    "Hockey skates that were cleaned, sharpened, and checked for comfort. They offer strong ankle support and are ready for practices, lessons, or rec league games.",
  ],
  [
    "village-cricket",
    "Village Cricket Bat",
    "Cricket",
    40,
    "Gently used",
    "#7c3aed",
    "C",
    "Solid cricket bat with a comfortable handle and a clean striking face. A smart pick for newer players or families who want reliable gear at a lower cost.",
  ],
  [
    "sideline-shin-guards",
    "Sideline Shin Guards",
    "Soccer",
    18,
    "Like new",
    "#d62839",
    "S",
    "Low-profile shin guards that feel light under socks while still giving good protection. These were barely used and work well for practices and weekend matches.",
  ],
  [
    "power-swing-glove",
    "Power Swing Glove",
    "Baseball",
    16,
    "Gently used",
    "#1d4ed8",
    "G",
    "Baseball glove with a soft broken-in pocket that is ready to use right away. It is a dependable everyday option for catch, practice, and younger players learning the game.",
  ],
  [
    "halfcourt-hoops",
    "Halfcourt Hoop Shoes",
    "Basketball",
    44,
    "Gently used",
    "#ea580c",
    "H",
    "Basketball shoes with good ankle support, clean soles, and plenty of life left in the cushioning. A strong value for players who need court-ready shoes without the premium price.",
  ],
  [
    "breakaway-stick",
    "Breakaway Hockey Stick",
    "Hockey",
    58,
    "Refreshed",
    "#0891b2",
    "H",
    "Composite hockey stick with a comfortable grip and a clean blade tape area. It feels game-ready and works well for players who want solid performance at a more affordable price.",
  ],
];

export const products = definitions.map(
  ([slug, name, sport, price, condition, accent, symbol, description], index) => ({
    id: index + 1,
    slug,
    name,
    sport,
    price,
    condition,
    accent,
    featured: index < 4,
    description,
    tags: [sport.toLowerCase(), condition.toLowerCase(), "affordable", "cleaned"],
    image: createMockProductImage({ name, sport, accent, symbol }),
    detailImage: detailImages[slug],
  }),
);

export const sports = ["All sports", ...new Set(products.map((product) => product.sport))];

export const sportSymbols = {
  "All sports": "★",
  Soccer: "⚽",
  Baseball: "⚾",
  Basketball: "🏀",
  Football: "🏈",
  Hockey: "🏒",
  Cricket: "🏏",
};
