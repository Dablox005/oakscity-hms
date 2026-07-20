import { getRoomReviews } from '@/libs/apis';
import { NextResponse } from 'next/server';

// 🚀 Made the function async and wrapped params in a Promise for Next.js 15 compatibility
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // 🚀 Await the params object before accessing its properties
  const resolvedParams = await params;
  const roomId = resolvedParams.id;

  try {
    const roomReviews = await getRoomReviews(roomId);

    return NextResponse.json(roomReviews, {
      status: 200,
      statusText: 'Successful', // Fixed typo: 'Succesful' -> 'Successful'
    });
  } catch (error) {
    console.log('Getting Review Failed', error);
    return new NextResponse('Unable to fetch', { status: 400 });
  }
}