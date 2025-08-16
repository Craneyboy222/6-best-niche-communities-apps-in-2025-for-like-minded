import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with 6 Best Niche Communities Apps in 2025 for Like-minded", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
