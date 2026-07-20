import Image from 'next/image';
import Link from 'next/link'; 


export const heading1 = (
  <>
    {/* Dynamic Glowing Micro-Tag */}
    <div className='flex items-center gap-2 mb-4 font-mono text-xs font-bold tracking-[0.2em] text-[#038C7F] dark:text-[#F2C641] uppercase transition-colors duration-500'>
      <span className='w-2 h-2 rounded-full bg-[#038C7F] dark:bg-[#F2C641] shadow-[0_0_10px_#038C7F] dark:shadow-[0_0_12px_#F2C641] animate-pulse transition-all' />
      OaksCity Hotels
    </div>

    {/* Neon Skyline Title */}
    <h1 className='font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-6 leading-tight transition-all duration-500'>
      Explore Our <br />
      <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#038C7F] to-[#F2C641] dark:from-[#00fff0] dark:to-[#ff0077] dark:neon-glow-teal'>
        Exquisite Hotel
      </span>
    </h1>

    {/* Sleek Subtitle Description */}
    <p className='text-neutral-600 dark:text-neutral-300 text-sm md:text-base mb-8 max-w-lg leading-relaxed font-normal transition-colors duration-500'>
      Experience an Exquisite Hotel Immersed in Rich History and Timeless Elegance. 
      Discover premium urban living overlooking spectacular city skylines.
    </p>

    <Link href='/rooms' passHref>
      <button className='btn-primary relative overflow-hidden group bg-gradient-to-r from-[#038C7F] to-[#026c62] dark:from-[#038C7F] dark:to-[#ff0077] text-white px-8 py-3.5 rounded-xl font-bold tracking-wide shadow-lg shadow-[#038C7F]/20 dark:shadow-[#ff0077]/30 transition-all duration-300 hover:scale-105 active:scale-95 z-20'>
        Book Your Stay
      </button>
    </Link>
  </>
);

export const section2 = (
  <div className='md:grid hidden gap-6 grid-cols-1 w-full'>
    {/* Panoramic Top View */}
    <div className='relative rounded-2xl overflow-hidden h-52 shadow-xl shadow-neutral-200/50 dark:shadow-black/40 border border-neutral-100 dark:border-neutral-900'>
      <Image
        src='/images/hero8.jpg'
        alt='hero-1'
        width={600}
        height={300}
        priority
        className='img scale-animation'
      />
    </div>

    {/* Split Lower Previews */}
    <div className='grid grid-cols-2 gap-6 h-48'>
      <div className='relative rounded-2xl overflow-hidden shadow-lg border border-neutral-100 dark:border-neutral-900'>
        <Image
          src='/images/hero5.jpg'
          alt='hero-2'
          width={300}
          height={200}
          className='img scale-animation'
        />
      </div>
      <div className='relative rounded-2xl overflow-hidden shadow-lg border border-neutral-100 dark:border-neutral-900'>
        <Image
          src='/images/hero1.jpg'
          alt='hero-3'
          width={300}
          height={200}
          className='img scale-animation'
        />
      </div>
    </div>
  </div>
);