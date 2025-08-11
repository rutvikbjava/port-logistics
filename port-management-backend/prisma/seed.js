const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@port.com' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@port.com',
      password: hashedPassword,
      role: 'ADMIN',
      name: 'System Administrator'
    },
  });

  // Create sample vessels
  const vessel1 = await prisma.vessel.upsert({
    where: { imoNumber: 'IMO1234567' },
    update: {},
    create: {
      name: 'Ocean Explorer',
      imoNumber: 'IMO1234567',
      size: 'Large',
      capacity: 5000,
      status: 'SCHEDULED',
      arrival: new Date('2024-01-15T10:00:00Z'),
      departure: new Date('2024-01-18T16:00:00Z'),
      berth: 'A1',
      userId: adminUser.id
    },
  });

  const vessel2 = await prisma.vessel.upsert({
    where: { imoNumber: 'IMO7654321' },
    update: {},
    create: {
      name: 'Sea Voyager',
      imoNumber: 'IMO7654321',
      size: 'Medium',
      capacity: 3000,
      status: 'DOCKED',
      arrival: new Date('2024-01-10T08:00:00Z'),
      departure: new Date('2024-01-12T14:00:00Z'),
      berth: 'B2',
      userId: adminUser.id
    },
  });

  // Create sample cargo
  await prisma.cargo.upsert({
    where: { 
      id: 'cargo-1' // Using a fixed ID for upsert
    },
    update: {},
    create: {
      id: 'cargo-1',
      type: 'CONTAINER',
      weight: 25.5,
      destination: 'Singapore',
      status: 'LOADING',
      location: 'Yard A',
      vesselId: vessel1.id,
      userId: adminUser.id
    },
  });

  await prisma.cargo.upsert({
    where: { 
      id: 'cargo-2' // Using a fixed ID for upsert
    },
    update: {},
    create: {
      id: 'cargo-2',
      type: 'BULK',
      weight: 150.0,
      destination: 'Rotterdam',
      status: 'STORAGE',
      location: 'Yard B',
      vesselId: vessel2.id,
      userId: adminUser.id
    },
  });

  // Create yard sections
  await prisma.yardSection.upsert({
    where: { id: 'yard-a' },
    update: {},
    create: {
      id: 'yard-a',
      name: 'Yard A',
      capacity: 100,
      occupied: 25,
      status: 'AVAILABLE'
    },
  });

  await prisma.yardSection.upsert({
    where: { id: 'yard-b' },
    update: {},
    create: {
      id: 'yard-b',
      name: 'Yard B',
      capacity: 80,
      occupied: 60,
      status: 'AVAILABLE'
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });