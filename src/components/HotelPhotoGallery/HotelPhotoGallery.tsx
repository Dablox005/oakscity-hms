'use client';

import { FC, useState } from 'react';
import Image from 'next/image';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { MdClose } from 'react-icons/md';

const HotelPhotoGallery: FC<{ photos: string[] }> = ({ photos }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);

  if (!photos || photos.length === 0 || !photos[0]) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-8 text-center text-neutral-400">
        No images available for this room setup.
      </div>
    );
  }

  const getAbsolutePath = (url: string) => {
    if (!url) return '';
    return url.startsWith('/') || url.startsWith('http') ? url : `/${url}`;
  };

  const openModal = (index: number) => {
    setCurrentPhotoIndex(index);
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const handlePrevious = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentPhotoIndex(prev => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentPhotoIndex(prev => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const totalPhotos = photos.length;
  const displayPhotos = photos.slice(1, 4); // Safely grabs up to 3 side slots
  const remainingPhotosCount = totalPhotos - 4;

  return (
    <div className='container mx-auto max-w-7xl px-4 py-8 bg-white dark:bg-[#0f1115] transition-colors duration-300'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-4 relative'>
        
        {/* Main Immersive Showcase Feature Image */}
        {/* onClick parameter to open the correct active slide state */}
        <div 
          className='md:col-span-7 h-[300px] md:h-[500px] relative rounded-lg overflow-hidden cursor-pointer group shadow-lg'
          onClick={() => openModal(currentPhotoIndex)}
        >
          
          <Image
            src={getAbsolutePath(photos[currentPhotoIndex]) || '/images/hero3.jpg'}
            alt='Hotel primary showcase view'
            fill
            sizes='(max-w: 768px) 100vw, 700px'
            priority
            className='object-cover transition-transform duration-700 ease-out group-hover:scale-102'
          />
          <div className='absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300' />
        </div>

        {/* Right Multi-Layer Grid Gallery (Hidden on Mobile) */}
        <div className='hidden md:grid md:col-span-5 grid-cols-2 grid-rows-2 gap-4 h-[500px]'>
          {displayPhotos.map((photoUrl, index) => {
            const actualIndex = index + 1;
            const isLastSlot = index === 2 && remainingPhotosCount > 0;
            const fallbackUrl = getAbsolutePath(photoUrl) || '/images/hero6.jpg';

            if (isLastSlot) {
              return (
                <div
                  key={fallbackUrl + index}
                  className='relative row-span-1 col-span-2 rounded-lg overflow-hidden cursor-pointer group'
                  onClick={() => openModal(3)}
                >
                  <Image
                    fill
                    sizes='350px'
                    src={getAbsolutePath(photos[3]) || '/images/hero8.jpg'}
                    alt='Additional luxury suite perspective'
                    className='object-cover'
                  />
                  <div className='absolute inset-0 flex flex-col justify-center items-center bg-black/40 backdrop-blur-sm text-white group-hover:bg-black/50 transition-all duration-300'>
                    <span className='text-2xl font-light font-serif'>+ {remainingPhotosCount}</span>
                    <span className='text-[10px] font-semibold tracking-widest uppercase mt-1 opacity-80'>View Gallery</span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={fallbackUrl + index}
                className={`relative rounded-lg overflow-hidden cursor-pointer group shadow-sm ${
                  index === 2 ? 'col-span-2 row-span-1' : 'col-span-1 row-span-1'
                }`}
                onClick={() => openModal(actualIndex)}
              >
                <Image
                  fill
                  sizes='250px'
                  src={fallbackUrl}
                  alt={`Interior detailed image ${actualIndex + 1}`}
                  className='object-cover transition-transform duration-500 group-hover:scale-105'
                />
                <div className='absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300' />
              </div>
            );
          })}
        </div>

        {/* Mobile Slide Control Bar Layout */}
        <div className='md:hidden flex justify-between items-center px-2 py-3 text-sm text-neutral-600 dark:text-neutral-400 font-light tracking-wider'>
          <div className='flex space-x-6 items-center bg-neutral-100 dark:bg-neutral-900 px-4 py-2 rounded-full'>
            <FaArrowLeft className='cursor-pointer text-xs hover:text-amber-500' onClick={() => handlePrevious()} />
            <span className='text-xs tabular-nums font-medium border-x border-neutral-200 dark:border-neutral-800 px-4'>
              {currentPhotoIndex + 1} / {totalPhotos}
            </span>
            <FaArrowRight className='cursor-pointer text-xs hover:text-amber-500' onClick={() => handleNext()} />
          </div>
          <button 
            onClick={() => openModal(currentPhotoIndex)}
            className='text-xs uppercase tracking-widest text-amber-600 font-semibold dark:text-amber-500'
          >
            Expand
          </button>
        </div>

      </div>

      {/* Fullscreen Lightbox Modal Overlay */}
      {showModal && (
        <div className='fixed inset-0 w-full h-full flex items-center justify-center bg-neutral-950/95 z-[100] backdrop-blur-md transition-opacity duration-300'>
          
          <div className='absolute top-0 inset-x-0 p-6 flex justify-between items-center text-white z-[110]'>
            <span className='text-xs uppercase tracking-[0.2em] font-light text-neutral-400 tabular-nums'>
              OaksCity Portfolio Container — <span className='text-neutral-200'>{currentPhotoIndex + 1} of {totalPhotos}</span>
            </span>
            <button 
              className='p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors focus:outline-none'
              onClick={closeModal}
              aria-label='Close interactive viewer'
            >
              <MdClose className='text-2xl' />
            </button>
          </div>

          <div className='relative w-full max-w-5xl h-[70vh] px-4 flex items-center justify-center' onClick={closeModal}>
            <div 
              className='relative w-full h-full rounded-md overflow-hidden shadow-2xl'
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={getAbsolutePath(photos[currentPhotoIndex]) || '/images/hero1.jpg'}
                alt='Expanded viewport view'
                fill
                priority
                className='object-contain'
              />
            </div>

            <button
              onClick={(e) => handlePrevious(e)}
              className='absolute left-8 p-4 rounded-full bg-neutral-900/40 hover:bg-neutral-900/80 text-white border border-white/5 transition-all focus:outline-none backdrop-blur-sm'
              aria-label='Previous layout slide'
            >
              <FaArrowLeft className='text-sm' />
            </button>

            <button
              onClick={(e) => handleNext(e)}
              aria-label='Next layout slide'
              className='absolute right-8 p-4 rounded-full bg-neutral-900/40 hover:bg-neutral-900/80 text-white border border-white/5 transition-all focus:outline-none backdrop-blur-sm'
            >
              <FaArrowRight className='text-sm' />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default HotelPhotoGallery;