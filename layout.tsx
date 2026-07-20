import { Poppins } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata = {
  title: 'OaksCity Hotel | CityView',
  description:
    'OaksCity Hotel is a premier CityView property offering skyline rooms, modern amenities, and effortless online booking.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
