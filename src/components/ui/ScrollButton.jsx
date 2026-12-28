import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import Portal from './Portal';
import { getAppScroller } from '../../context/ScrollContext';
import { useScrollActivity, useScrollThreshold } from '../../hooks/useScrollActivity';

const ScrollButton = () => {
  const buttonRef = useRef(null);
  const scrolling = useScrollActivity();
  const pastThreshold = useScrollThreshold(200);
  const visible = pastThreshold && !scrolling;

  const scrollToTop = () => {
    const el = getAppScroller();
    if (el) {
      el.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <Portal>
      <div ref={buttonRef} className="floating-button-fixed-right">
        <button
          onClick={scrollToTop}
          tabIndex={visible ? 0 : -1}
          className={`group relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl
                     bg-[#DFFF1F] text-[#0e0e0e]
                     border-2 border-[#0e0e0e]
                     shadow-[4px_4px_0_0_#0e0e0e]
                     hover:shadow-[6px_6px_0_0_#0e0e0e]
                     flex items-center justify-center
                     transition-all duration-300 ease-out
                     ${visible
                       ? 'opacity-100 pointer-events-auto' 
                       : 'opacity-0 pointer-events-none'
                     }
                     hover:scale-105 hover:-translate-y-1
                     active:scale-95`}
          aria-label="Ir al inicio"
        >
          <ArrowUp 
            className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 relative z-10 group-hover:-translate-y-0.5 transition-transform duration-200" 
            strokeWidth={3} 
          />
          
          <span className="hidden md:block absolute right-full mr-4 px-4 py-2.5
                           bg-gray-900/98 text-white text-sm font-bold
                           rounded-xl whitespace-nowrap
                           opacity-0 group-hover:opacity-100
                           translate-x-2 group-hover:translate-x-0
                           pointer-events-none
                           transition-all duration-200
                           shadow-xl border border-white/10">
            Ir al inicio
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45 w-2 h-2 bg-gray-900/98 border-r border-t border-white/10" />
          </span>
        </button>
      </div>
    </Portal>
  );
};

export default ScrollButton;
