import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

import Header from '@/components/Header/Header';
import './globals.css';
import Footer from '@/components/Footer/Footer';
import { ThemeProvider } from '@/context/themeContext';
import { NextAuthProvider } from '@/components/AuthProvider/AuthProvider';
import Toast from '@/components/Toast/Toast';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  style: ['italic', 'normal'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Oakscity Hotels | Explore Our Exquisite Skyline Collections',
  description: 'Experience an Exquisite Hotel Immersed in Rich History and Timeless Elegance.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className='scroll-smooth'>
      <head>
        <link
          rel='stylesheet'
          href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css'
          crossOrigin='anonymous'
        />
      </head>
      <body 
        className={`${poppins.className} antialiased bg-white dark:bg-[#07090e] text-neutral-900 dark:text-neutral-100 min-h-screen flex flex-col transition-colors duration-500`}
      >
        <NextAuthProvider>
          <ThemeProvider>
            <Toast />
            <main className='flex-grow font-normal selection:bg-cyan-500/30 selection:text-cyan-900 dark:selection:text-cyan-200'>
              <Header />
              {children}
              <Footer />
            </main>
          </ThemeProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}