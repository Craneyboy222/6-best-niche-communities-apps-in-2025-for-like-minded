import { PrismaClient } from '@prisma/client';

export default async function seedPosts(prisma: PrismaClient) {
  await prisma.post.createMany({
    data: [
      { communityId: 1, authorId: 1, title: 'Welcome to TechTalk', content: 'This is the first post in TechTalk community!' },
      { communityId: 2, authorId: 2, title: 'Welcome to HealthHub', content: 'This is the first post in HealthHub community!' }
    ],
    skipDuplicates: true
  });
}