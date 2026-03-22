import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.product.deleteMany();

  await prisma.product.createMany({
    data: [
      {
        title: "Minimal Dashboard Kit",
        author: "Alice",
        price: 12,
        description: "A clean dashboard UI kit with components, charts, and layouts."
      },
      {
        title: "E-commerce UI Pack",
        author: "Bob",
        price: 18,
        description: "Storefront components, product cards, checkout screens, and more."
      },
      {
        title: "Social App Templates",
        author: "Carol",
        price: 9,
        description: "Feed, profile, chat, and onboarding screens for social apps."
      },
      {
        title: "Landing Page Bundle",
        author: "Dave",
        price: 15,
        description: "High-converting landing page sections with modern typography."
      },
      {
        title: "Icon Set - 200+ icons",
        author: "Emma",
        price: 6,
        description: "A consistent icon pack with 200+ icons in multiple styles."
      },
      {
        title: "Mobile App Components",
        author: "Frank",
        price: 20,
        description: "Reusable mobile UI components built with auto-layout."
      }
    ]
  });

  console.log("Database seeded ");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });