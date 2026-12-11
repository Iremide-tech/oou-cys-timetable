import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.class.deleteMany();
  await prisma.day.deleteMany();
  await prisma.admin.deleteMany();

  // Create admin (password: ooucys2026)
  const passwordHash = await bcrypt.hash('ooucys2026', 10);
  await prisma.admin.create({
    data: {
      username: 'admin',
      passwordHash,
    },
  });

  // Seed days and classes from the original flyer
  const daysData = [
    {
      name: 'MONDAY',
      order: 0,
      icon: '📅',
      classes: [
        { time: '8:00 AM – 9:00 AM', course: 'GST111', note: 'Virtual', location: null, order: 0 },
        { time: '9:00 AM – 10:00 AM', course: 'OOU-GES151', note: 'Virtual', location: null, order: 1 },
        { time: '10:00 AM – 12:00 PM', course: 'PHY101', note: null, location: null, order: 2 },
      ],
    },
    {
      name: 'TUESDAY',
      order: 1,
      icon: '📅',
      classes: [
        { time: '8:00 AM – 10:00 AM', course: 'COS101', note: null, location: null, order: 0 },
        { time: '10:00 AM – 12:00 PM', course: 'MTH101', note: null, location: null, order: 1 },
        { time: '1:00 PM – 3:00 PM', course: 'STA111', note: null, location: null, order: 2 },
      ],
    },
    {
      name: 'WEDNESDAY',
      order: 2,
      icon: '💻',
      classes: [
        { time: '10:00 AM – 12:00 PM', course: 'STA121', note: 'FOR THOSE THAT ARE INTERESTED', location: null, order: 0 },
      ],
    },
    {
      name: 'THURSDAY',
      order: 3,
      icon: '📢',
      classes: [
        { time: '—', course: 'No lecture listed', note: 'Practical some times. Will be updated when and where', location: null, order: 0 },
      ],
    },
    {
      name: 'FRIDAY',
      order: 4,
      icon: '🖥️',
      classes: [
        { time: '9:00 AM – 10:00 AM', course: 'OOU-CSC103', note: null, location: 'Computer Lab', order: 0 },
        { time: '10:00 AM – 12:00 PM', course: 'OOU-CSC105', note: null, location: 'Senate Chamber', order: 1 },
      ],
    },
  ];

  for (const day of daysData) {
    await prisma.day.create({
      data: {
        name: day.name,
        order: day.order,
        icon: day.icon,
        classes: {
          create: day.classes,
        },
      },
    });
  }

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });