import { NextResponse } from 'next/server';
import QRCode from 'qrcode';

export async function GET() {
  const url = `${process.env.NEXTAUTH_URL}/(auth)/login`;
  const svg = await QRCode.toString(url, { type: 'svg' });
  return new NextResponse(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
