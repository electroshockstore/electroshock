import { useRef, useState, useEffect } from 'react';
import SlotCard from './SlotCard';
import { CATEGORIES } from './constants';

const SlotList = ({ selectedCategory, getComponent, onCategoryChange, onRemove }) => {
  const scrollRef = useRef(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return undefined;

    let frame = 0;
    let ticking = false;
    const measure = () => {
      const { scrollHeight, clientHeight, scrollTop } = scrollElement;
      const hasScroll = scrollHeight > clientHeight;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 10;
      setShowScrollIndicator(hasScroll && !isAtBottom);
    };
    const schedule = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(() => {
        ticking = false;
        frame = 0;
        measure();
      });
    };

    measure();
    scrollElement.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(schedule);
    observer?.observe(scrollElement);

    return () => {
      cancelAnimationFrame(frame);
      scrollElement.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
    };
  }, []);

  return (
    <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
      <div
        ref={scrollRef}
        className="sidebar-scroll"
        style={{ 
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: '12px',
          paddingBottom: '60px',
          minHeight: 0
        }}
      >
        <p className="pcb-mono" style={{
          margin: '0 0 4px 4px', 
          fontSize: 9, 
          fontWeight: 700,
          letterSpacing: '0.08em', 
          color: 'rgba(14,14,14,0.5)', 
          textTransform: 'uppercase',
          fontFamily: "'Roboto Mono', monospace",
        }}>
          — Componentes
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {CATEGORIES.map((category, idx) => (
            <div
              key={category.key}
              className="slot-card"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <SlotCard
                category={category}
                component={getComponent(category.buildKey)}
                isSelected={selectedCategory === category.key}
                onClick={() => onCategoryChange(category.key)}
                onRemove={() => onRemove(category.key)}
              />
            </div>
          ))}
        </div>
      </div>

      {showScrollIndicator && (
        <div 
          className="scroll-indicator"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 40,
            background: 'linear-gradient(to top, #e4e4e4 0%, transparent 100%)',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: 8
          }}
        >
          <div style={{
            display: 'flex',
            gap: 2,
            animation: 'bounce 2s infinite'
          }}>
            <div style={{ width: 4, height: 4, background: 'rgba(14,14,14,0.35)' }} />
            <div style={{ width: 4, height: 4, background: 'rgba(14,14,14,0.35)' }} />
            <div style={{ width: 4, height: 4, background: 'rgba(14,14,14,0.35)' }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SlotList;
