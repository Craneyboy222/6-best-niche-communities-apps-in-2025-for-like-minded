import { PrismaClient } from '@prisma/client';

export default async function seedCommunities(prisma: PrismaClient) {
  await prisma.community.createMany({
    data: [
      { name: 'TechTalk', description: 'A community for tech enthusiasts', createdBy: 1 },
      { name: 'HealthHub', description: 'A community for health and wellness', createdBy: 2 }
    ],
    skipDuplicates: true
  });
}