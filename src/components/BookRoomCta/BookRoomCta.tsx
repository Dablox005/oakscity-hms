'use client';

import { Dispatch, FC, SetStateAction } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type Props = {
  checkinDate: Date | null;
  setCheckinDate: Dispatch<SetStateAction<Date | null>>;
  checkoutDate: Date | null;
  setCheckoutDate: Dispatch<SetStateAction<Date | null>>;
  setAdults: Dispatch<SetStateAction<number>>;
  setNoOfChildren: Dispatch<SetStateAction<number>>;
  calcMinCheckoutDate: () => Date | null;
  price: number;
  discount: number;
  adults: number;
  noOfChildren: number;
  specialNote: string;
  isBooked: boolean;
  handleBookNowClick: () => void;
};

const BookRoomCta: FC<Props> = props => {
  const {
    price,
    discount,
    specialNote,
    checkinDate,
    setCheckinDate,
    checkoutDate,
    setCheckoutDate,
    calcMinCheckoutDate,
    setAdults,
    setNoOfChildren,
    adults,
    noOfChildren,
    isBooked,
    handleBookNowClick,
  } = props;

  // 🚀 Force clean data types to eliminate NaN, undefined, or string arithmetic bugs
  const safePrice = Number(price) || 0;
  const safeDiscount = Number(discount) || 0;

  // Process raw numeric discount rates dynamically and cleanly format them
  const discountPrice = safeDiscount > 0 ? safePrice - (safePrice * safeDiscount) / 100 : safePrice;

  const calcNoOfDays = () => {
    if (!checkinDate || !checkoutDate) return 0;
    const timeDiff = new Date(checkoutDate).getTime() - new Date(checkinDate).getTime();
    return Math.ceil(timeDiff / (24 * 60 * 60 * 1000));
  };

  const totalDays = calcNoOfDays();
  const grandTotal = totalDays * discountPrice;

  return (
    <div className='p-6 bg-white dark:bg-[#0a0c10] border border-neutral-100 dark:border-neutral-900 rounded-lg shadow-xl dark:shadow-black/40 text-neutral-800 dark:text-neutral-200 transition-all duration-300'>
      
      {/* Upper Terminal Core Rate Metrics Panel */}
      <div className='mb-6 pb-6 border-b border-neutral-100 dark:border-neutral-900'>
        <span className='font-mono text-[9px] tracking-[0.2em] uppercase text-neutral-400 dark:text-neutral-500 block mb-1'>
          [ ACCREDITED_RATE_TIER ]
        </span>
        <div className='flex items-baseline justify-between flex-wrap gap-2'>
          <div className='flex items-baseline gap-2'>
            <span className={`font-serif text-3xl font-medium tracking-tight tabular-nums ${safeDiscount > 0 ? 'line-through text-neutral-300 dark:text-neutral-600 text-xl' : 'text-neutral-900 dark:text-neutral-50'}`}>
              ${safePrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            {safeDiscount > 0 && (
              <span className='font-serif text-3xl font-semibold tracking-tight text-amber-600 dark:text-amber-500 tabular-nums'>
                ${discountPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            )}
          </div>
          {safeDiscount > 0 && (
            <span className='font-mono text-[10px] tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase rounded-sm'>
              -{safeDiscount}% COMP
            </span>
          )}
        </div>
      </div>

      {/* Narrative Operational Alert Details */}
      {specialNote && (
        <p className='text-xs font-light leading-relaxed text-neutral-500 dark:text-neutral-400 mb-6 bg-neutral-50 dark:bg-[#0d1015]/60 p-3 border border-neutral-100 dark:border-neutral-900/40 rounded-sm'>
          {specialNote}
        </p>
      )}

      {/* Date Processing Submatrix Grid Wrapper */}
      <div className='space-y-4'>
        <div className='flex gap-4'>
          <div className='w-1/2 flex flex-col space-y-1.5'>
            <label htmlFor='check-in-date' className='font-mono text-[9px] tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500'>
              INBOUND_DATE
            </label>
            <div className='relative dark-datepicker-wrapper'>
              <DatePicker
                selected={checkinDate}
                onChange={date => setCheckinDate(date)}
                dateFormat='dd / MM / yyyy'
                minDate={new Date()}
                id='check-in-date'
                placeholderText='Select target entry'
                className='w-full bg-neutral-50 dark:bg-[#0d1015] border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs rounded-sm p-3 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 transition-colors duration-300'
              />
            </div>
          </div>

          <div className='w-1/2 flex flex-col space-y-1.5'>
            <label htmlFor='check-out-date' className='font-mono text-[9px] tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500'>
              OUTBOUND_DATE
            </label>
            <div className='relative dark-datepicker-wrapper'>
              <DatePicker
                selected={checkoutDate}
                onChange={date => setCheckoutDate(date)}
                dateFormat='dd / MM / yyyy'
                disabled={!checkinDate}
                minDate={calcMinCheckoutDate()}
                id='check-out-date'
                placeholderText='Select target exit'
                className='w-full bg-neutral-50 dark:bg-[#0d1015] border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs rounded-sm p-3 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed'
              />
            </div>
          </div>
        </div>

        {/* Occupancy Structural Load Parameters */}
        <div className='flex gap-4'>
          <div className='w-1/2 flex flex-col space-y-1.5'>
            <label htmlFor='adults' className='font-mono text-[9px] tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500'>
              ADULT_METRIC
            </label>
            <input
              type='number'
              id='adults'
              value={adults}
              onChange={e => setAdults(Math.max(1, +e.target.value))}
              min={1}
              max={5}
              className='w-full bg-neutral-50 dark:bg-[#0d1015] border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs rounded-sm p-3 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 transition-colors duration-300'
            />
          </div>

          <div className='w-1/2 flex flex-col space-y-1.5'>
            <label htmlFor='children' className='font-mono text-[9px] tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500'>
              CHILD_METRIC
            </label>
            <input
              type='number'
              id='children'
              value={noOfChildren}
              onChange={e => setNoOfChildren(Math.max(0, +e.target.value))}
              min={0}
              max={3}
              className='w-full bg-neutral-50 dark:bg-[#0d1015] border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs rounded-sm p-3 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 transition-colors duration-300'
            />
          </div>
        </div>
      </div>

      {/* Aggregated Final Dynamic Accounting Ledger Block */}
      {totalDays > 0 && (
        <div className='mt-6 p-4 border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#0c0e12]/50 rounded-sm flex justify-between items-center transition-all duration-300 animate-fadeIn'>
          <div className='space-y-0.5'>
            <span className='font-mono text-[9px] tracking-wider uppercase text-neutral-400 dark:text-neutral-500 block'>
              SUBTOTAL TRANSACTION
            </span>
            <p className='text-xs font-light text-neutral-500 dark:text-neutral-400'>
              ${discountPrice.toFixed(2)} &times; {totalDays} {totalDays === 1 ? 'Night' : 'Nights'}
            </p>
          </div>
          <div className='text-right'>
            <span className='font-serif text-xl font-semibold text-neutral-900 dark:text-neutral-50 tabular-nums block'>
              ${grandTotal.toFixed(2)}
            </span>
            <span className='font-mono text-[8px] tracking-widest uppercase text-amber-500 block'>EST_TOTAL_GROSS</span>
          </div>
        </div>
      )}

      {/* Global Interface Commitment Action Button */}
      <button
        disabled={isBooked}
        onClick={handleBookNowClick}
        className='w-full mt-6 py-4 rounded-none font-mono text-xs font-bold tracking-[0.2em] uppercase text-white dark:text-neutral-950 bg-neutral-950 dark:bg-neutral-50 border border-neutral-950 dark:border-neutral-50 hover:bg-amber-600 hover:border-amber-600 dark:hover:bg-amber-500 dark:hover:border-amber-500 hover:text-white dark:hover:text-neutral-900 disabled:bg-neutral-100 dark:disabled:bg-neutral-900/60 disabled:border-neutral-200 dark:disabled:border-neutral-900 disabled:text-neutral-400 dark:disabled:text-neutral-600 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none'
      >
        {isBooked ? 'SERIAL_RESERVED // LOCK_OUT' : 'INITIALIZE_BOOKING_SEQUENCE'}
      </button>

    </div>
  );
};

export default BookRoomCta;