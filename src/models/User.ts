import prisma from '../lib/database';

export async function createUser(username: string, email: string, passwordHash: string) {
  return await prisma.user.create({
    data: {
      username,
      email,
      passwordHash
    }
  });
}

export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: {
      email
    }
  });
}

export async function findUserById(id: number) {
  return await prisma.user.findUnique({
    where: {
      id
    }
  });
}
