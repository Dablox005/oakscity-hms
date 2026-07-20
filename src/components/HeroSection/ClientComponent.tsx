'use client';

import { FC } from 'react';
import CountUpNumber from '../CountUpNumber/CountUpNumber';

type Props = {
  heading1: React.ReactNode;
  section2: React.ReactNode;
};

const ClientComponent: FC<Props> = props => {
  const { heading1, section2 } = props;

  return (
    // 🌟 ENHANCEMENT: Day mode shifted to a subtle premium gradient mesh backdrop (bg-gradient-to-tr via neutral-50/40)
    <section className='container mx-auto px-4 md:px-8 py-12 md:py-16 flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-fit lg:min-h-[calc(100vh-100px)] relative overflow-hidden transition-colors duration-700 bg-gradient-to-tr from-neutral-50 via-white to-neutral-50/40 dark:from-[#07090e] dark:via-[#07090e] dark:to-[#090d14]'>
      
      {/* --- PREMIUM FRONTEND EFFECTS LAYERS --- */}
      {/* Starry Sky Layer */}
      <div className='absolute inset-0 nightlife-stars pointer-events-none mix-blend-screen' />

      {/* Dynamic Ambient Horizon Light Orbs */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none z-0'>
        {/* Orb 1: Daytime Vibrant Teal Refraction / Nightlife Neon Wash */}
        {/* 🌟 ENHANCEMENT: Amplified opacity values slightly in light mode (/8) to make the daytime interface feel more dynamic and punchy */}
        <div className='city-horizon-glow top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#038C7F]/8 dark:bg-[#038C7F]/15 filter blur-[100px]' />
        
        {/* Orb 2: Elegant Solar Gold Reflection / Nightlife Club Burst */}
        <div className='city-horizon-glow bottom-[5%] right-[-5%] w-[600px] h-[600px] bg-purple-500/5 dark:bg-purple-600/10 filter blur-[120px]' />
        <div className='city-horizon-glow bottom-[-5%] left-[15%] w-[400px] h-[400px] bg-[#F2C641]/5 dark:bg-[#F2C641]/5 filter blur-[80px]' />
      </div>
      {/* ----------------------------------------- */}

      {/* Left Content Side */}
      <div className='flex flex-col justify-center h-full z-10 w-full lg:col-span-5 order-2 lg:order-1'>
        <div className='flex flex-col gap-6 lg:gap-0'>
          {heading1}
        </div>

        {/* Room Numbers Metrics Console */}
        {/* 🌟 ENHANCEMENT: Converted from a static collapsed grid on mobile into a fluid, snap-scrolling card carousel (`flex overflow-x-auto snap-x snap-mandatory`). Restores to standard grid column alignments on desktop layouts (`lg:grid lg:grid-cols-3`). */}
        <div className='w-full flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 mt-10 lg:mt-12 pt-6 border-t border-neutral-100 dark:border-neutral-800/80 scrollbar-none order-3 lg:grid lg:grid-cols-3 lg:overflow-x-visible lg:pb-0'>
          
          {/* Card 1 */}
          {/* 🌟 ENHANCEMENT: Integrated soft ambient shadows (`shadow-xl shadow-neutral-200/50`) and crisp micro-borders to deliver a high-end UI feel in Day mode */}
          <div className='flex flex-col gap-1 p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/60 text-center transition-all duration-300 hover:bg-[#038C7F]/10 dark:hover:shadow-[0_0_15px_rgba(3,140,127,0.2)] group border border-neutral-200/60 dark:border-neutral-800/40 w-[140px] sm:w-full shrink-0 snap-center shadow-[0_15px_35px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(3,140,127,0.06)] hover:-translate-y-0.5 transform'>
            <p className='text-[10px] md:text-[11px] font-bold tracking-wider text-neutral-400 uppercase group-hover:text-[#038C7F] transition-colors'>Basic Room</p>
            <div className='text-2xl md:text-3xl font-extrabold text-neutral-800 dark:text-neutral-100 tabular-nums'>
              <CountUpNumber duration={3000} endValue={50} />
            </div>
          </div>

          {/* Card 2 */}
          <div className='flex flex-col gap-1 p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/60 text-center transition-all duration-300 hover:bg-[#F2C641]/10 dark:hover:shadow-[0_0_15px_rgba(242,198,65,0.2)] group border border-neutral-200/60 dark:border-neutral-800/40 w-[140px] sm:w-full shrink-0 snap-center shadow-[0_15px_35px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(242,198,65,0.06)] hover:-translate-y-0.5 transform'>
            <p className='text-[10px] md:text-[11px] font-bold tracking-wider text-neutral-400 uppercase group-hover:text-[#F2C641] transition-colors'>Luxury Room</p>
            <div className='text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#038C7F] to-[#F2C641] dark:neon-glow-gold tabular-nums'>
              <CountUpNumber duration={3000} endValue={120} />
            </div>
          </div>

          {/* Card 3 */}
          <div className='flex flex-col gap-1 p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/60 text-center transition-all duration-300 hover:bg-[#038C7F]/10 dark:hover:shadow-[0_0_15px_rgba(3,140,127,0.2)] group border border-neutral-200/60 dark:border-neutral-800/40 w-[140px] sm:w-full shrink-0 snap-center shadow-[0_15px_35px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(3,140,127,0.06)] hover:-translate-y-0.5 transform'>
            <p className='text-[10px] md:text-[11px] font-bold tracking-wider text-neutral-400 uppercase group-hover:text-[#038C7F] transition-colors'>Suites</p>
            <div className='text-2xl md:text-3xl font-extrabold text-neutral-800 dark:text-neutral-100 tabular-nums'>
              <CountUpNumber duration={3000} endValue={60} />
            </div>
          </div>

        </div>
      </div>

      {/* Right Images Showcase Side */}
      <div className='w-full flex items-center justify-center z-10 lg:col-span-7 order-1 lg:order-2'>
        {section2}
      </div>

    </section>
  );
};

export default ClientComponent;