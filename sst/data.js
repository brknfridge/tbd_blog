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

  /* 02 — Mini Crossword: a run of square grids played back to back on one clock.
     "#" = black square. Numbering is worked out from each grid, so clues are keyed
     by the number each word starts on. Every run of 2+ letters, across or down,
     needs a clue. Not used (too long for a 5-wide grid): PANKAJ, BASEBALL. */
  crossword: {
    rounds: [
      {
        grid: [
          "#N#H#",
          "NOLAN",
          "#R#R#",
          "#A#E#",
          "##ALL"
        ],
        clues: {
          across: {
            3: "Media director. Shares a name with a movie director, so every plan gets an Inception",
            4: "Subscribe to ___"
          },
          down: {
            1: "Believes they are the most important person in the DE market",
            2: "Head of performance marketing"
          }
        }
      },
      {
        grid: [
          "####R",
          "##N#E",
          "#FIZZ",
          "##T#E",
          "BLACK"
        ],
        clues: {
          across: {
            3: "___ & Go (bottle)",
            4: "Pepsi ___ (flavour)"
          },
          down: {
            1: "Ota ___, SodaStream CEO. Also the nepo intern's surname",
            2: "Amazon media buyer"
          }
        }
      },
      {
        grid: [
          "F#D#M",
          "R#E#A",
          "E#L#R",
          "SPARE",
          "H#Y#K"
        ],
        clues: {
          across: {
            4: "Subscription, Exchange and ___"
          },
          down: {
            1: "The new portfolio launch",
            2: "Product update call, in a word",
            3: "🐐"
          }
        }
      },
      {
        grid: [
          "##V##",
          "P#I##",
          "BFCM#",
          "D#K##",
          "D#Y##"
        ],
        clues: {
          across: {
            3: "Sale day: the November one"
          },
          down: {
            1: "Abhay ❤️",
            2: "Sale day: Amazon's October one"
          }
        }
      }
    ],
    meaning: "Every answer is one of ours: a teammate, a client name, a launch or a running joke."
  },

  /* 03 — Spendle: post-Black Friday prices on the SodaStream DTC stores, from the daily
     website price tracker's 3 Dec 2026 run. A fresh basket: none of these products were in the
     Black Friday round. Every price was re-checked against the live store on 4 Dec 2026.
     One basket per market, one product per category. Players pick a market; each basket is
     five rounds, max 1,000 points each. `was` is the store's compare-at price (null if none). */
  spendle: {
    secondsPerRound: 20,
    snapshot: "3 Dec 2026",
    marketOrder: ["US", "UK", "DE", "FR"],
    markets: {
      US: { name: "United States", site: "sodastream.com", currency: "USD", locale: "en-US", products: [
        { category: "Sparkling water maker", name: "FOUNTAIN™", variant: "Black · Starter Kit", price: 159.99, was: 199.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/US---SWM-bundle-images-for-ads_25322_fountain_starter.png?v=1794321581&width=640" },
        { category: "CO2", name: "Cylinder Exchange", variant: "Quick Connect · swap your empty", price: 16.99, was: null, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/CO2_pink_newlook_EN_150drinks.png?v=1769760492&width=640" },
        { category: "Flavours", name: "Pepsi® Wild Cherry & Cream 4-Pack", variant: "Drink mix · 4 × 440 ml", price: 11.28, was: 28.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/NewVis-PepsiWCC-Hero4Pack.jpg?v=1777061879&width=640" },
        { category: "Bottles", name: "Fizz & Go™ USA 250th Edition Bottle", variant: "Insulated stainless steel · 30.4 oz", price: 34.99, was: null, image: "https://cdn.shopify.com/s/files/1/2798/7364/files/image_5.jpg?v=1791322292&width=640" },
        { category: "Accessories", name: "Loop Bottle Caps Twin Pack", variant: "Pink & Blue", price: 5.99, was: 6.99, image: "https://cdn.shopify.com/s/files/1/2798/7364/products/M16_205110-1.png?v=1629891623&width=640" }
      ]},
      UK: { name: "United Kingdom", site: "sodastream.co.uk", currency: "GBP", locale: "en-GB", products: [
        { category: "Sparkling water maker", name: "ULTIMATE MULTI-DRINK™", variant: "Black · Extra Bundle", price: 159.99, was: 216.96, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/261023_UK_Ultimate_bundle_-_full_images_26769_EXTRA_86052456-d0f0-4a2e-931f-984fddbd3693.jpg?v=1794224705&width=640" },
        { category: "CO2", name: "Gas Exchange", variant: "Quick Connect · swap your empty", price: 12.99, was: null, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/CO2_pink_newlook_EN_60L_081eaf50-5786-455f-9ebe-4d1cfa8678d5.png?v=1767030136&width=640" },
        { category: "Flavours", name: "Pepsi MAX® Syrup 6-Pack", variant: "Sugar free · 6 × 440 ml", price: 31.45, was: 41.94, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/MRHI-6pack.png?v=1772741982&width=640" },
        { category: "Bottles", name: "Fizz & Go® Easy Mix Bottle", variant: "Mint · 710 ml", price: 24.99, was: 34.99, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/260122_UK_Fizz___Go_Easy_Mix_Brief_22723_no_cluster10-20260129-151357.jpg?v=1769946950&width=640" },
        { category: "Accessories", name: "Ultimate Multi-Drink™ Water Tank", variant: "", price: 11.99, was: null, image: "https://cdn.shopify.com/s/files/1/0026/0594/0799/files/BFFwatertank_img01.png?v=1779210915&width=640" }
      ]},
      DE: { name: "Germany", site: "sodastream.de", currency: "EUR", locale: "de-DE", products: [
        { category: "Sparkling water maker", name: "TERRA®", variant: "Black · Aktionspack", price: 79.99, was: 89.99, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/260421_DEAT---SWM-Bundles_New-Vis_17672__TERRA_HYDRATION.png?v=1777893488&width=640" },
        { category: "CO2", name: "CO2 Exchange Cylinder", variant: "CO2-Tauschzylinder · Quick Connect", price: 7.99, was: null, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/CO2_pink_newlook_DE.png?v=1766760433&width=640" },
        { category: "Flavours", name: "Crafted Cocktail Mixers 3-Pack", variant: "Alkoholfrei · 3 × 330 ml", price: 15.99, was: 17.97, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/DE-resize-images-for-crafted-mixers_11655_trio-20240916-092314.png?v=1726482666&width=640" },
        { category: "Bottles", name: "DUO Thermic Metal Bottle", variant: "Metallflasche · 0.8 L", price: 9.99, was: 29.99, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/files/CH-resize-Duo-metal-bottle-measurements_10967_Artboard-1-20240704-070519.png?v=1720088160&width=640" },
        { category: "Accessories", name: "Bottle Drying Rack", variant: "Flaschenabtropfhalter · black", price: 29.99, was: null, image: "https://cdn.shopify.com/s/files/1/0288/8866/2095/products/IMG_3441_1.jpg?v=1670243018&width=640" }
      ]},
      FR: { name: "France", site: "sodastream.fr", currency: "EUR", locale: "fr-FR", products: [
        { category: "Sparkling water maker", name: "ENSO®", variant: "Black · Pack découverte", price: 129.99, was: 189.99, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/FR-Creating-new-machine-bundle-images_22585_ENSO_Black_Promo.png?v=1776687041&width=640" },
        { category: "CO2", name: "CO2 Exchange", variant: "Échange de CO2 · Quick Connect", price: 13.99, was: null, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/CO2_pink_newlook_FR_58f76a75-6afb-433c-ae0f-0600aa25fb18.png?v=1784467317&width=640" },
        { category: "Flavours", name: "Pepsi Syrup 6-Pack", variant: "Sirop Pepsi · 6 × 440 ml", price: 25.99, was: 35.99, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/6-pack_pepsi_sucres_17567_1.jpg?v=1774874055&width=640" },
        { category: "Bottles", name: "DUO Glass Carafe 3-Pack", variant: "Carafes en verre · 3 × 1 L", price: 42.99, was: null, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/Duox3.png?v=1775117222&width=640" },
        { category: "Accessories", name: "Cleaning Tablets", variant: "Tablettes de nettoyage", price: 7.99, was: null, image: "https://cdn.shopify.com/s/files/1/0264/8539/1431/files/Cleaning_Tablets.png?v=1796292984&width=640" }
      ]}
    },
    meaning: "Every price is what the store charged on 3 December, the week after Black Friday, from the team's daily price tracker. Some deals stuck around; some didn't. Pick the market you know best, then try the others."
  }
};
