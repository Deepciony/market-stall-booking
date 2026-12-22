import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

for (let i = 0; i < 15; i++) {
  const zone = "ABC"[Math.floor(i / 5)];
  const number = (i % 5) + 1;
  const stallNumber = `${zone}${number}`;
  await prisma.marketStall.upsert({
    where: { stallNumber },
    update: {},
    create: { stallNumber, location: `Zone ${zone} - ${number}` },
  });
}
await prisma.$disconnect();
