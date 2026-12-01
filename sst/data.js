/* SST — game content. This is the ONE file to edit when customising the games.
 *
 * Everything here ships to the browser, so anyone who opens the page source can
 * read the answers. Fine for a dinner game; do not put anything confidential here.
 *
 * Changing an answer, grid or product list automatically resets everyone's saved
 * result for that game (results are keyed on the content).
 * Add ?reset to a game URL to clear your own saved result while testing.
 */
window.SST_DATA = {
  team: "SST",
  occasion: "Team dinner",

  /* 01 — Wordle: one five-letter word, same for everyone. Any 5-letter guess is accepted. */
  wordle: {
    answer: "SCOPE",
    hint: "",                     // optional one-liner shown under the title, e.g. "It's on every SOW"
    reveal: "No creep allowed.",  // optional line shown after the word on the result sheet
    meaning: "Sample word. Swap in a word from the case: a codename, a market, a running joke."
  },

  /* 02 — Mini Crossword: square grid, "#" = black square. Numbering is worked out
     from the grid, so clues are keyed by the number each word starts on. */
  crossword: {
    grid: [
      "#PAW#",
      "MERIT",
      "EAGER",
      "TRULY",
      "#LED#"
    ],
    clues: {
      across: {
        1: "Cat's foot",
        4: "Worth that earns the promotion",
        6: "Keen, like an analyst on day one",
        7: "Yours ___ (letter sign-off)",
        8: "Ran the workstream"
      },
      down: {
        1: "Oyster's prize",
        2: "Debate the so-what",
        3: "Use, as power",
        4: "Caught up with the client",
        5: "Give it a go"
      }
    },
    meaning: "Sample grid. Every answer can become a case in-joke, a client term or a teammate."
  },

  /* 03 — Spendle: Black Friday prices on the SodaStream DTC stores, from the daily
     website price tracker's 28 Nov 2026 snapshot (closest run to Black Friday; no run on the 27th).
     One basket per market, one product per category. Players pick a market; each basket is
     five rounds, max 1,000 points each. `was` is the store's compare-at price (null if none). */
  spendle: {
    secondsPerRound: 20,
    snapshot: "28 Nov 2026",
    marketOrder: ["US", "UK", "DE", "FR"],
    markets: {
      US: { name: "United States", site: "sodastream.com", currency: "USD", locale: "en-US", products: [
        { category: "Sparkling water maker", name: "FRESH PLUS", variant: "Black · Starter Kit", price: 89.99, was: 129.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/261110_US_Fresh-Plus-Bundle-Pictures_27832_starter_kit.png?v=1794395482&width=640" },
        { category: "CO2", name: "Spare Cylinder", variant: "Quick Connect CO2 cylinder", price: 24.99, was: 31.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/CO2_pink_newlook_EN_150drinks_a8acd1b0-0193-4524-9d2a-0090d4848ef8.png?v=1767030384&width=640" },
        { category: "Flavours", name: "Zero Sugar Favorite 4-Pack", variant: "Pepsi drink mix bundle", price: 11.96, was: 31.96, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/US-bundleimages_20772_zerosugar4pack.jpg?v=1795704920&width=640" },
        { category: "Bottles", name: "Fresh™ Sparkling Water Bottle Twin Pack", variant: "Black · 2 × 1 L", price: 14.99, was: 24.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/SST_VDL_bottle_twin_pack_black_DTC.jpg?v=1792064831&width=640" },
        { category: "Accessories", name: "Mixology Kit & Cocktail Recipe Book", variant: "Bundle · final sale", price: 22.50, was: 44.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/US-mixologykitresizemainimage_12417-20231116-091256.jpg?v=1700233019&width=640" }
      ]},
      UK: { name: "United Kingdom", site: "sodastream.co.uk", currency: "GBP", locale: "en-GB", products: [
        { category: "Sparkling water maker", name: "ART", variant: "Black · Starter Bundle", price: 74.99, was: 139.99, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/UK---SWM-bundle-images-for-ads_25323_art_black_starter_f4a3404b-eff0-4ce7-b7e4-c9a78f8b42ae.png?v=1795344467&width=640" },
        { category: "CO2", name: "Spare Cylinder", variant: "Quick Connect cylinder", price: 22.99, was: null, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/CO2_pink_newlook_EN_60L_567fa58c-6f79-469d-bca2-702e6116b3ad.png?v=1767030148&width=640" },
        { category: "Flavours", name: "Lipton Ice Tea Lemon Syrup 6-Pack", variant: "6 × 440 ml", price: 30.99, was: 41.94, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/MRHI-6pack_0110ac2e-abba-43e6-9923-16a35e306f07.png?v=1778549231&width=640" },
        { category: "Bottles", name: "Fizz & Go® Insulated Bottle Twin Pack", variant: "Black & Papaya · 2 × 0.9 L", price: 54.99, was: 59.99, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/fizz_goPapaya_Black1.png?v=1788089828&width=640" },
        { category: "Accessories", name: "Wooden Handle Bottle Brush", variant: "", price: 14.99, was: null, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/Sodastream-RONENMANGAN-0364_1.png?v=1716890507&width=640" }
      ]},
      DE: { name: "Germany", site: "sodastream.de", currency: "EUR", locale: "de-DE", products: [
        { category: "Sparkling water maker", name: "FRESH PLUS", variant: "Black · Standard Pack", price: 89.99, was: 109.99, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/FRESHP_1.png?v=1787750547&width=640" },
        { category: "CO2", name: "Quick Connect Spare Cylinder + Glass Bottle", variant: "Reservezylinder + 1 Glasflasche", price: 29.99, was: 39.99, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/DE_Duo_CQC.png?v=1766759678&width=640" },
        { category: "Flavours", name: "Pepsi Zero Sugar Syrup 6-Pack", variant: "Pepsi Zero Zucker Sirup · 6 × 440 ml", price: 29.94, was: 35.94, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/260316_Change-images-size-and-background_17450__Pepsi-Zero-Zucke.png?v=1773663425&width=640" },
        { category: "Bottles", name: "fizz & go Stainless Steel Bottle 3-Pack", variant: "Storm, Mint, Sand · 3 × 0.9 L", price: 67.48, was: 89.97, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/AT__Create_bundle_image_for_3-pack_of_fizz_go_20291-20261115-105712.png?v=1795436544&width=640" },
        { category: "Accessories", name: "Bottle Brush", variant: "Flaschenbürste", price: 11.99, was: 13.99, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/products/Sodastream-RONENMANGAN-0364.png?v=1670443424&width=640" }
      ]},
      FR: { name: "France", site: "sodastream.fr", currency: "EUR", locale: "fr-FR", products: [
        { category: "Sparkling water maker", name: "ULTIMATE MULTI-DRINK™", variant: "Black · Pack maxi", price: 189.99, was: 269.99, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/260916_FR_2_packshot_for_MULTI_DRINK_Multi-drink_Noire_pack_maxi_04e12703-6671-4232-9dd5-adb435c01e4e.jpg?v=1790059827&width=640" },
        { category: "CO2", name: "Spare CO2 Cylinder", variant: "Recharge supplémentaire · Quick Connect", price: 32.99, was: null, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/CO2_pink_newlook_FR_55e9a789-9c5a-4443-b7e7-777f78fc6649.png?v=1767021539&width=640" },
        { category: "Flavours", name: "Flavour Discovery Pack", variant: "Pack découverte Sodastream", price: 16.99, was: 22.99, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/260423_FR---2-new-flavor-bundles-_4-packs__177783.png?v=1777560777&width=640" },
        { category: "Bottles", name: "Fizz & Go Bottle 2-Pack", variant: "Gourde lot de 2 · cool bleue", price: 34.99, was: 44.99, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/260729_FR---5-new-access-PDPs-_packshot-required__18917_2_fizz_go_storm.png?v=1790511938&width=640" },
        { category: "Accessories", name: "Insulated Carry Sleeve", variant: "Housse isotherme de transport", price: 9.99, was: null, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/products/housse-isotherme-de-transport.png?v=1671536487&width=640" }
      ]}
    },
    meaning: "Every price is what the store charged on the Black Friday weekend, from the team's daily price tracker. Pick the market you know best, then try the others."
  }
};
