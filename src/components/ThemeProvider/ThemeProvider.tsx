'use client';

import { useEffect, useState } from 'react';
import ThemeContext from '@/context/themeContext';

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const themeFromStorage: boolean =
    typeof localStorage !== 'undefined' && localStorage.getItem('hotel-theme')
      ? JSON.parse(localStorage.getItem('hotel-theme')!)
      : false;

  const [darkTheme, setDarkTheme] = useState<boolean>(themeFromStorage);
  const [renderComponent, setRenderComponent] = useState(false);

  useEffect(() => {
    setRenderComponent(true);
  }, []);

  if (!renderComponent) return null;

  return (
    <ThemeContext.Provider value={{ darkTheme, setDarkTheme }}>
      <div className={`${darkTheme ? 'dark' : ''} min-h-screen`}>
        {/* 
          High-Tech Premium Overhaul:
          - OLED Obsidian background for that modern cyber-boutique appearance
          - Crisp geometric layout scaling
          - Tailored glowing neon amber selection highlights
        */}
        <div className='min-h-screen bg-neutral-50 dark:bg-[#07080a] text-neutral-800 dark:text-neutral-200 transition-colors duration-700 antialiased selection:bg-amber-500/20 selection:text-amber-400'>
          
          {/* Subtle Ambient Tech Grid Overlay Line (Optional decorative flare) */}
          <div className='fixed inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]' />
          
          <div className='relative z-10'>
            {children}
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;