import { PrismaClient } from '@prisma/client';
import seedUsers from './seed/users';
import seedCommunities from './seed/communities';
import seedPosts from './seed/posts';

const prisma = new PrismaClient();

async function main() {
  await seedUsers(prisma);
  await seedCommunities(prisma);
  await seedPosts(prisma);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });