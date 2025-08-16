import { seedDatabase } from '../utils/seeding';

export const runSeeding = async () => {
  await seedDatabase();
};