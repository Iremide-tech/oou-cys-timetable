import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    const days = await prisma.day.findMany({
      include: { classes: { orderBy: { order: 'asc' } } },
      orderBy: { order: 'asc' },
    });
    return NextResponse.json(days);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    // body should be array of days with classes
    // We replace the whole timetable for simplicity

    await prisma.$transaction(async (tx) => {
      // Delete all existing
      await tx.class.deleteMany();
      await tx.day.deleteMany();

      // Recreate
      for (const day of body) {
        await tx.day.create({
          data: {
            name: day.name,
            order: day.order,
            icon: day.icon || '📅',
            classes: {
              create: (day.classes || []).map((cls: any, idx: number) => ({
                time: cls.time || '',
                course: cls.course || '',
                note: cls.note || null,
                location: cls.location || null,
                order: cls.order ?? idx,
              })),
            },
          },
        });
      }
    });

    const updated = await prisma.day.findMany({
      include: { classes: { orderBy: { order: 'asc' } } },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}