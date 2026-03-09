import React, { forwardRef } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { Page } from '../../types';
import NavigationFooter from './NavigationFooter';
import { smoothScroll } from '../../utils/scroll';

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: Page;
  setActivePage: (p: Page) => void;
  menuItems: { id: Page, label: string }[];
}

const NavigationMenu = forwardRef<HTMLButtonElement, NavigationMenuProps>(({ isOpen, onClose, activePage, setActivePage, menuItems }, ref) => {
  const handleItemClick = (id: Page) => {
    if (activePage === 'home') {
      // If we are on home page, scroll to the section
      onClose();
      // Small delay to allow menu exit animation to start or just scroll
      setTimeout(() => {
        smoothScroll(id, 800);
      }, 100);
    } else {
      // If we are on another page, switch to home and then scroll or just switch
      // The requirement specifically mentions sections on the Home page.
      // If we switch to home, we might want to scroll to that section after it mounts.
      setActivePage('home');
      onClose();
      setTimeout(() => {
        smoothScroll(id, 800);
      }, 600); // Wait for page transition
    }
  };

  return (
    <motion.div 
      id="main-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-[200] flex flex-col md:flex-row"
    >
      <div className="flex-1 p-8 md:p-24 flex flex-col justify-center overflow-y-auto">
        <button 
          onClick={onClose}
          aria-label="Close Menu"
          className="absolute top-6 md:top-12 right-6 md:right-12 p-2 md:p-4 hover:rotate-90 transition-transform duration-500 z-10"
        >
          <X className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1} />
        </button>

        <div className="flex flex-col gap-1 md:gap-2 mb-8 md:mb-0">
          {menuItems.map((item, idx) => (
            <motion.button
              key={item.id}
              ref={idx === 0 ? ref : null}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => handleItemClick(item.id)}
              aria-label={`Go to ${item.label} page`}
              className="group relative text-left py-2 md:py-4"
            >
              <span className="absolute -left-6 md:-left-12 top-1/2 -translate-y-1/2 text-[8px] md:text-xs font-mono opacity-0 group-hover:opacity-40 transition-opacity" aria-hidden="true">0{idx}</span>
              <span className={`font-display text-2xl sm:text-4xl md:text-[3.5vw] uppercase tracking-tighter leading-[0.8] transition-all duration-500 glitch-hover ${activePage === item.id ? 'text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]' : 'text-white hover:text-cyan-400 group-hover:skew-x-[-15deg]'}`}>
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>

        <NavigationFooter isMobile={true} />
      </div>

      <NavigationFooter />
    </motion.div>
  );
});

NavigationMenu.displayName = 'NavigationMenu';

export default NavigationMenu;
