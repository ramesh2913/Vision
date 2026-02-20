import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../UI';

interface GameProps {
  level: number;
  onComplete: (accuracy: number) => void;
}

const SHAPES = ['circle', 'square', 'triangle', 'star'];

export const ShapeRecognition: React.FC<GameProps> = ({ level, onComplete }) => {
  const [targetShape, setTargetShape] = useState('');
  const [options, setOptions] = useState<string[]>([]);
  const [rounds, setRounds] = useState(0);
  const [hits, setHits] = useState(0);
  const maxRounds = 10;

  const generateRound = () => {
    const target = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    setTargetShape(target);
    setOptions([...SHAPES].sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateRound();
  }, []);

  const handleSelect = (shape: string) => {
    if (shape === targetShape) setHits(h => h + 1);
    
    if (rounds + 1 >= maxRounds) {
      onComplete(((hits + (shape === targetShape ? 1 : 0)) / maxRounds) * 100);
    } else {
      setRounds(r => r + 1);
      generateRound();
    }
  };

  const contrast = Math.max(0.1, 1 - (level * 0.15));

  return (
    <div className="flex flex-col items-center gap-8 p-4">
      <div className="text-xl font-bold text-gray-500">Find the matching shape!</div>
      
      <div 
        className="w-32 h-32 flex items-center justify-center bg-white rounded-2xl shadow-inner border-2 border-gray-100"
        style={{ opacity: contrast }}
      >
        <ShapeIcon type={targetShape} size={64} className="text-[#FF6B6B]" />
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
        {options.map((shape) => (
          <Button
            key={shape}
            variant="outline"
            onClick={() => handleSelect(shape)}
            className="h-24 flex items-center justify-center border-4"
          >
            <ShapeIcon type={shape} size={40} />
          </Button>
        ))}
      </div>

      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <motion.div 
          className="bg-[#4ECDC4] h-full"
          initial={{ width: 0 }}
          animate={{ width: `${(rounds / maxRounds) * 100}%` }}
        />
      </div>
    </div>
  );
};

const ShapeIcon = ({ type, size, className }: { type: string; size: number; className?: string }) => {
  switch (type) {
    case 'circle': return <div className={className} style={{ width: size, height: size, borderRadius: '50%', backgroundColor: 'currentColor' }} />;
    case 'square': return <div className={className} style={{ width: size, height: size, backgroundColor: 'currentColor' }} />;
    case 'triangle': return (
      <div className={className} style={{ 
        width: 0, height: 0, 
        borderLeft: `${size/2}px solid transparent`,
        borderRight: `${size/2}px solid transparent`,
        borderBottom: `${size}px solid currentColor`
      }} />
    );
    case 'star': return (
      <div className={className} style={{ 
        fontSize: size, lineHeight: 1, color: 'currentColor'
      }}>★</div>
    );
    default: return null;
  }
};
