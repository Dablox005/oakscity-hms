'use client';

const NewsLetter = () => {
  return (
    <section className='container mx-auto max-w-7xl px-6 py-12 transition-colors duration-300'>
      <div className='bg-neutral-900 dark:bg-[#13161c] border border-neutral-800 rounded-lg text-white px-6 py-16 md:py-24 flex flex-col justify-center items-center shadow-2xl relative overflow-hidden'>
        
        {/* Subtle Decorative Architectural Background Lines */}
        <div className='absolute inset-0 opacity-[0.02] dark:opacity-[0.05] pointer-events-none'>
          <div className='absolute left-1/4 top-0 bottom-0 w-[1px] bg-white' />
          <div className='absolute right-1/4 top-0 bottom-0 w-[1px] bg-white' />
        </div>

        {/* Top Accent Subtitle */}
        <p className='text-[10px] font-semibold tracking-[0.3em] uppercase text-amber-500 text-center mb-4'>
          The OaksCity Circle
        </p>
        
        {/* Editorial Primary Header */}
        <h6 className='font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-center max-w-2xl leading-tight'>
          Receive Curated Privileges <br />
          <span className='font-normal italic text-neutral-300'>& Metropolitan Stories</span>
        </h6>
        
        <p className='text-xs md:text-sm font-light text-neutral-400 text-center mt-4 max-w-md leading-relaxed'>
          Subscribe to gain priority access to penthouse releases, private rooftop event keys, and exclusive seasonal member rates.
        </p>

        {/* Minimalist Premium Form Block */}
        <form 
          className='w-full max-w-xl flex flex-col sm:flex-row items-center gap-6 pt-12'
          onSubmit={(e) => e.preventDefault()}
        >
          <div className='relative w-full flex-1'>
            <input
              type='email'
              required
              placeholder='Enter your corporate email address'
              className='w-full bg-transparent h-12 border-b border-neutral-700 focus:border-amber-500 text-sm font-light text-white placeholder:text-neutral-500 focus:outline-none pb-2 transition-colors duration-300 rounded-none'
            />
          </div>
          
          <button 
            type='submit' 
            className='w-full sm:w-auto px-8 py-3.5 bg-white text-neutral-900 hover:bg-amber-500 hover:text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 focus:outline-none rounded-none shrink-0'
          >
            Request Invitation
          </button>
        </form>

      </div>
    </section>
  );
};

export default NewsLetter;