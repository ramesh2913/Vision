import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '../UI';

interface GameProps {
  level: number;
  onComplete: (accuracy: number) => void;
}

const LETTERS = 'ABCDEFGHJKLMNOPQRSTUVWXYZ';

export const LetterDrill: React.FC<GameProps> = ({ level, onComplete }) => {
  const [targetLetter, setTargetLetter] = useState('');
  const [rounds, setRounds] = useState(0);
  const [hits, setHits] = useState(0);
  const maxRounds = 10;

  const generateRound = () => {
    setTargetLetter(LETTERS[Math.floor(Math.random() * LETTERS.length)]);
  };

  useEffect(() => {
    generateRound();
  }, []);

  const handleInput = (letter: string) => {
    if (letter.toUpperCase() === targetLetter) setHits(h => h + 1);
    
    if (rounds + 1 >= maxRounds) {
      onComplete(((hits + (letter.toUpperCase() === targetLetter ? 1 : 0)) / maxRounds) * 100);
    } else {
      setRounds(r => r + 1);
      generateRound();
    }
  };

  // Size decreases as level increases
  const baseSize = 120;
  const currentSize = Math.max(20, baseSize - (level * 15) - (rounds * 5));

  return (
    <div className="flex flex-col items-center gap-12 p-8">
      <div className="text-center">
        <div className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-2">Identify the letter</div>
        <motion.div
          key={rounds}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-black text-[#2F2F2F] flex items-center justify-center h-40"
          style={{ fontSize: currentSize }}
        >
          {targetLetter}
        </motion.div>
      </div>

      <div className="grid grid-cols-4 gap-3 w-full max-w-md">
        {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((l) => (
          <Button
            key={l}
            variant="secondary"
            onClick={() => handleInput(l)}
            className="h-16 text-xl"
          >
            {l}
          </Button>
        ))}
      </div>
      
      <div className="text-gray-400 font-mono text-sm">
        Round {rounds + 1} / {maxRounds}
      </div>
    </div>
  );
};
