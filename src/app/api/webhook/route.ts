import { NextResponse } from 'next/server';
import Stripe from 'stripe';

import { createBooking, updateHotelRoom } from '@/libs/apis';

const checkout_session_completed = 'checkout.session.completed';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2023-08-16',
});

export async function POST(req: Request) {
  const reqBody = await req.text();
  const sig = req.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;

  // Fix 1: Return an explicit 400 response if signature elements are missing
  if (!sig || !webhookSecret) {
    return new NextResponse('Missing Stripe Signature or Webhook Secret', { status: 400 });
  }

  try {
    event = stripe.webhooks.constructEvent(reqBody, sig, webhookSecret);
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  // Handle the event
 switch (event.type) {
    case checkout_session_completed:
      const session = event.data.object;

      // CORRECT WAY: Access metadata from session.metadata
      const metadata = session.metadata;

      if (!metadata) {
        return new NextResponse('No metadata found', { status: 400 });
      }

      const {
        adults,
        checkinDate,
        checkoutDate,
        children,
        hotelRoom,
        numberOfDays,
        user,
        discount,
        totalPrice,
      } = metadata;

      try {
        await createBooking({
          adults: Number(adults),
          checkinDate,
          checkoutDate,
          children: Number(children),
          hotelRoom,
          numberOfDays: Number(numberOfDays),
          discount: Number(discount),
          totalPrice: Number(totalPrice),
          user,
        });

        await updateHotelRoom(hotelRoom);

        return NextResponse.json('Booking successful', { status: 200 });
      } catch (dbError: any) {
        console.error('Database insertion error:', dbError);
        return new NextResponse(`Sync Error`, { status: 500 });
      }

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return NextResponse.json('Event Received', {
    status: 200,
    statusText: 'Event Received',
  });
}