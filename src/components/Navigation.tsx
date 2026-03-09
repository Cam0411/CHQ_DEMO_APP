import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { Page } from '../types';
import NavigationTrigger from './navigation/NavigationTrigger';
import NavigationMenu from './navigation/NavigationMenu';
import NavigationBrand from './navigation/NavigationBrand';

const Navigation = ({ activePage, setActivePage }: { activePage: Page, setActivePage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);

  const menuItems: { id: Page, label: string }[] = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'creative', label: 'Creative - Media - Video' },
    { id: 'ads', label: 'Ads Performance' },
    { id: 'systems', label: 'Hệ thống quản lý' },
    { id: 'ecommerce', label: 'Vận hành Ecommerce' },
    { id: 'web', label: 'Creative Website' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      setTimeout(() => firstItemRef.current?.focus(), 100);
    } else {
      window.removeEventListener('keydown', handleEscape);
      triggerRef.current?.focus();
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <>
      <nav 
        aria-label="Main Navigation"
        className="fixed top-0 left-0 w-full z-[100] px-6 md:px-8 py-8 flex justify-between items-center"
      >
        <NavigationTrigger 
          ref={triggerRef}
          isOpen={isOpen}
          onClick={() => setIsOpen(true)}
        />

        <div className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.4em] font-black text-white">
          <a href="mailto:hi@chq.agency" className="hover:text-cyan-400 transition-colors">hi@chq.agency</a>
          <a href="tel:+1.855.362.7328" className="hover:text-cyan-400 transition-colors">+1.855.362.7328</a>
        </div>

        <NavigationBrand />
      </nav>

      <AnimatePresence>
        {isOpen && (
          <NavigationMenu 
            ref={firstItemRef}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            activePage={activePage}
            setActivePage={setActivePage}
            menuItems={menuItems}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
