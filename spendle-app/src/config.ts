/** Spendle #001 is this IST date. Change before launch; numbers count up from here. */
export const LAUNCH_DATE = "2026-11-22";

/** Active guessing time per round. */
export const ROUND_MS = 20_000;

export const ROUNDS_PER_GAME = 5;

export const MAX_SCORE_PER_ROUND = 1000;

/** ₹100 crore. */
export const MAX_GUESS = 1_000_000_000;

export const SHARE_URL = "tbdonline.in/spendle";

/**
 * Product sets and the IST date each one takes over the daily challenge. A daily always draws from
 * the pool live on its date, so a mid-day deploy never changes a day's five products. Endless mode
 * uses the newest pool as soon as it ships.
 */
export const POOLS: readonly { pool: number; from: string }[] = [
  { pool: 1, from: "2026-11-22" },
  { pool: 2, from: "2026-11-24" },
  { pool: 3, from: "2026-12-01" },
  { pool: 4, from: "2026-12-10" },
  { pool: 5, from: "2026-12-19" },
  { pool: 7, from: "2026-12-24" },
];

/** How many past endless games' products to avoid repeating. */
export const ENDLESS_MEMORY = 2;

/** Pool 7: household-name products curated from verified catalog records.
 * Preserve the original IDs, prices and image paths, including the earlier Endless-only pool.
 * Explicit membership means old daily games and in-progress Endless games stay unchanged.
 */
export const FAMILIAR_PRODUCT_IDS: ReadonlySet<string> = new Set([
  "maggi-masala-70g",
  "amul-butter-500g",
  "nutella-350g",
  "tata-salt-1kg",
  "nescafe-classic-90g",
  "kelloggs-corn-flakes-475g",
  "coca-cola-750ml",
  "lays-magic-masala-58g",
  "ferrero-rocher-16",
  "red-bull-250ml",
  "dairy-milk-silk-144g",
  "parle-g-gold-1kg",
  "haldirams-aloo-bhujia-420g",
  "aashirvaad-atta-5kg",
  "bournvita-500g-jar",
  "kissan-ketchup-1kg",
  "oreo-vanilla-125g",
  "bisleri-1l",
  "quaker-oats-1kg",
  "dabur-honey-500g",
  "surf-excel-easy-wash-5kg",
  "saffola-gold-1l",
  "thums-up-750ml",
  "dark-fantasy-choco-fills-230g",
  "amul-vanilla-magic-1l",
  "harpic-disinfectant-toilet-cleaner-original-1l",
  "frooti-mango-drink-1-2l",
  "bikaji-bikaneri-bhujia-200g",
  "mother-dairy-full-cream-milk-1l",
  "ariel-perfect-wash-detergent-powder-5kg",

  "dove-deeply-nourishing-250ml",
  "loreal-extraordinary-oil-100ml",
  "nivea-men-deep-impact-150ml",
  "cetaphil-gentle-cleanser-118ml",
  "dyson-airwrap-id",
  "mac-macximal-matte",
  "head-shoulders-smooth-silky-340",
  "colgate-maxfresh-150g",
  "gillette-mach3-razor",
  "neutrogena-ultra-sheer-80g",
  "dior-sauvage-edt-100ml",
  "philips-oneblade-qp2724",
  "himalaya-purifying-neem-face-wash-100ml",
  "fogg-master-oak-120ml",
  "ponds-super-light-gel-100g",
  "vaseline-deep-moisture-400ml",
  "tresemme-keratin-smooth-shampoo-580ml",
  "maybelline-fit-me-matte-poreless-foundation-128-warm-nude",
  "pantene-advanced-hair-fall-control-shampoo-650ml",
  "lakme-9-5-eyeconic-ultra-smooth-kohl-liner",

  "lv-neverfull-mm",
  "omega-speedmaster-moonwatch",
  "cartier-love-bracelet",
  "dior-saddle",
  "tissot-prx-40",
  "coach-tabby-26",
  "rayban-aviator-rb3025",
  "sony-wh-1000xm6",
  "iphone-18-pro-256",
  "airpods-pro-3",
  "apple-watch-s12-42-gps",
  "macbook-air-13-m5",
  "galaxy-s26-ultra-256",
  "bose-qc-ultra-2",
  "kindle-paperwhite-16gb",
  "pixel-11-pro-256",
  "dyson-v15-detect",
  "jbl-flip-7-black",
  "marshall-stanmore-iii",
  "adidas-samba-og-ig6170",
  "tag-carrera-chrono-cbn2011",
  "tumi-alpha-bravo-navigation",
  "jordan-air-jordan-1-retro-high-og-university-red",
  "new-balance-530-green-white",
  "titan-stellar-multifunction-10010km01",
  "montblanc-starwalker-fountain-pen-mb118845",
  "guess-allegra-shoulder-bag-espresso",
  "prada-pra17s-light-blue-polarized-rectangular",
  "rado-true-square-unisex-quartz-champagne-dial-analog-titanium-watch-r27119402",
  "mokobara-the-em-access-check-in",

  "maruti-swift-zxi-plus-mt",
  "hyundai-creta-king-ivt",
  "kia-seltos-gtx-turbo-dct",
  "mahindra-thar-roxx-ax7l",
  "toyota-innova-hycross-zxo",
  "bmw-330li-m-sport",
  "mercedes-c200",
  "worli-3bhk-lodha-adrina",
  "tata-nexon-creative-plus-ps",
  "toyota-fortuner-4x2-diesel-at",
  "honda-activa-std",
  "re-classic-350-redditch",
  "tesla-model-y-premium-rwd",
  "hero-splendor-plus-std",
  "suzuki-access-125-ride-connect",
  "tata-sierra-smart-plus",
  "godrej-horizon-3bhk",
  "kent-alps-air-purifier",
  "samsung-bottom-mount-458l-rb45dg6005b1",
  "ikea-friheten-sofa-bed-skiftebo",
]);
