import { PrismaClient } from '@prisma/client';

export default async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { username: 'john_doe', email: 'john@example.com', passwordHash: 'hashed_password_1' },
      { username: 'jane_doe', email: 'jane@example.com', passwordHash: 'hashed_password_2' }
    ],
    skipDuplicates: true
  });
}