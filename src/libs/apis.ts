import { Room } from '@/models/room';
import { sanityClient, sanityClientWrite } from './sanity'; 
import * as queries from './sanityQueries';
import { Booking } from '@/models/booking';
import { Review } from './../models/review';

// ==========================================
// SAFE READ-ONLY DATA QUERIES (Client & Server)
// ==========================================

export async function getFeaturedRoom() {
  const result = await sanityClient.fetch<Room>(
    queries.getFeaturedRoomQuery, 
    {}, 
    { next: { revalidate: 60 } }
  );
  return result;
}

export async function getRooms() {
  const result = await sanityClient.fetch<Room[]>(
    queries.getRoomsQuery,
    {},
    { next: { revalidate: 1800 } }
  );
  return result;
}

export async function getRoom(slug: string) {
  const result = await sanityClient.fetch<Room>(
    queries.getRoom,
    { slug },
    { cache: 'no-cache' }
  );
  return result;
}

export async function getUserBookings(userId: string) {
  const result = await sanityClient.fetch<Booking[]>(
    queries.getUserBookingsQuery,
    { userId },
    { cache: 'no-cache' }
  );
  return result;
}

export async function getUserData(userId: string) {
  const result = await sanityClient.fetch(
    queries.getUserDataQuery,
    { userId },
    { cache: 'no-cache' }
  );
  return result;
}

export async function checkReviewExists(
  userId: string,
  hotelRoomId: string
): Promise<null | { _id: string }> {
  const query = `*[_type == 'review' && user._ref == $userId && hotelRoom._ref == $hotelRoomId][0] {
    _id
  }`;

  const params = { userId, hotelRoomId };
  const result = await sanityClient.fetch(query, params);
  return result ? result : null;
}

export async function getRoomReviews(roomId: string) {
  const result = await sanityClient.fetch<Review[]>(
    queries.getRoomReviewsQuery,
    { roomId },
    { cache: 'no-cache' }
  );
  return result;
}

// ==========================================
// DATA MUTATIONS (Server-Only / Webhooks)
// ==========================================

export async function createBooking({
  userId,
  hotelRoomId,
  checkinDate,
  checkoutDate,
  totalPrice,
}: any) {
  const mutation = {
    _type: 'booking',
    user: { _type: 'reference', _ref: userId },
    hotelRoom: { _type: 'reference', _ref: hotelRoomId },
    checkinDate,
    checkoutDate,
    totalPrice,
  };

  const result = await sanityClientWrite.create(mutation);
  return result;
}

export async function updateHotelRoom(hotelRoomId: string) {
  return await sanityClientWrite
    .patch(hotelRoomId)
    .set({ isBooked: true }) // Ensure 'isBooked' matches your specific Sanity schema field
    .commit();
}