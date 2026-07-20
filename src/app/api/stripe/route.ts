import Stripe from 'stripe';
import { authOptions } from '@/libs/auth';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { getRoom } from '@/libs/apis';


// to let it fall back seamlessly to your package.json types / account default

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2023-10-16' as any, // Or just omit apiVersion to use your global Stripe dashboard setting safely
});

type RequestData = {
  checkinDate: string;
  checkoutDate: string;
  adults: number;
  children: number;
  numberOfDays: number;
  hotelRoomSlug: string;
};

export async function POST(req: Request) {
  try {
    // 1. Log the incoming cookies to see if the browser sent them
    console.log("Cookies received:", req.headers.get("cookie"));
    const {
      checkinDate,
      adults,
      checkoutDate,
      children,
      hotelRoomSlug,
      numberOfDays,
    }: RequestData = await req.json();

    if (
      !checkinDate ||
      !checkoutDate ||
      !adults ||
      !hotelRoomSlug ||
      !numberOfDays
    ) {
      return new NextResponse('All fields are required', { status: 400 });
    }

    const origin = req.headers.get('origin');
    const session = await getServerSession(authOptions);
    console.log("DEBUG: Session object received:", session); // Check your terminal!

    if (!session || !session.user?.id) {
      return new NextResponse('Authentication required', { status: 401 });
    }

    const userId = session.user.id;
    const formattedCheckoutDate = checkoutDate.split('T')[0];
    const formattedCheckinDate = checkinDate.split('T')[0];

    const room = await getRoom(hotelRoomSlug);
    
    if (!room) {
      return new NextResponse('Room not found', { status: 404 });
    }

    // Exact financial calculation matching standard models
    const discountPrice = room.price - (room.price / 100) * room.discount;
    const totalPrice = discountPrice * numberOfDays;

    // Create a stripe payment checkout session safely on the server side
    const stripeSession = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            product_data: {
              name: room.name,
              images: room.images || [],
            },
            // Stripe demands integers representing minimum currency subunits (cents)
            unit_amount: Math.round(totalPrice * 100),
          },
        },
      ],
      payment_method_types: ['card'],
      success_url: `${origin}/users/${userId}`,
      cancel_url: `${origin}/rooms/${hotelRoomSlug}`,
      metadata: {
        adults: adults.toString(),
        checkinDate: formattedCheckinDate,
        checkoutDate: formattedCheckoutDate,
        children: children.toString(),
        hotelRoom: room._id,
        numberOfDays: numberOfDays.toString(),
        user: userId,
        discount: room.discount.toString(),
        totalPrice: totalPrice.toFixed(2),
      },
    });

    return NextResponse.json(stripeSession, {
      status: 200,
      statusText: 'Payment session created',
    });
  } catch (error: any) {
    console.error('Payment checkout initiation failed:', error);
    return new NextResponse(error?.message || 'Internal Server Error', { status: 500 });
  }
}