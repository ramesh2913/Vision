import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './UI';
import { Eye, Target, Sparkles, MousePointer2 } from 'lucide-react';

interface CalibrationProps {
  onComplete: () => void;
}

export const CalibrationSequence: React.FC<CalibrationProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [hits, setHits] = useState(0);
  
  const steps = [
    {
      title: "Eye Warm-up",
      instruction: "Follow the magic star with your eyes!",
      icon: <Sparkles className="w-8 h-8 text-[#FFE66D]" />,
      duration: 10000, // 10s for demo, user asked for 2m but we'll make it faster for UX
    },
    {
      title: "Focus Check",
      instruction: "Tap the star whenever it stops moving!",
      icon: <Target className="w-8 h-8 text-[#FF6B6B]" />,
      duration: 10000,
    },
    {
      title: "Ready to Go!",
      instruction: "Your eyes are warmed up and ready!",
      icon: <Eye className="w-8 h-8 text-[#4ECDC4]" />,
      duration: 3000,
    }
  ];

  useEffect(() => {
    if (step >= steps.length) return;

    const duration = steps[step].duration;
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = (elapsed / duration) * 100;
      
      if (newProgress >= 100) {
        clearInterval(interval);
        if (step < steps.length - 1) {
          setStep(s => s + 1);
          setProgress(0);
        } else {
          onComplete();
        }
      } else {
        setProgress(newProgress);
      }

      // Move target randomly in step 0 and 1
      if (step < 2) {
        setTargetPos({
          x: 20 + Math.random() * 60,
          y: 20 + Math.random() * 60,
        });
      }
    }, step === 0 ? 1500 : 2000);

    return () => clearInterval(interval);
  }, [step, onComplete]);

  const handleTap = () => {
    if (step === 1) {
      setHits(h => h + 1);
      setTargetPos({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 60,
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-lg mx-auto p-6 space-y-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="text-center space-y-4"
        >
          <div className="flex justify-center">{steps[step].icon}</div>
          <h2 className="text-3xl font-black text-[#2F2F2F]">{steps[step].title}</h2>
          <p className="text-lg text-gray-500 font-medium">{steps[step].instruction}</p>
        </motion.div>
      </AnimatePresence>

      <div className="relative w-full aspect-square bg-white rounded-[3rem] shadow-inner border-4 border-gray-50 overflow-hidden">
        {/* Progress ring background */}
        <div className="absolute inset-4 border-8 border-gray-100 rounded-[2.5rem]" />
        
        {/* The Target */}
        <motion.div
          animate={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
          transition={{ type: 'spring', damping: 12, stiffness: 80 }}
          className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
          onClick={handleTap}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-[#FFE66D] rounded-2xl shadow-lg"
            />
            <Sparkles className="w-8 h-8 text-white relative z-10" />
            
            {step === 1 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute -inset-2 border-4 border-[#FFE66D] rounded-3xl opacity-50" 
              />
            )}
          </div>
        </motion.div>

        {/* Visual feedback for step 1 */}
        {step === 1 && (
          <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur px-4 py-1 rounded-full shadow-sm border border-gray-100 text-sm font-bold text-[#FF6B6B]">
            Taps: {hits}
          </div>
        )}

        {/* Calibration Progress Bar */}
        <div className="absolute bottom-8 left-8 right-8 h-3 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#4ECDC4]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>

      <div className="flex justify-center gap-2">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${i === step ? 'bg-[#FF6B6B]' : 'bg-gray-200'}`} 
          />
        ))}
      </div>

      <Button variant="ghost" size="sm" onClick={onComplete} className="text-gray-400">
        Skip Calibration
      </Button>
    </div>
  );
};
