'use client';

import useSWR from 'swr';
import { MdOutlineCleaningServices } from 'react-icons/md';
import { LiaFireExtinguisherSolid } from 'react-icons/lia';
import { AiOutlineMedicineBox } from 'react-icons/ai';
import { GiSmokeBomb } from 'react-icons/gi';
import { useState, use } from 'react';
import axios from 'axios';

import LoadingSpinner from '../../loading';
import HotelPhotoGallery from '@/components/HotelPhotoGallery/HotelPhotoGallery';
import BookRoomCta from '@/components/BookRoomCta/BookRoomCta';
import toast from 'react-hot-toast';
import { getStripe } from '@/libs/stripe';
import RoomReview from '@/components/RoomReview/RoomReview';
import { Room } from '@/models/room';


const RoomDetails = (props: { params: Promise<{ slug: string }> }) => {
  const { slug } = use(props.params);

  const [checkinDate, setCheckinDate] = useState<Date | null>(null);
  const [checkoutDate, setCheckoutDate] = useState<Date | null>(null);
  const [adults, setAdults] = useState(1);
  const [noOfChildren, setNoOfChildren] = useState(0);

  
  const fetchRoom = async () => {
    const { data } = await axios.get<Room>(`/api/room/${slug}`);
    return data;
  };

  const { data: room, error, isLoading } = useSWR(slug ? `/api/room/${slug}` : null, fetchRoom);

  // Safe Date math utility moved higher up in component execution scope
  const calcNumDays = () => {
    if (!checkinDate || !checkoutDate) return 0;
    const timeDiff = new Date(checkoutDate).getTime() - new Date(checkinDate).getTime();
    return Math.ceil(timeDiff / (24 * 60 * 60 * 1000));
  };

  const calcMinCheckoutDate = () => {
    if (checkinDate) {
      const nextDay = new Date(checkinDate);
      nextDay.setDate(nextDay.getDate() + 1);
      return nextDay;
    }
    return null;
  };

  const handleBookNowClick = async () => {
  if (!checkinDate || !checkoutDate)
    return toast.error('Please provide checkin / checkout date');

  if (checkinDate > checkoutDate)
    return toast.error('Please choose a valid checkin period');

  const numberOfDays = calcNumDays();
  const hotelRoomSlug = room?.slug?.current;
  
  if (!hotelRoomSlug) return toast.error('Room mapping resolution failed');

  const stripe = await getStripe();

  try {
    // CRITICAL FIX: Add the configuration object with withCredentials: true
    const { data: stripeSession } = await axios.post('/api/stripe', {
      checkinDate,
      checkoutDate,
      adults,
      children: noOfChildren,
      numberOfDays,
      hotelRoomSlug,
    }, {
      withCredentials: true, // This allows the browser to send the session cookie
    });

    if (stripe && stripeSession?.id) {
      const result = await stripe.redirectToCheckout({
        sessionId: stripeSession.id,
      });

      if (result.error) {
        toast.error('Payment Failed');
      }
    }
  } catch (error) {
    console.error('Stripe booking flow error: ', error);
    toast.error('An error occurred initializing payment pipeline');
  }
};

  // Bulletproof hydration state guards to eliminate frozen layout screens
  if (isLoading) return <LoadingSpinner />;
  if (error || !room) return <div className="text-center py-20 font-mono text-xs text-red-500">[ ERROR // INTERFACE_HYDRATION_FAILED ]</div>;

  return (
    <div>
      {/* 🚀 Ensure the gallery receives an array. If Sanity field returns undefined, fallback gracefully */}
      <HotelPhotoGallery photos={room.images || []} />

      <div className='container mx-auto mt-20'>
        <div className='md:grid md:grid-cols-12 gap-10 px-3'>
          <div className='md:col-span-8 md:w-full'>
            <div>
              <h2 className='font-bold text-left text-lg md:text-2xl text-neutral-900 dark:text-neutral-50'>
                {room.name} {room.dimension ? `(${room.dimension})` : ''}
              </h2>
              
              <div className='flex my-11 overflow-x-auto pb-2 gap-3'>
                {room.offeredAmenities?.map(amenity => (
                  <div
                    key={amenity._key}
                    className='md:w-44 w-fit min-w-[120px] text-center px-4 h-20 md:h-40 bg-[#eff0f2] dark:bg-neutral-900 rounded-lg grid place-content-center border border-neutral-200/20'
                  >
                    <i className={`fa-solid ${amenity.icon} md:text-2xl text-amber-500`}></i>
                    <p className='text-xs md:text-sm pt-3 font-medium text-neutral-700 dark:text-neutral-300'>
                      {amenity.amenity}
                    </p>
                  </div>
                ))}
              </div>

              <div className='mb-11'>
                <h2 className='font-bold text-3xl mb-2 text-neutral-900 dark:text-neutral-50'>Description</h2>
                <p className='text-neutral-600 dark:text-neutral-400 leading-relaxed font-light'>{room.description}</p>
              </div>

              <div className='mb-11'>
                <h2 className='font-bold text-3xl mb-2 text-neutral-900 dark:text-neutral-50'>Offered Amenities</h2>
                <div className='grid grid-cols-2 gap-4'>
                  {room.offeredAmenities?.map(amenity => (
                    <div
                      key={amenity._key}
                      className='flex items-center text-neutral-700 dark:text-neutral-300'
                    >
                      <i className={`fa-solid ${amenity.icon} text-amber-500 mr-2`}></i>
                      <p className='text-xs md:text-base'>
                        {amenity.amenity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className='mb-11'>
                <h2 className='font-bold text-3xl mb-2 text-neutral-900 dark:text-neutral-50'>Safety And Hygiene</h2>
                <div className='grid grid-cols-2 gap-y-4 text-neutral-700 dark:text-neutral-300'>
                  <div className='flex items-center'>
                    <MdOutlineCleaningServices className="text-amber-500 text-lg mr-2" />
                    <p className='md:text-base text-xs'>Daily Cleaning</p>
                  </div>
                  <div className='flex items-center'>
                    <LiaFireExtinguisherSolid className="text-amber-500 text-lg mr-2" />
                    <p className='md:text-base text-xs'>Fire Extinguishers</p>
                  </div>
                  <div className='flex items-center'>
                    <AiOutlineMedicineBox className="text-amber-500 text-lg mr-2" />
                    <p className='md:text-base text-xs'>Disinfections and Sterilizations</p>
                  </div>
                  <div className='flex items-center'>
                    <GiSmokeBomb className="text-amber-500 text-lg mr-2" />
                    <p className='md:text-base text-xs'>Smoke Detectors</p>
                  </div>
                </div>
              </div>

              <div className='shadow dark:shadow-neutral-900 rounded-lg p-6 bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900/60'>
                <div className='items-center mb-4'>
                  <p className='md:text-lg font-semibold text-neutral-900 dark:text-neutral-50'>Customer Reviews</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <RoomReview roomId={room._id} />
                </div>
              </div>
            </div>
          </div>

          <div className='md:col-span-4 rounded-xl shadow-lg dark:shadow dark:shadow-neutral-900 sticky top-10 h-fit overflow-auto'>
            <BookRoomCta
              discount={room.discount}
              price={room.price}
              specialNote={room.specialNote || ''}
              checkinDate={checkinDate}
              setCheckinDate={setCheckinDate}
              checkoutDate={checkoutDate}
              setCheckoutDate={setCheckoutDate}
              calcMinCheckoutDate={calcMinCheckoutDate}
              adults={adults}
              noOfChildren={noOfChildren}
              setAdults={setAdults}
              setNoOfChildren={setNoOfChildren}
              isBooked={room.isBooked}
              handleBookNowClick={handleBookNowClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;