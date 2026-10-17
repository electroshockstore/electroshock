import { useState } from 'react';

const QuestionMarkIcon = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setMousePos({ x, y });
  };

  const rotateY = mousePos.x * 20;
  const rotateX = -mousePos.y * 15;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMousePos({ x: 0, y: 0 }); }}
      className="relative w-full h-full"
      style={{
        transform: `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${isHovered ? 1.08 : 1})`,
      }}
    >
      {/* Orbit rings */}
      <div className="absolute left-1/2 top-1/2 rounded-full pointer-events-none border border-[#c8f519]/40 -translate-x-1/2 -translate-y-1/2 w-[82%] h-[82%] animate-icon-spin motion-reduce:animate-none perf-low:animate-none" />
      <div className="absolute left-1/2 top-1/2 rounded-full pointer-events-none border border-[#c8f519]/40 -translate-x-1/2 -translate-y-1/2 w-[104%] h-[104%] border-dashed opacity-50 animate-icon-spin-rev motion-reduce:animate-none perf-low:animate-none" />

      <svg
        viewBox="0 0 200 240"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 12px 40px rgba(200,245,25,0.6)) drop-shadow(0 0 60px rgba(200,245,25,0.35))' }}
      >
        <defs>
          <linearGradient id="qGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c8f519" />
            <stop offset="40%" stopColor="#9dc400" />
            <stop offset="100%" stopColor="#4a5e00" />
          </linearGradient>
          <linearGradient id="qGradSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0e0e0e" />
            <stop offset="100%" stopColor="#4a5e00" />
          </linearGradient>
        </defs>
        
        {/* 3D depth layers */}
        <ellipse cx="102" cy="208" rx="17" ry="15" fill="url(#qGradSide)" />
        <path
          d="M 68 74 Q 64 42 100 30 Q 148 16 152 54 Q 158 84 132 98 Q 118 108 112 122 L 108 148"
          fill="none"
          stroke="#0e0e0e"
          strokeWidth="30"
          strokeLinecap="round"
          transform="translate(4, 5)"
        />
        
        {/* Main question mark */}
        <path
          d="M 68 74 Q 64 42 100 30 Q 148 16 152 54 Q 158 84 132 98 Q 118 108 112 122 L 108 148"
          fill="none"
          stroke="url(#qGrad)"
          strokeWidth="30"
          strokeLinecap="round"
        />
        
        {/* Highlight */}
        <path
          d="M 72 72 Q 70 48 100 36 Q 140 24 146 54"
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        
        {/* Dot */}
        <ellipse cx="100" cy="196" rx="17" ry="16" fill="url(#qGrad)" />
        <ellipse cx="95" cy="190" rx="7" ry="5" fill="rgba(255,255,255,0.4)" />
        
        {/* Specular highlight */}
        <circle cx="88" cy="56" r="6" fill="rgba(255,255,255,0.5)" />
      </svg>

      {/* Floating particles */}
      <div className="absolute w-1.5 h-1.5 bg-[#c8f519] border border-[#0e0e0e] pointer-events-none top-[5%] left-[6%] animate-icon-float-1 motion-reduce:animate-none perf-low:animate-none" />
      <div className="absolute w-1.5 h-1.5 bg-[#c8f519] border border-[#0e0e0e] pointer-events-none top-[12%] right-[6%] animate-icon-float-2 motion-reduce:animate-none perf-low:animate-none" />
      <div className="absolute w-1.5 h-1.5 bg-[#c8f519] border border-[#0e0e0e] pointer-events-none bottom-[14%] left-[9%] animate-icon-float-3 motion-reduce:animate-none perf-low:animate-none" />
      <div className="absolute w-1.5 h-1.5 bg-[#c8f519] border border-[#0e0e0e] pointer-events-none bottom-[7%] right-[11%] animate-icon-float-4 motion-reduce:animate-none perf-low:animate-none" />
    </div>
  );
};

export default QuestionMarkIcon;
