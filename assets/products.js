/* Everything in the "Products and services" section, in the order it appears.
   To add one: copy a block, change the words, and save. The home page and the "Next" links update by themselves.

   name    what it's called
   status  a short label, e.g. "On the App Store", "Coming soon", "Consulting"
   text    one sentence
   page    where the card goes (copy product-template.html to start a new page)
   image   optional picture, e.g. "assets/my-product.jpg" (without one, the card shows the name)
*/
const PRODUCTS = [
  {
    name: "AMSON",
    status: "On the App Store",
    text: "See who is buying a stock, and why it matters.",
    page: "amson.html",
    scene: "radar"
  },
  {
    name: "Dead Room",
    status: "Coming soon",
    text: "Zombies are all around you. Shoot them to reach the next round.",
    page: "dead-room.html",
    scene: "zombies"
  },
  /* OFF FOR NOW: risk management and training.
     To bring them back, delete this line and the closing line below, then follow "Turning consulting back on" in README.md.

  {
    name: "Risk management",
    status: "Consulting",
    text: "Find what could go wrong, and put a plan behind it.",
    page: "consulting.html#risk",
    scene: "risk"
  },
  {
    name: "Training",
    status: "Consulting",
    text: "Teach your team to spot a problem early and handle it.",
    page: "consulting.html#training",
    scene: "train"
  }

  end of the part that is off */
];
