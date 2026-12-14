/**
 * Bootstrap script to create the initial owner account.
 * Reads OWNER_EMAIL and OWNER_PASSWORD from environment variables.
 * Run after database migration: npm run bootstrap-owner
 */
require('dotenv').config();
const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function bootstrapOwner() {
  const email = process.env.OWNER_EMAIL;
  const password = process.env.OWNER_PASSWORD;

  if (!email || !password) {
    console.error('ERROR: OWNER_EMAIL and OWNER_PASSWORD environment variables are required.');
    console.error('Set them before running: OWNER_EMAIL=... OWNER_PASSWORD=... npm run bootstrap-owner');
    process.exit(1);
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    if (existing.role === 'owner') {
      console.log('Owner account already exists for ' + email);
    } else {
      await prisma.user.update({
        where: { email },
        data: { role: 'owner', passwordHash: await bcrypt.hash(password, 12) }
      });
      console.log('Existing user promoted to owner: ' + email);
    }
  } else {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.create({
      data: { email, passwordHash, role: 'owner' }
    });
    console.log('Owner account created: ' + email);
  }
}

bootstrapOwner()
  .catch((err) => {
    console.error('Bootstrap failed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
