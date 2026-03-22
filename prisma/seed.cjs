require("dotenv/config");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding...");

  await prisma.product.create({
    data: {
      title: "Figma Dashboard UI Kit",
      author: "Eve",
      price: 29,
      description: "A modern dashboard UI kit for Figma",
      thumbnail: "https://example.com/thumb.png",
    },
  });

  console.log(" Done.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
