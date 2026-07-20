'use client';

import Link from 'next/link';
import { BsFillSendFill, BsTelephoneOutbound, BsArrowUpShort } from 'react-icons/bs'; // 🚀 Added BsArrowUpShort for the back-to-top button
import { BiMessageDetail } from 'react-icons/bi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer id='contact' className='mt-24 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0f1115] text-neutral-600 dark:text-neutral-400'>
      <div className='container mx-auto px-6 py-16 max-w-7xl'>
        
        {/* Brand & Headline Grid */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-neutral-200 dark:border-neutral-800'>
          <div className='md:col-span-5 space-y-4'>
            <Link 
              href='/' 
              className='font-serif text-2xl font-semibold tracking-widest text-neutral-900 dark:text-neutral-100 hover:text-amber-500 dark:hover:text-amber-400 transition-colors'
            >
              OAKSCITY HOTELS
            </Link>
            <p className='text-sm text-neutral-500 max-w-sm font-light leading-relaxed pt-2'>
              Experience refined metropolitan living. Sky-high luxury, curated experiences, and panoramic city vistas tailored for the modern connoisseur.
            </p>
          </div>
          
          <div className='md:col-span-7 flex flex-col justify-end md:items-end'>
            <h4 className='font-serif text-sm uppercase tracking-widest text-neutral-400 dark:text-neutral-500'>
              Reservations & Inquiries
            </h4>
          </div>
        </div>

        {/* Content Directory Links */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 pt-12 text-sm'>
          
          {/* Contact Information Column */}
          <div className='space-y-4'>
            <h5 className='font-semibold text-xs uppercase tracking-widest text-neutral-900 dark:text-neutral-200'>
              The Estate
            </h5>
            <p className='font-light tracking-wide'>123 Luxury Boulevard, Financial District</p>
            
            <div className='space-y-3 pt-2 text-neutral-500 dark:text-neutral-400 font-light'>
              <div className='flex items-center gap-3 hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer'>
                <BsFillSendFill className='text-xs text-amber-500' />
                <span>concierge@oakscity.com</span>
              </div>
              <div className='flex items-center gap-3 hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer'>
                <BsTelephoneOutbound className='text-xs text-amber-500' />
                <span>+1 (000) 123-4567</span>
              </div>
              <div className='flex items-center gap-3 hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer'>
                <BiMessageDetail className='text-xs text-amber-500' />
                <span>Live Chat Support Available</span>
              </div>
            </div>
          </div>

          <div className='space-y-4 sm:items-start md:items-end flex flex-col'>
            <div className='w-full max-w-[200px] space-y-3'>
              <h5 className='font-semibold text-xs uppercase tracking-widest text-neutral-900 dark:text-neutral-200 mb-4'>
                Our Journal
              </h5>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Our Story</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Get in Touch</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Privacy Commitment</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Terms of Service</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Guest Assistance</p>
            </div>
          </div>

          {/* Club Amenities Column */}
          <div className='space-y-4 md:items-end flex flex-col'>
            <div className='w-full max-w-[200px] space-y-3'>
              <h5 className='font-semibold text-xs uppercase tracking-widest text-neutral-900 dark:text-neutral-200 mb-4'>
                The Experience
              </h5>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Skyline Dining</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Wellness Sanctuary</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>The Fitness Club</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Rooftop Sports</p>
              <p className='hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer transition-colors font-light'>Private Corporate Events</p>
            </div>
          </div>

        </div>
      </div>

      <div className='relative border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0a0c0e] py-6 text-center text-xs tracking-widest text-neutral-400 dark:text-neutral-600 uppercase flex items-center justify-center gap-4'>
        <span>© {new Date().getFullYear()} OaksCity Hotels. All Rights Reserved.</span>
        
        <button 
          onClick={scrollToTop}
          className='absolute right-6 p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/50 transition-all active:scale-95 group'
          title='Back to top'
        >
          <BsArrowUpShort className='text-xl group-hover:-translate-y-0.5 transition-transform' />
        </button>
      </div>
    </footer>
  );
};

export default Footer;