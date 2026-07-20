import { NextResponse } from 'next/server';
import { getRooms } from '@/libs/apis';

export async function GET() {
  try {
    const data = await getRooms();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch rooms in API route:", error);
    return new NextResponse('Unable to fetch data', { status: 500 });
  }
}