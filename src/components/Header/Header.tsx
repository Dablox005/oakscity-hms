'use client';

import Link from 'next/link';
import { useContext, useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { MdDarkMode, MdOutlineLightMode } from 'react-icons/md';
import { useSession } from 'next-auth/react';
import Image from 'next/image';

import ThemeContext from '@/context/themeContext';

const Header = () => {
  const { darkTheme, setDarkTheme } = useContext(ThemeContext);
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration discrepancies by verifying layout mount state
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className='sticky top-0 z-50 w-full bg-white/80 dark:bg-[#0f1115]/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-900 transition-colors duration-300'>
      <div className='max-w-7xl mx-auto px-6 py-6 flex items-center justify-between'>
        
        {/* Brand Logo */}
        <div className='flex items-center'>
          <Link 
            href='/' 
            className='font-serif text-xl md:text-2xl font-semibold tracking-widest text-neutral-900 dark:text-neutral-100 hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300'
          >
            OAKSCITY HOTELS
          </Link>
        </div>

        {/* Center / Right Core Navigation Links */}
        <nav className='hidden md:flex items-center space-x-10 text-xs uppercase tracking-widest font-medium text-neutral-600 dark:text-neutral-400'>
          <Link href='/' className='hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300'>
            Home
          </Link>
          <Link href='/rooms' className='hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300'>
            Rooms
          </Link>
          <Link href='#contact' className='hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300'>
            Contact
          </Link>
        </nav>

        {/* Right-Aligned Interactive Profile & Theme Actions */}
        <div className='flex items-center space-x-6 text-lg text-neutral-700 dark:text-neutral-300'>
          
          {/* Theme Toggle Button - Hydration Safe */}
          <button 
            aria-label='Toggle theme'
            className='hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300 focus:outline-none flex items-center min-w-[22px] min-h-[22px]'
          >
            {mounted && (
              darkTheme ? (
                <MdOutlineLightMode
                  className='cursor-pointer w-[22px] h-[22px]'
                  onClick={() => {
                    setDarkTheme(false);
                    localStorage.removeItem('hotel-theme');
                  }}
                />
              ) : (
                <MdDarkMode
                  className='cursor-pointer w-[22px] h-[22px]'
                  onClick={() => {
                    setDarkTheme(true);
                    localStorage.setItem('hotel-theme', 'true');
                  }}
                />
              )
            )}
          </button>

          {/* User Account Session Link */}
          <div className='flex items-center border-l border-neutral-200 dark:border-neutral-800 pl-6'>
            {session?.user ? (
              <Link href={`/users/${session.user.id}`} className='block focus:outline-none'>
                {session.user.image ? (
                  <div className='w-8 h-8 rounded-full ring-1 ring-[#038C7F]/30 overflow-hidden hover:ring-[#038C7F] transition-all duration-300'>
                    <Image
                      src={session.user.image}
                      alt={session.user.name || 'User Profile'}
                      width={32}
                      height={32}
                      className='object-cover w-full h-full'
                    />
                  </div>
                ) : (
                  <FaUserCircle className='w-6 h-6 cursor-pointer hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300' />
                )}
              </Link>
            ) : (
              <Link href='/auth' className='focus:outline-none'>
                <FaUserCircle className='w-6 h-6 cursor-pointer hover:text-[#038C7F] dark:hover:text-[#F2C641] transition-colors duration-300' />
              </Link>
            )}
          </div>

        </div>
      </div>
      
      {/* Mobile Inline Navigation Directory */}
      <div className='md:hidden flex justify-center space-x-8 pb-4 text-[10px] uppercase tracking-widest font-semibold text-neutral-500 dark:text-neutral-400 border-t border-neutral-50 dark:border-neutral-900/50 pt-2'>
        <Link href='/'>Home</Link>
        <Link href='/rooms'>Rooms</Link>
        <Link href='#contact'>Contact</Link>
      </div>
    </header>
  );
};

export default Header;