'use client';

import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Room } from '@/models/room';

type Props = {
  room: Room;
};

const RoomCard: FC<Props> = props => {
  const {
    room: { coverImage, name, price, type, description, slug, isBooked },
  } = props;

  // Safely grab a clean excerpt without cutting off the very first character
  const truncatedDescription = description 
    ? `${description.slice(0, 85).trim()}...` 
    : 'Experience refined comfort and spectacular city viewpoints in our curated collection.';

  // 🚀 CRITICAL FIX: Ensure the coverImage string is treated as an absolute path.
  // If it doesn't start with '/' or 'http', prepend a '/' so it resolves correctly on nested routes.
  const mainImageUrl = coverImage 
    ? (coverImage.startsWith('/') || coverImage.startsWith('http') ? coverImage : `/${coverImage}`)
    : '/images/room-placeholder.jpg';

  return (
    <div className='group w-full sm:w-[320px] md:w-[350px] bg-white dark:bg-[#13161c] border border-neutral-100 dark:border-neutral-900 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-neutral-900/5 dark:hover:shadow-black/30 flex flex-col mb-10'>
      
      {/* Immersive Fixed-Ratio Image Container */}
      <div className='h-64 w-full relative overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0'>
        <Image
          src={mainImageUrl}
          alt={name || 'Hotel Room'}
          fill
          sizes='(max-w-768px) 100vw, 350px'
          className='object-cover transition-transform duration-700 ease-out group-hover:scale-105'
        />
        
        {/* Elegant Float Corner Category Tag */}
        <div className='absolute top-4 left-4 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm px-3 py-1 rounded-sm text-[9px] font-bold tracking-widest uppercase text-neutral-800 dark:text-neutral-200 border border-neutral-200/20 shadow-sm'>
          {type || 'Standard'} Suite
        </div>
      </div>

      {/* Editorial Room Meta Information Body */}
      <div className='p-5 flex flex-col flex-1 justify-between'>
        <div>
          <div className='flex justify-between items-start gap-4'>
            <h3 className='font-serif text-lg font-medium text-neutral-900 dark:text-neutral-50 tracking-tight leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors duration-300'>
              {name}
            </h3>
            <div className='text-right shrink-0'>
              <span className='font-serif text-lg font-semibold text-neutral-900 dark:text-neutral-50 tabular-nums'>
                ${price}
              </span>
              <p className='text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mt-0.5'>
                / night
              </p>
            </div>
          </div>

          <p className='mt-3 text-xs font-light text-neutral-500 dark:text-neutral-400 leading-relaxed min-h-[40px]'>
            {truncatedDescription}
          </p>
        </div>

        {/* Action Link Button Segment */}
        <div className='mt-6 pt-2 border-t border-neutral-50 dark:border-neutral-900'>
          {isBooked ? (
            <div className='w-full text-center py-3 bg-neutral-100 dark:bg-neutral-900 text-neutral-400 dark:text-neutral-600 text-xs font-semibold tracking-widest uppercase rounded-sm cursor-not-allowed border border-neutral-200/10'>
              Fully Reserved
            </div>
          ) : (
            slug?.current && (
              <Link
                href={`/rooms/${slug.current}`}
                className='block w-full text-center py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold tracking-widest uppercase rounded-sm hover:bg-amber-600 dark:hover:bg-amber-500 hover:text-white dark:hover:text-white transition-all duration-300 shadow-sm focus:outline-none'
              >
                Request View & Book
              </Link>
            )
          )}
        </div>
      </div>

    </div>
  );
};

export default RoomCard;