/* =============================================
   STACKD Burgers — data.js
   All menu items and reviews live here.

   HOW TO ADD YOUR OWN IMAGES:
   ─────────────────────────────────────────────
   1. Put your image files inside the /images/ folder
      (alongside index.html)

   2. For menu items:
      Set  image: "images/your-photo.jpg"
      The emoji field is used as a fallback if no image is provided.

   3. For reviewer avatars:
      Set  avatarImg: "images/reviewer-name.jpg"
      The avatar emoji is used as a fallback.
   ─────────────────────────────────────────────
   ============================================= */

const menuItems = [
  {
    id: 1,
    name: "The Classic Stack",
    desc: "Double smash patty, American cheese, diced onions, pickles, mustard & ketchup on a brioche bun.",
    price: 185,
    rating: 4.9,
    reviews: 312,
    image: "images/pic1.jpg",
    badge: "classic",
    badgeLabel: "Bestseller",
    category: "classic"
  },
  {
    id: 2,
    name: "Inferno Smash",
    desc: "Jalapeño-spiced patty, pepper jack cheese, sriracha mayo, crispy jalapeños, and ghost chili drizzle.",
    price: 215,
    rating: 4.8,
    reviews: 198,
    image: "images/pic2.jpg",
    badge: "hot",
    badgeLabel: "🔥 Spicy",
    category: "spicy"
  },
  {
    id: 3,
    name: "The Truffle Daddy",
    desc: "Wagyu smash patty, brie cheese, caramelized onions, truffle aioli, arugula on a brioche bun.",
    price: 320,
    rating: 4.9,
    reviews: 145,
    image: "images/pic3.jpg",
    badge: "deal",
    badgeLabel: "Premium",
    category: "special"
  },
  {
    id: 4,
    name: "BBQ Bacon Crunch",
    desc: "Smash patty, crispy bacon, cheddar, onion rings, smoky BBQ sauce, and house pickles.",
    price: 245,
    rating: 4.7,
    reviews: 267,
    image: "images/pic4.jpg",
    badge: "hot",
    badgeLabel: "Fan Fav",
    category: "classic"
  },
  {
    id: 5,
    name: "Mushroom Swiss",
    desc: "Smash patty, sautéed mushrooms, Swiss cheese, garlic herb aioli on a toasted bun.",
    price: 225,
    rating: 4.8,
    reviews: 89,
    image: "images/pic5.jpg",
    badge: "new",
    badgeLabel: "New",
    category: "special"
  },
  {
    id: 6,
    name: "The Veggie Titan",
    desc: "Plant-based patty, vegan cheese, roasted red peppers, avocado, and sun-dried tomato pesto.",
    price: 210,
    rating: 4.6,
    reviews: 74,
    image: "images/pic6.jpg",
    badge: "new",
    badgeLabel: "🌿 Veggie",
    category: "veggie"
  },
  {
    id: 7,
    name: "Lava Cheese Bomb",
    desc: "Triple cheese, smash patty, molten cheddar sauce poured tableside. Messy. Worth it.",
    price: 275,
    rating: 5.0,
    reviews: 410,
    image: "images/pic7.jpg",
    badge: "hot",
    badgeLabel: "🔥 Fan Fav",
    category: "special"
  },
  {
    id: 8,
    name: "Green Fury",
    desc: "Spicy plant-based patty, habanero sauce, avocado, pickled cabbage, vegan chipotle mayo.",
    price: 230,
    rating: 4.7,
    reviews: 52,
    image: "images/pic8.jpg",
    badge: "hot",
    badgeLabel: "🌶 Spicy",
    category: "veggie"
  }
];

/* ─────────────────────────────────────────────
   REVIEWS
   ─────────────────────────────────────────────
   avatarImg: path to a real photo, e.g. "images/marco.jpg"
   Leave avatarImg as "" to use the emoji avatar instead.
   ───────────────────────────────────────────── */
const reviews = [
  {
    name: "Marco Reyes",
    handle: "@marcoeats",
    avatar: "👨🏽",
    avatarImg: "",   /* e.g. "images/marco.jpg" */
    avatarBg: "#FFE4CC",
    rating: 5,
    text: "Genuinely the best smash burger in QC. The Lava Cheese Bomb made me emotional. I ordered it twice in one sitting. No regrets whatsoever.",
    burger: "Lava Cheese Bomb",
    date: "2 days ago"
  },
  {
    name: "Bea Santos",
    handle: "@beasantos_ph",
    avatar: "👩🏻",
    avatarImg: "",
    avatarBg: "#FFD6D6",
    rating: 5,
    text: "I dragged my whole family here and now they won't stop talking about the Truffle Daddy. My dad said it's better than steak. High praise from a steak guy.",
    burger: "The Truffle Daddy",
    date: "4 days ago"
  },
  {
    name: "Jake Villanueva",
    handle: "@jakev_food",
    avatar: "🧔🏽",
    avatarImg: "",
    avatarBg: "#D6EDFF",
    rating: 5,
    text: "The Inferno Smash nearly sent me to another dimension. I cried, sweated, finished the whole thing. 10/10 would destroy myself again.",
    burger: "Inferno Smash",
    date: "1 week ago"
  },
  {
    name: "Karla Mendoza",
    handle: "@karmends",
    avatar: "👩🏽",
    avatarImg: "",
    avatarBg: "#D6FFE0",
    rating: 4,
    text: "As a vegetarian I always feel like an afterthought at burger places. Not here. The Veggie Titan had more flavour than most beef burgers I've tasted.",
    burger: "Veggie Titan",
    date: "1 week ago"
  },
  {
    name: "Paolo Cruz",
    handle: "@paolocruzph",
    avatar: "👱🏻‍♂️",
    avatarImg: "",
    avatarBg: "#F0D6FF",
    rating: 5,
    text: "Delivery was 25 minutes and it was still hot and fresh. The BBQ Bacon Crunch hits every single flavour note. Sweet, smoky, crunchy. Obsessed.",
    burger: "BBQ Bacon Crunch",
    date: "2 weeks ago"
  },
  {
    name: "Rina Lim",
    handle: "@rinalim_ig",
    avatar: "👩",
    avatarImg: "",
    avatarBg: "#FFF3CC",
    rating: 5,
    text: "The Classic Stack is deceptively simple — that's the genius. Perfect beef-to-cheese-to-pickle ratio. It sets the standard. Everything else is judged by this.",
    burger: "The Classic Stack",
    date: "2 weeks ago"
  }
];
