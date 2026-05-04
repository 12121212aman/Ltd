import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
}: BeforeAfterSliderProps) {
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for fluid interaction
  const position = useMotionValue(50);
  const springPosition = useSpring(position, { stiffness: 300, damping: 30 });
  const clipPath = useTransform(springPosition, (val) => `inset(0 ${100 - val}% 0 0)`);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    position.set(percent);
  };

  const onMouseDown = () => setIsResizing(true);
  const onMouseUp = () => setIsResizing(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (isResizing) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  // Click to jump
  const handleClick = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden cursor-ew-resize select-none border-4 border-white shadow-2xl group"
      onMouseMove={onMouseMove}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
      onClick={handleClick}
    >
      {/* After Image (Background) */}
      <img 
        src={afterImage} 
        alt="After" 
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      
      {/* Before Image (Clipping) */}
      <motion.div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ clipPath }}
      >
        <img 
          src={beforeImage} 
          alt="Before" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </motion.div>

      {/* Labels */}
      <div className="absolute top-6 left-6 bg-brand-navy/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full pointer-events-none">
        {beforeLabel}
      </div>
      <div className="absolute top-6 right-6 bg-brand-orange/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full pointer-events-none">
        {afterLabel}
      </div>

      {/* Slider Handle */}
      <motion.div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
        style={{ left: useTransform(springPosition, (val) => `${val}%`) }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-brand-orange text-brand-orange">
          <div className="flex gap-0.5">
            <ChevronLeft size={20} />
            <ChevronRight size={20} />
          </div>
        </div>
      </motion.div>

      {/* Hint overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Drag to compare
      </div>
    </div>
  );
}
