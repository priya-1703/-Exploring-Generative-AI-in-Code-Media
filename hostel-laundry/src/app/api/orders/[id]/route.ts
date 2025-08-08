import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return new NextResponse('Unauthorized', { status: 401 });
  const body = await request.json();
  const updated = await prisma.laundryOrder.update({
    where: { id: params.id },
    data: {
      status: body.status,
      collectedById: body.status === 'PICKED_UP' ? (session as any).user.id : undefined,
      collectedAt: body.status === 'PICKED_UP' ? new Date() : undefined,
    },
  });
  return NextResponse.json(updated);
}
