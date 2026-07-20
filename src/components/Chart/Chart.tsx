'use client';

import {
  Chart as ChartJS,
  Tooltip,
  CategoryScale,
  LinearScale,
  BarElement,
  ScriptableContext,
} from 'chart.js';
import { FC } from 'react';
import { Bar } from 'react-chartjs-2';

import { Booking } from '@/models/booking';

ChartJS.register(Tooltip, CategoryScale, LinearScale, BarElement);

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.95)', // Deep midnight slate box
      titleFont: { family: 'ui-sans-serif, system-ui', size: 11, weight: 'bold' as const },
      bodyFont: { family: 'ui-sans-serif, system-ui', size: 12 },
      padding: 12,
      borderColor: '#06b6d4', // Vibrant neon cyan tooltip accent border
      borderWidth: 1.5,
      cornerRadius: 8,
      displayColors: false,
      callbacks: {
        label: function (context: any) {
          return ` Total Spent: $${context.raw.toLocaleString()}`;
        },
      },
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: '#94a3b8', // Slate gray text
        font: {
          family: 'ui-sans-serif, system-ui, sans-serif',
          size: 11,
          weight: '500' as const,
        },
      },
    },
    y: {
      grid: {
        color: 'rgba(148, 163, 184, 0.12)', // Subtle city gridlines
      },
      ticks: {
        color: '#94a3b8',
        font: {
          size: 11,
        },
        callback: function (value: any) {
          return `$${value}`;
        },
      },
    },
  },
};

const Chart: FC<{ userBookings: Booking[] }> = ({ userBookings }) => {
  const labels = userBookings.map(booking => booking.hotelRoom.name);
  const amountSpent = userBookings.map(booking => booking.totalPrice);

  return (
    <div className='w-full h-[360px] p-6 bg-white dark:bg-[#0b0f17] border border-neutral-100 dark:border-slate-900/60 rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-black/60 transition-all duration-300 relative overflow-hidden group'>
      
      {/* Decorative Neon Ambient Glow in Background */}
      <div className='absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none' />

      {/* Header with City Style Colors */}
      <div className='flex justify-between items-center mb-6'>
        <div className='flex flex-col space-y-1'>
          <span className='text-[11px] font-bold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 uppercase'>
            Skyline Account Activity
          </span>
          <h4 className='text-lg font-semibold text-slate-800 dark:text-slate-100'>
            Booking Expenditure
          </h4>
        </div>
        <div className='flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 text-xs font-medium'>
          <span className='w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse' />
          Live Ledger
        </div>
      </div>

      {/* Dynamic Canvas Area */}
      <div className='relative w-full h-[250px]'>
        <Bar
          options={options}
          data={{
            labels,
            datasets: [
              {
                label: 'Amount spent',
                data: amountSpent,
                borderRadius: 6, // Smooth rounded premium bar corners
                borderSkipped: false,
                // Creates a vivid, eye-catching cityscape gradient on the bars
                backgroundColor: (context: ScriptableContext<'bar'>) => {
                  const ctx = context.chart.ctx;
                  const gradient = ctx.createLinearGradient(0, 0, 0, 250);
                  gradient.addColorStop(0, '#06b6d4'); // Electric Cyan
                  gradient.addColorStop(0.5, '#4f46e5'); // Deep Indigo
                  gradient.addColorStop(1, '#312e81'); // Midnight Navy
                  return gradient;
                },
                hoverBackgroundColor: (context: ScriptableContext<'bar'>) => {
                  const ctx = context.chart.ctx;
                  const gradient = ctx.createLinearGradient(0, 0, 0, 250);
                  gradient.addColorStop(0, '#22d3ee'); // Brighter pop on hover
                  gradient.addColorStop(1, '#4f46e5');
                  return gradient;
                },
              },
            ],
          }}
        />
      </div>

    </div>
  );
};

export default Chart;