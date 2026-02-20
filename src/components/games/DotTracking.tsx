import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface GameProps {
  level: number;
  onComplete: (accuracy: number) => void;
}

export const DotTracking: React.FC<GameProps> = ({ level, onComplete }) => {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const startTime = useRef(Date.now());
  const duration = 30000; // 30 seconds

  useEffect(() => {
    const interval = setInterval(() => {
      const speed = 1 + level * 0.5;
      setPos(prev => ({
        x: Math.max(10, Math.min(90, prev.x + (Math.random() - 0.5) * 10 * speed)),
        y: Math.max(10, Math.min(90, prev.y + (Math.random() - 0.5) * 10 * speed)),
      }));
    }, 1000 / (2 + level));

    const timer = setTimeout(() => {
      onComplete(hits / (hits + misses || 1) * 100);
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [level, hits, misses, onComplete]);

  const handleDotClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHits(h => h + 1);
  };

  const handleContainerClick = () => {
    setMisses(m => m + 1);
  };

  const timeLeft = Math.max(0, Math.ceil((duration - (Date.now() - startTime.current)) / 1000));

  return (
    <div 
      ref={containerRef}
      onClick={handleContainerClick}
      className="relative w-full h-[400px] bg-gray-100 rounded-3xl overflow-hidden cursor-crosshair border-4 border-dashed border-gray-300"
    >
      <div className="absolute top-4 right-4 text-2xl font-bold text-gray-400">
        {timeLeft}s
      </div>
      <motion.div
        animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        transition={{ type: 'spring', damping: 15, stiffness: 100 }}
        onClick={handleDotClick}
        className="absolute w-12 h-12 bg-[#FF6B6B] rounded-full shadow-lg flex items-center justify-center cursor-pointer"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="w-4 h-4 bg-white rounded-full opacity-50" />
      </motion.div>
      
      <div className="absolute bottom-4 left-4 flex gap-4">
        <div className="text-green-500 font-bold">Hits: {hits}</div>
        <div className="text-red-500 font-bold">Misses: {misses}</div>
      </div>
    </div>
  );
};
