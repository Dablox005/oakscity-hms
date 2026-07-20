'use client';

import { FC } from 'react';

type Props = {
  isOpen: boolean;
};

const BackDrop: FC<Props> = ({ isOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-[60] w-screen h-screen transition-all duration-500 ease-in-out ${
        isOpen
          ? 'opacity-100 visible bg-neutral-950/40 dark:bg-[#020304]/70 backdrop-blur-md'
          : 'opacity-0 invisible pointer-events-none backdrop-blur-none'
        // Hardware-accelerated transitions prevent rough snapping layouts
      }`}
      aria-hidden='true'
    />
  );
};

export default BackDrop;