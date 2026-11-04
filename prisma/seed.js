import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const fabricData = [
  {
    name: "Cotton",
    image: "https://ik.imagekit.io/palame/fabric/cotton.png",
    description: "Soft, breathable, and versatile, perfect for everyday wear",
    status: true,
  },
  {
    name: "Organza Silk",
    image: "https://ik.imagekit.io/palame/fabric/organza-silk.png",
    description: "A sheer, lightweight silk that adds elegance to any outfit",
    status: true,
  },
  {
    name: "Cupro",
    image: "https://ik.imagekit.io/palame/fabric/cupro.png",
    description: "A regenerated cellulose fabric made from cotton waste, offering a silky feel and luxurious drape",
    status: true,
  },
  {
    name: "Wool",
    image: "https://ik.imagekit.io/palame/fabric/wool.png",
    description: "A natural, renewable fiber that provides warmth and comfort",
    status: true,
  },
];

const faqData = Array.from({ length: 6 }, () => ({
  question: "What's the best thing about Switzerland?",
  answer: "I don't know, but the flag is a big plus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.",
  status: true,
}));

async function main() {
  console.log("--- Seeding Fabric data ---");
  for (const fabric of fabricData) {
    const existing = await prisma.fabric.findFirst({ where: { name: fabric.name } });
    if (!existing) {
      const created = await prisma.fabric.create({ data: fabric });
      console.log(`Created Fabric: ${created.name} (ID: ${created.id})`);
    } else {
      console.log(`Fabric "${fabric.name}" already exists. Skipping.`);
    }
  }

  console.log("\n--- Seeding FAQ data ---");
  for (let i = 0; i < faqData.length; i++) {
    const created = await prisma.faq.create({ data: faqData[i] });
    console.log(`Created FAQ ${i + 1} (ID: ${created.id})`);
  }

  console.log("\nSeeding completed successfully.");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
