/* Everything in the "Products and services" section, in the order it appears.
   To add one: copy a block, change the words, and save. The home page and the "Next" links update by themselves.

   name    what it's called
   status  a short label, e.g. "On the App Store", "Coming soon"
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
    name: "Zomgloom",
    status: "Coming soon",
    text: "Zombies are all around you. Shoot them to reach the next round.",
    page: "dead-room.html",
    scene: "zombies"
  },
  {
    name: "Consulting",
    status: "GCC, USA and online",
    text: "Risk management, business continuity and training.",
    page: "consulting.html",
    scene: "curve"
  }
];
