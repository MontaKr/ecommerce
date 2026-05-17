import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { products } from "./schema";
import dotenv from "dotenv";

dotenv.config();

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

const nikeProducts = [
  {
    name: "Nike Air Max 90",
    description:
      "The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details. Classic colors celebrate the first Air Max 90.",
    price: "130.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/wzitsrb4oucx3mza5qhp/AIR+MAX+90.png",
    category: "Shoes",
    stock: 25,
  },
  {
    name: "Nike Air Force 1 '07",
    description:
      "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best: durably stitched overlays, clean finishes and the perfect amount of flash.",
    price: "115.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png",
    category: "Shoes",
    stock: 50,
  },
  {
    name: "Nike Dunk Low Retro",
    description:
      "Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and original team colors.",
    price: "115.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1bcbca4-e853-4df7-b612-14e0069a7590/NIKE+DUNK+LOW+RETRO.png",
    category: "Shoes",
    stock: 30,
  },
  {
    name: "Nike Sportswear Tech Fleece Hoodie",
    description:
      "Engineered for lightweight warmth without the bulk, this hoodie uses Tech Fleece fabric for a sleek, modern look.",
    price: "130.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/c1a3e128-e498-4a1c-b30e-a5ae9e12e3c0/M+NK+TCH+FLC+FZ+HDY.png",
    category: "Clothing",
    stock: 40,
  },
  {
    name: "Nike Air Zoom Pegasus 41",
    description:
      "A responsive satisfying satisfying satisfying ride for any run. The Pegasus 41 features ReactX foam and a Zoom Air unit for a smooth, springy feel.",
    price: "140.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a0a0a0a0-0000-0000-0000-000000000005/air-zoom-pegasus-41.png",
    category: "Shoes",
    stock: 35,
  },
  {
    name: "Nike Sportswear Club Fleece Joggers",
    description:
      "The Nike Sportswear Club Fleece Joggers combine a classic look with the soft comfort of fleece for an elevated everyday style.",
    price: "60.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a0a0a0a0-0000-0000-0000-000000000006/sportswear-club-fleece-joggers.png",
    category: "Clothing",
    stock: 60,
  },
  {
    name: "Nike Brasilia 9.5 Training Backpack",
    description:
      "The Nike Brasilia Backpack is built to last with durable, water-resistant fabric and plenty of pockets to keep your gear organized.",
    price: "45.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a0a0a0a0-0000-0000-0000-000000000007/brasilia-training-backpack.png",
    category: "Accessories",
    stock: 45,
  },
  {
    name: "Nike Revolution 7",
    description:
      "The Nike Revolution 7 is a lightweight, cushioned running shoe designed for everyday comfort and support on your daily runs.",
    price: "75.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a0a0a0a0-0000-0000-0000-000000000008/revolution-7.png",
    category: "Shoes",
    stock: 55,
  },
];

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing products
  await db.delete(products);

  // Insert Nike products
  await db.insert(products).values(nikeProducts);

  console.log(`✅ Seeded ${nikeProducts.length} Nike products`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
