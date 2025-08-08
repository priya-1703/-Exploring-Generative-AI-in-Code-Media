import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const seed = JSON.stringify(body).length;
  const estimated = 16 + (seed % 10); // 16-25 range
  return NextResponse.json({ estimated });
}
