'use client';

import { Toaster } from 'react-hot-toast';

const Toast = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={12}
      toastOptions={{
        // Global High-Tech Premium Styling Frame
        className: 'rounded-none border text-xs tracking-wider uppercase font-sans font-light backdrop-blur-md transition-all duration-300',
        duration: 4000,
        style: {
          // Dynamic variables mapping directly over our layout contexts
          padding: '14px 20px',
          letterSpacing: '0.1em',
        },
        // Individual Context Variant Upgrades
        success: {
          style: {
            background: 'rgba(255, 255, 255, 0.9)',
            color: '#171717',
            borderColor: 'rgba(229, 229, 229, 0.8)',
            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)',
          },
          // Custom style injections if running the application in Dark Mode
          iconTheme: {
            primary: '#d97706', // Warm Champagne Gold Core accent indicator
            secondary: '#ffffff',
          },
        },
        error: {
          style: {
            background: 'rgba(255, 255, 255, 0.9)',
            color: '#171717',
            borderColor: 'rgba(239, 68, 68, 0.2)',
            boxShadow: '0 10px 30px -10px rgba(239,68,68,0.1)',
          },
          iconTheme: {
            primary: '#ef4444', // Tactical Laser Red Error token
            secondary: '#ffffff',
          },
        },
      }}
    />
  );
};

export default Toast;