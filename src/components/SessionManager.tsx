import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Button, Card } from './UI';
import { DotTracking } from './games/DotTracking';
import { ShapeRecognition } from './games/ShapeRecognition';
import { LetterDrill } from './games/LetterDrill';
import { GameType, SessionRecord } from '../types';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CalibrationSequence } from './CalibrationSequence';

export const SessionManager = ({ onExit }: { onExit: () => void }) => {
  const { profile, addSession } = useApp();
  const [phase, setPhase] = useState<'patch-confirm' | 'calibration' | 'playing' | 'summary'>('patch-confirm');
  const [currentGameIndex, setCurrentGameIndex] = useState(0);
  const [accuracies, setAccuracies] = useState<number[]>([]);
  
  const games: GameType[] = ['tracking', 'shapes', 'letters'];

  const handleGameComplete = (accuracy: number) => {
    const newAccuracies = [...accuracies, accuracy];
    setAccuracies(newAccuracies);
    
    if (currentGameIndex + 1 < games.length) {
      setCurrentGameIndex(currentGameIndex + 1);
    } else {
      const finalAccuracy = newAccuracies.reduce((a, b) => a + b, 0) / newAccuracies.length;
      const session: SessionRecord = {
        id: Math.random().toString(36).substr(2, 9),
        childId: profile?.id || 'anon',
        timestamp: Date.now(),
        durationMinutes: 5, // Simplified for demo
        accuracy: finalAccuracy,
        exercisesCompleted: games,
        eyeTrained: profile?.weakEye || 'left',
      };
      addSession(session);
      setPhase('summary');
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D']
      });
    }
  };

  const renderGame = () => {
    const type = games[currentGameIndex];
    const level = Math.floor(accuracies.reduce((a, b) => a + b, 0) / (accuracies.length || 1) / 20) + 1;
    
    switch (type) {
      case 'tracking': return <DotTracking level={level} onComplete={handleGameComplete} />;
      case 'shapes': return <ShapeRecognition level={level} onComplete={handleGameComplete} />;
      case 'letters': return <LetterDrill level={level} onComplete={handleGameComplete} />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-[#F7FFF7] z-50 flex flex-col">
      <div className="p-4 flex justify-between items-center bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-[#FF6B6B] flex items-center justify-center text-white font-bold">
            {phase === 'playing' ? currentGameIndex + 1 : '!'}
          </div>
          <span className="font-bold text-gray-500 uppercase tracking-widest text-xs">
            {phase === 'patch-confirm' && 'Preparation'}
            {phase === 'calibration' && 'Calibration'}
            {phase === 'playing' && `Exercise ${currentGameIndex + 1} of ${games.length}`}
            {phase === 'summary' && 'Session Complete'}
          </span>
        </div>
        <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full">
          <X className="w-6 h-6 text-gray-400" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {phase === 'patch-confirm' && (
            <motion.div
              key="patch"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8 max-w-md"
            >
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-[#FF6B6B]/10 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-16 h-16 text-[#FF6B6B]" />
                </div>
              </div>
              <h2 className="text-4xl font-black text-[#2F2F2F]">Is your patch on?</h2>
              <p className="text-xl text-gray-500">Make sure your <b>{profile?.weakEye === 'left' ? 'Right' : 'Left'}</b> eye is covered so we can train your <b>{profile?.weakEye}</b> eye!</p>
              <Button size="xl" className="w-full" onClick={() => setPhase('calibration')}>
                Yes, I'm Ready!
              </Button>
            </motion.div>
          )}

          {phase === 'calibration' && (
            <motion.div
              key="calibration"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="w-full h-full"
            >
              <CalibrationSequence onComplete={() => setPhase('playing')} />
            </motion.div>
          )}

          {phase === 'playing' && (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-2xl"
            >
              <Card>
                {renderGame()}
              </Card>
            </motion.div>
          )}

          {phase === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-8 max-w-md"
            >
              <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
              </div>
              <h2 className="text-4xl font-black text-[#2F2F2F]">Great Job, {profile?.name}!</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-md">
                  <div className="text-sm text-gray-400 font-bold uppercase">Accuracy</div>
                  <div className="text-3xl font-black text-[#4ECDC4]">{Math.round(accuracies.reduce((a, b) => a + b, 0) / accuracies.length)}%</div>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-md">
                  <div className="text-sm text-gray-400 font-bold uppercase">Points</div>
                  <div className="text-3xl font-black text-[#FF6B6B]">+500</div>
                </div>
              </div>
              <Button size="lg" className="w-full" onClick={onExit}>
                Back to Home
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
