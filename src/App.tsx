/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Onboarding } from './components/Onboarding';
import { SessionManager } from './components/SessionManager';
import { ParentDashboard } from './components/ParentDashboard';
import { Button, Card, cn } from './components/UI';
import { 
  Play, 
  LayoutDashboard, 
  Settings, 
  Trophy, 
  Calendar,
  ChevronRight,
  Star,
  Info,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Dashboard = ({ onStartSession }: { onStartSession: () => void }) => {
  const { profile, sessions } = useApp();
  
  const todaySessions = sessions.filter(s => {
    const d = new Date(s.timestamp);
    const today = new Date();
    return d.getDate() === today.getDate() && 
           d.getMonth() === today.getMonth() && 
           d.getFullYear() === today.getFullYear();
  });

  const minutesToday = todaySessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const progress = Math.min(100, (minutesToday / (profile?.dailyMinutesGoal || 20)) * 100);

  return (
    <div className="space-y-8 pb-24">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-[#2F2F2F]">Hi, {profile?.name}! 👋</h1>
          <p className="text-gray-500">Ready for your eye exercises?</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#FFE66D] fill-[#FFE66D]" />
            <span className="font-black text-[#2F2F2F]">{sessions.length * 100}</span>
          </div>
        </div>
      </header>

      <Card className="bg-gradient-to-br from-[#FF6B6B] to-[#ff8e8e] text-white border-none relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80">Daily Progress</div>
              <div className="text-5xl font-black">{minutesToday} / {profile?.dailyMinutesGoal}</div>
              <div className="text-lg opacity-90">minutes today</div>
            </div>
            <Trophy className="w-16 h-16 opacity-20" />
          </div>
          
          <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="bg-white h-full"
            />
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full" />
      </Card>

      <div className="grid grid-cols-1 gap-6">
        <Button 
          size="xl" 
          className="h-40 flex flex-col gap-2 shadow-2xl hover:scale-[1.02] transition-transform"
          onClick={onStartSession}
        >
          <Play className="w-12 h-12 fill-white" />
          <span>Start Training</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="flex flex-col items-center text-center gap-2 p-4">
          <Calendar className="w-8 h-8 text-[#4ECDC4]" />
          <div className="font-bold text-gray-700">History</div>
        </Card>
        <Card className="flex flex-col items-center text-center gap-2 p-4">
          <Award className="w-8 h-8 text-[#FFE66D]" />
          <div className="font-bold text-gray-700">Badges</div>
        </Card>
      </div>

      <section className="space-y-4">
        <h3 className="text-xl font-black text-[#2F2F2F]">Today's Exercises</h3>
        <div className="space-y-3">
          {[
            { name: 'Dot Tracking', icon: '🎯', color: 'bg-blue-50' },
            { name: 'Shape Match', icon: '🧩', color: 'bg-purple-50' },
            { name: 'Letter Drill', icon: '🔤', color: 'bg-orange-50' },
          ].map((ex) => (
            <div key={ex.name} className={cn("p-4 rounded-2xl flex items-center justify-between", ex.color)}>
              <div className="flex items-center gap-4">
                <span className="text-2xl">{ex.icon}</span>
                <span className="font-bold text-gray-700">{ex.name}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const MainContent = () => {
  const { profile, isLoading } = useApp();
  const [activeTab, setActiveTab] = useState<'play' | 'parent'>('play');
  const [isSessionActive, setIsSessionActive] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FFF7]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#FF6B6B] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!profile) {
    return <Onboarding />;
  }

  return (
    <div className="min-h-screen bg-[#F7FFF7] font-sans selection:bg-[#FF6B6B]/30">
      <div className="max-w-2xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'play' ? (
            <motion.div
              key="play"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Dashboard onStartSession={() => setIsSessionActive(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="parent"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ParentDashboard />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-md bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-[2.5rem] p-2 flex gap-2 z-40">
          <button
            onClick={() => setActiveTab('play')}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-1 py-3 rounded-[2rem] transition-all duration-300",
              activeTab === 'play' ? "bg-[#FF6B6B] text-white shadow-lg" : "text-gray-400 hover:bg-gray-50"
            )}
          >
            <Play className={cn("w-6 h-6", activeTab === 'play' && "fill-white")} />
            <span className="text-[10px] font-black uppercase tracking-widest">Play</span>
          </button>
          <button
            onClick={() => setActiveTab('parent')}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-1 py-3 rounded-[2rem] transition-all duration-300",
              activeTab === 'parent' ? "bg-[#4ECDC4] text-white shadow-lg" : "text-gray-400 hover:bg-gray-50"
            )}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Parent</span>
          </button>
        </nav>

        {isSessionActive && (
          <SessionManager onExit={() => setIsSessionActive(false)} />
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
