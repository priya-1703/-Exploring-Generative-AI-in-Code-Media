import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') as any;
  const orders = await prisma.laundryOrder.findMany({
    where: status ? { status } : {},
    include: { student: true, collectedBy: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(orders);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || !(session as any).user?.id) return new NextResponse('Unauthorized', { status: 401 });
  const body = await request.json();
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const monthlyCount = await prisma.laundryOrder.count({ where: { studentId: (session as any).user.id, monthKey } });

  if (monthlyCount >= 4) return new NextResponse('Monthly limit reached', { status: 400 });

  const order = await prisma.laundryOrder.create({
    data: {
      studentId: (session as any).user.id,
      status: 'RECEIVED',
      totalCount: body.totalCount ?? 0,
      aiEstimatedCount: body.aiEstimatedCount ?? null,
      monthKey,
    },
  });
  return NextResponse.json(order);
}
