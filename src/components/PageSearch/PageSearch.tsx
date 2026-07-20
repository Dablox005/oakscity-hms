'use client';

import { useState } from 'react';
import Search from '../Search/Search';

const PageSearch = () => {
  const [roomTypeFilter, setRoomTypeFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className='w-full bg-neutral-50 dark:bg-[#0a0c0e] border-y border-neutral-100 dark:border-neutral-900 transition-colors duration-300'>
      <section className='container mx-auto max-w-7xl px-6 py-12 md:py-16'>
        
        {/* Decorative Internal Section Header */}
        <div className='mb-6 flex flex-col space-y-1.5'>
          <span className='text-[9px] font-bold tracking-[0.3em] uppercase text-amber-600 dark:text-amber-500'>
            Curate Your Stay
          </span>
          <h2 className='font-serif text-xl font-light text-neutral-900 dark:text-neutral-100 tracking-tight'>
            Filter Our Skyline Collections
          </h2>
        </div>

        {/* Core Multi-Action Search & Filter Input Bar */}
        <Search
          roomTypeFilter={roomTypeFilter}
          searchQuery={searchQuery}
          setRoomTypeFilter={setRoomTypeFilter}
          setSearchQuery={setSearchQuery}
        />
        
      </section>
    </div>
  );
};

export default PageSearch;