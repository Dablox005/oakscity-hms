import { groq } from 'next-sanity';

export const getFeaturedRoomQuery = groq`*[_type == "hotelRoom" && isFeatured == true][0] {
    _id,
    description,
    discount,
    isFeatured,
    name,
    price,
    slug,
    "coverImage": coverImage.file.asset->url,
    "images": images[].asset->url
}`;

export const getRoomsQuery = groq`*[_type == "hotelRoom"] {
    _id, 
    description,
    dimension,
    discount, 
    isBooked,
    isFeatured,
    name,
    price,
    slug,
    type,
    "coverImage": coverImage.file.asset->url
}`;

// 🚀 FIXED: Dropped the ".file" segment so it cleanly extracts the URL array strings
export const getRoom = groq`*[_type == "hotelRoom" && slug.current == $slug][0] {
    _id,
    description,
    dimension,
    discount,
    isBooked,
    isFeatured,
    name,
    numberOfBeds,
    offeredAmenities,
    price,
    slug,
    specialNote,
    type,
    "coverImage": coverImage.file.asset->url,
    "images": images[].asset->url
}`;

export const getUserBookingsQuery = groq`*[_type == 'booking' && user._ref == $userId] {
    _id,
    hotelRoom -> {
        _id,
        name,
        slug,
        price
    },
    checkinDate,
    checkoutDate,
    numberOfDays,
    adults,
    children,
    totalPrice,
    discount
}`;

export const getUserDataQuery = groq`*[_type == 'user' && _id == $userId][0] {
    _id,
    name,
    email,
    isAdmin,
    about,
    _createdAt,
    image,
}`;

export const getRoomReviewsQuery = groq`*[_type == "review" && hotelRoom._ref == $roomId] {
    _createdAt,
    _id,
    text,
    user -> {
        name
    },
    userRating
}`;