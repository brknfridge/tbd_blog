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

  /* 03 — Spendle: five products, guess the price in rupees. Max 1,000 points each.
     Sample prices are the verified figures from tbdonline.in/spendle (Nov 2026). */
  spendle: {
    secondsPerRound: 20,
    products: [
      { brand: "Thums Up", name: "Soft Drink", variant: "750 ml bottle", price: 40, image: "/spendle/products/thums-up-750ml.webp" },
      { brand: "Daawat", name: "Super Basmati Rice", variant: "5 kg bag", price: 1049, image: "/spendle/products/daawat-super-basmati-5kg.webp" },
      { brand: "Dior", name: "Sauvage Eau de Toilette", variant: "100 ml", price: 12400, image: "/spendle/products/dior-sauvage-edt-100ml.webp" },
      { brand: "Apple", name: "AirPods Pro 3", variant: "With USB-C case", price: 27900, image: "/spendle/products/airpods-pro-3.webp" },
      { brand: "BMW", name: "X1 sDrive18i M Sport", variant: "Ex-showroom Delhi", price: 5290000, image: "/spendle/products/bmw-x1-sdrive18i-m-sport.webp" }
    ],
    meaning: "Sample basket. Swap in things the team knows: the client's products, the office canteen, the offsite."
  }
};
