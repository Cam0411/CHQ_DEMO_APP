import React, { forwardRef } from 'react';

interface NavigationTriggerProps {
  onClick: () => void;
  isOpen: boolean;
}

const NavigationTrigger = forwardRef<HTMLButtonElement, NavigationTriggerProps>(({ onClick, isOpen }, ref) => {
  return (
    <div className="flex items-center gap-4">
      <button 
        ref={ref}
        onClick={onClick}
        aria-label="Open Menu"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        className="flex items-center gap-3 group cursor-pointer"
      >
        <div className="relative w-10 h-10 flex items-center justify-center">
          <div className="absolute inset-0 bg-cyan-400 rounded-full scale-75 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          <div className="relative z-10 flex flex-col gap-1">
            <div className="w-4 h-0.5 bg-black" />
            <div className="w-4 h-0.5 bg-black" />
          </div>
        </div>
        <span className="font-display text-xs md:text-sm tracking-[0.3em] uppercase font-extrabold text-white group-hover:text-cyan-400 transition-colors">// MENU</span>
      </button>
    </div>
  );
});

NavigationTrigger.displayName = 'NavigationTrigger';

export default NavigationTrigger;
