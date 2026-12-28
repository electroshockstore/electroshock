import { Store, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../ui/textMotionObserver';

const PromoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const carouselRef = useRef(null);

  const centerMessages = [
    {
      icon: ShieldCheck,
      text: 'Sin señas ni pagos previos',
    },
    {
      icon: CheckCircle2,
      text: 'Revisás y pagás al momento',
    }
  ];

  useEffect(() => {
    if (!carouselRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { 
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    const carousel = carouselRef.current;
    if (!carousel) return;

    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion()) return undefined;

    let interval;
    const start = () => {
      if (interval || document.hidden) return;
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % centerMessages.length);
      }, 3000);
    };
    const stop = () => {
      clearInterval(interval);
      interval = undefined;
    };
    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [centerMessages.length, isVisible]);

  return (
    <div 
      ref={carouselRef} 
      className="sm:hidden w-full bg-slate-950 py-2 overflow-hidden relative border-y border-white/5"
      style={{
        willChange: isVisible ? 'transform' : 'auto',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden'
      }}
    >
      <div className="flex items-center justify-between px-3 gap-2">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Truck className="w-3.5 h-3.5 text-cyber-cyan flex-shrink-0" strokeWidth={2.5} />
          <span className="text-[10px] font-black tracking-tight uppercase text-gray-300 whitespace-nowrap">
            No envíos
          </span>
        </div>

        <div className="flex-1 flex justify-center overflow-hidden h-5 relative">
          {centerMessages.map((promo, idx) => {
            const Icon = promo.icon;
            const isActive = idx === currentIndex;
            
            return (
              <div
                key={idx}
                className={`flex items-center justify-center gap-1.5 h-5 absolute inset-0 transition-all duration-400 ease-out ${
                  isActive 
                    ? 'opacity-100 translate-y-0' 
                    : idx < currentIndex 
                      ? 'opacity-0 -translate-y-5' 
                      : 'opacity-0 translate-y-5'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-cyber-lime flex-shrink-0" strokeWidth={2.5} />
                <span className="text-[10px] font-black tracking-tight uppercase text-gray-200 whitespace-nowrap">
                  {promo.text}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Store className="w-3.5 h-3.5 text-cyber-cyan flex-shrink-0" strokeWidth={2.5} />
          <span className="text-[10px] font-black tracking-tight uppercase text-gray-300 whitespace-nowrap">
            Sin local
          </span>
        </div>
      </div>
    </div>
  );
};

export default PromoCarousel;
