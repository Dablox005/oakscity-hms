'use client';

import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Room } from '@/models/room';

type Props = {
  featuredRoom: Room;
};

const FeaturedRoom: FC<Props> = props => {
  const { featuredRoom } = props;

  // Guard clause: Safe escape boundary if target data hasn't compiled yet
  if (!featuredRoom) return null;

  // Grab secondary presentation assets smoothly without mutation errors
  // Since images are direct strings now, we fallback cleanly to an empty string check if needed
  const secondaryImages = featuredRoom.images ? [...featuredRoom.images].slice(1, 3) : [];

  return (
    <section className='container mx-auto max-w-7xl px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center bg-white dark:bg-[#07080a] transition-colors duration-500'>
      
      {/* Left Media Column: Architectural Layout Multi-Viewport Grid */}
      <div className='col-span-1 lg:col-span-6 flex flex-col gap-4 w-full'>
        {featuredRoom.coverImage && (
          <div className='relative w-full h-[260px] md:h-[340px] rounded-lg overflow-hidden group border border-neutral-100 dark:border-neutral-900 shadow-md bg-neutral-100 dark:bg-neutral-900'>
            <Image
              src={featuredRoom.coverImage} // 🚀 Directly use the fetched image URL string
              alt={featuredRoom.name || 'Core Featured Collection'}
              fill
              priority
              sizes='(max-w-768px) 100vw, 600px'
              className='object-cover transition-transform duration-1000 ease-out group-hover:scale-102'
            />
            <div className='absolute inset-0 bg-neutral-950/5 group-hover:bg-transparent transition-colors duration-300' />
            
            {/* High-Tech Dynamic Corner Banner Tag */}
            <div className='absolute bottom-4 left-4 bg-neutral-950/80 backdrop-blur-md px-3 py-1.5 border border-amber-500/30 text-amber-400 font-mono text-[9px] tracking-[0.2em] uppercase'>
              SYSTEM OVERVIEW // LIVE VIEW
            </div>
          </div>
        )}
        
        {/* Secondary Detailed Inset Previews */}
        <div className='grid grid-cols-2 gap-4 h-[130px] md:h-[180px]'>
          {secondaryImages.map((imageUrl, index) => (
            imageUrl && (
              <div 
                key={index} // 🚀 Uses loop index since elements are now pure string paths rather than database nodes with a _key property
                className='relative w-full h-full rounded-lg overflow-hidden group border border-neutral-100 dark:border-neutral-900 shadow-sm bg-neutral-100 dark:bg-neutral-900'
              >
                <Image
                  src={imageUrl} // 🚀 Directly use the asset string path
                  alt='Interior spatial details'
                  fill
                  sizes='(max-w-768px) 50vw, 300px'
                  className='object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                />
                <div className='absolute inset-0 bg-neutral-950/5 group-hover:bg-transparent transition-colors duration-300' />
              </div>
            )
          ))}
        </div>
      </div>

      {/* Right Description Column: Terminal Meta & Configuration Data */}
      <div className='col-span-1 lg:col-span-6 flex flex-col justify-center h-full space-y-6 lg:pl-4 text-neutral-800 dark:text-neutral-200'>
        
        <div className='space-y-2'>
          <span className='font-mono text-[10px] tracking-[0.3em] font-semibold text-amber-600 dark:text-amber-500 uppercase block'>
            Priority Signature Release
          </span>
          <h3 className='font-serif text-3xl md:text-4xl font-light tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight'>
            {featuredRoom.name || 'The Penthouse Collection'}
          </h3>
        </div>

        <p className='text-sm font-light text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-xl'>
          {featuredRoom.description}
        </p>

        {/* Dashboard Telemetry Controls Block */}
        <div className='grid grid-cols-2 gap-4 py-6 border-y border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-[#0c0e12]/40 px-4 rounded-md font-light'>
          
          {/* Base Structural Cost Grid Item */}
          <div className='flex flex-col space-y-1'>
            <span className='font-mono text-[9px] tracking-widest uppercase text-neutral-400 dark:text-neutral-500'>
              [ RATE_PER_NIGHT ]
            </span>
            <div className='flex items-baseline gap-1'>
              <span className='font-serif text-2xl md:text-3xl font-medium text-neutral-900 dark:text-neutral-50 tabular-nums'>
                ${featuredRoom.price}
              </span>
              <span className='text-[10px] font-mono tracking-wider text-neutral-400 uppercase'>USD</span>
            </div>
          </div>

          {/* Dynamic Markdown Discount Metric */}
          <div className='flex flex-col space-y-1 border-l border-neutral-200 dark:border-neutral-800 pl-6'>
            <span className='font-mono text-[9px] tracking-widest uppercase text-amber-600 dark:text-amber-500'>
              [ COMP_DISCOUNT ]
            </span>
            <div className='flex items-baseline gap-1 text-amber-600 dark:text-amber-500'>
              <span className='font-serif text-2xl md:text-3xl font-semibold tabular-nums'>
                -${featuredRoom.discount}
              </span>
              <span className='text-[10px] font-mono tracking-wider uppercase opacity-80'>OFF</span>
            </div>
          </div>

        </div>

        {/* Dynamic Action Trigger Button */}
        <div className='pt-2 flex justify-end'>
          {featuredRoom.slug?.current && (
            <Link
              href={`/rooms/${featuredRoom.slug.current}`}
              className='w-full md:w-auto text-center px-8 py-3.5 border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-semibold tracking-widest uppercase hover:bg-transparent dark:hover:bg-transparent hover:text-neutral-900 dark:hover:text-neutral-100 transition-all duration-300 rounded-none focus:outline-none'
            >
              Initialize Reservation
            </Link>
          )}
        </div>

      </div>

    </section>
  );
};

export default FeaturedRoom;