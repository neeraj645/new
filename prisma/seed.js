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

const collectionData = [
  {
    name: "Shirts",
    image: "https://ik.imagekit.io/palame/collection/shirts.png",
    description: "Elegant shirts for everyday and occasion wear",
    status: true,
  },
  {
    name: "Pants",
    image: "https://ik.imagekit.io/palame/collection/pants.png",
    description: "Comfortable and stylish pants",
    status: true,
  },
  {
    name: "Shorts",
    image: "https://ik.imagekit.io/palame/collection/shorts.png",
    description: "Casual shorts designed for comfort",
    status: true,
  },
  {
    name: "Lehnga",
    image: "https://ik.imagekit.io/palame/collection/lehnga.png",
    description: "Traditional lehngas for celebrations",
    status: true,
  },
];

const productData = [
  {
    name: "Classic Cotton Shirt",
    description: "A breathable cotton shirt with a clean, timeless fit.",
    thumbnail: "https://ik.imagekit.io/palame/product/cotton-shirt-thumb.jpg",
    images: [
      "https://ik.imagekit.io/palame/product/cotton-shirt-front.jpg",
      "https://ik.imagekit.io/palame/product/cotton-shirt-back.jpg",
    ],
    review: { average: 4.5, count: 24 },
    price: { actual: 1499, offer: 1199 },
    sizes: [
      { size: "S", stock: 8 },
      { size: "M", stock: 12 },
      { size: "L", stock: 10 },
      { size: "XL", stock: 6 },
    ],
    details: { color: "White", fit: "Regular", sleeve: "Full sleeve" },
    collectionName: "Shirts",
    fabricName: "Cotton",
  },
  {
    name: "Organza Silk Lehnga",
    description: "A graceful organza silk lehnga with a premium drape.",
    thumbnail: "https://ik.imagekit.io/palame/product/organza-lehnga-thumb.jpg",
    images: [
      "https://ik.imagekit.io/palame/product/organza-lehnga-front.jpg",
      "https://ik.imagekit.io/palame/product/organza-lehnga-detail.jpg",
    ],
    review: { average: 4.8, count: 41 },
    price: { actual: 8999, offer: 6999 },
    sizes: [
      { size: "S", stock: 4 },
      { size: "M", stock: 7 },
      { size: "L", stock: 5 },
    ],
    details: { color: "Rose Pink", occasion: "Wedding", work: "Embroidered" },
    collectionName: "Lehnga",
    fabricName: "Organza Silk",
  },
  {
    name: "Cupro Straight Pants",
    description: "Smooth cupro pants with an elegant straight silhouette.",
    thumbnail: "https://ik.imagekit.io/palame/product/cupro-pants-thumb.jpg",
    images: [
      "https://ik.imagekit.io/palame/product/cupro-pants-front.jpg",
    ],
    review: { average: 4.3, count: 18 },
    price: { actual: 2199, offer: 1799 },
    sizes: [
      { size: "S", stock: 6 },
      { size: "M", stock: 9 },
      { size: "L", stock: 8 },
      { size: "XL", stock: 4 },
    ],
    details: { color: "Black", fit: "Straight", closure: "Zipper" },
    collectionName: "Pants",
    fabricName: "Cupro",
  },
  {
    name: "Wool Blend Shorts",
    description: "Comfortable wool-blend shorts for cool weather styling.",
    thumbnail: "https://ik.imagekit.io/palame/product/wool-shorts-thumb.jpg",
    images: [
      "https://ik.imagekit.io/palame/product/wool-shorts-front.jpg",
    ],
    review: { average: 4.1, count: 12 },
    price: { actual: 1299, offer: 999 },
    sizes: [
      { size: "M", stock: 10 },
      { size: "L", stock: 11 },
      { size: "XL", stock: 7 },
    ],
    details: { color: "Grey", fit: "Relaxed", season: "Winter" },
    collectionName: "Shorts",
    fabricName: "Wool",
  },
];

async function main() {
  console.log("--- Seeding Fabric data ---");
  const seededFabrics = {};
  for (const fabric of fabricData) {
    const existing = await prisma.fabric.findFirst({ where: { name: fabric.name } });
    let seededFabric;
    if (!existing) {
      seededFabric = await prisma.fabric.create({ data: fabric });
      console.log(`Created Fabric: ${seededFabric.name} (ID: ${seededFabric.id})`);
    } else {
      seededFabric = await prisma.fabric.update({
        where: { id: existing.id },
        data: fabric,
      });
      console.log(`Updated Fabric: ${seededFabric.name} (ID: ${seededFabric.id})`);
    }
    seededFabrics[seededFabric.name] = seededFabric;
  }

  console.log("\n--- Seeding Collection data ---");
  const seededCollections = {};
  for (const collection of collectionData) {
    const existing = await prisma.collection.findFirst({
      where: { name: collection.name },
    });
    let seededCollection;
    if (!existing) {
      seededCollection = await prisma.collection.create({ data: collection });
      console.log(`Created Collection: ${seededCollection.name} (ID: ${seededCollection.id})`);
    } else {
      seededCollection = await prisma.collection.update({
        where: { id: existing.id },
        data: collection,
      });
      console.log(`Updated Collection: ${seededCollection.name} (ID: ${seededCollection.id})`);
    }
    seededCollections[seededCollection.name] = seededCollection;
  }

  console.log("\n--- Seeding Product data ---");
  for (const product of productData) {
    const {
      collectionName,
      fabricName,
      ...productFields
    } = product;
    const collection = seededCollections[collectionName];
    const fabric = seededFabrics[fabricName];
    if (!collection || !fabric) {
      console.log(`Skipped Product "${product.name}" because references were missing.`);
      continue;
    }

    const existing = await prisma.product.findFirst({
      where: { name: product.name },
    });
    const data = {
      ...productFields,
      collectionId: collection.id,
      fabricId: fabric.id,
      status: true,
    };

    if (!existing) {
      const created = await prisma.product.create({ data });
      console.log(`Created Product: ${created.name} (ID: ${created.id})`);
    } else {
      const updated = await prisma.product.update({
        where: { id: existing.id },
        data,
      });
      console.log(`Updated Product: ${updated.name} (ID: ${updated.id})`);
    }
  }

  console.log("\n--- Seeding FAQ data ---");
  const existingFaqCount = await prisma.faq.count();
  if (existingFaqCount === 0) {
    for (let i = 0; i < faqData.length; i++) {
      const created = await prisma.faq.create({ data: faqData[i] });
      console.log(`Created FAQ ${i + 1} (ID: ${created.id})`);
    }
  } else {
    console.log(`FAQs already exist (${existingFaqCount}). Skipping.`);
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
