import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  let user = await prisma.user.findUnique({ where: { id: '1' } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        id: '1',
        email: 'mock@example.com',
        password: 'password',
        name: 'Alex Johnson'
      }
    });
    console.log('Created missing user 1!');
  } else {
    console.log('User 1 already exists.');
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
