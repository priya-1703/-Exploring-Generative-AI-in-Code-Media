import webpush from 'web-push';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails('mailto:admin@example.com', process.env.VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
}

export async function POST(request: Request) {
  const sub = await request.json();
  const { endpoint, keys, userId } = sub;
  const saved = await prisma.notificationSubscription.upsert({
    where: { endpoint },
    create: { endpoint, p256dh: keys.p256dh, auth: keys.auth, userId },
    update: { p256dh: keys.p256dh, auth: keys.auth },
  });
  return NextResponse.json(saved);
}
