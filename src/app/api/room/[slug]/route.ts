import { NextResponse } from 'next/server';
import { getRoom } from '@/libs/apis';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const room = await getRoom(slug);
    return NextResponse.json(room);
  } catch (error) {
    console.error("Failed to fetch room details in API route:", error);
    return new NextResponse('Unable to fetch room data', { status: 500 });
  }
}