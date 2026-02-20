import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button, Card } from './UI';
import { Eye } from '../types';
import { User, Target, Clock, ShieldCheck } from 'lucide-react';

export const Onboarding = () => {
  const { setProfile } = useApp();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: 6,
    weakEye: 'left' as Eye,
    patchHoursGoal: 2,
    dailyMinutesGoal: 20,
  });

  const handleFinish = () => {
    setProfile({
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      createdAt: Date.now(),
    });
  };

  const steps = [
    {
      title: "Welcome to VisionBoost!",
      icon: <User className="w-12 h-12 text-[#FF6B6B]" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-600">Let's get started with your training profile.</p>
          <input
            type="text"
            placeholder="Child's Name"
            className="w-full p-4 rounded-2xl border-4 border-gray-100 focus:border-[#FF6B6B] outline-none text-xl"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <div className="flex items-center gap-4">
            <span className="text-gray-600 font-bold">Age:</span>
            <input
              type="number"
              className="w-24 p-4 rounded-2xl border-4 border-gray-100 focus:border-[#FF6B6B] outline-none text-xl"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
            />
          </div>
        </div>
      )
    },
    {
      title: "Which is the weak eye?",
      icon: <Target className="w-12 h-12 text-[#4ECDC4]" />,
      content: (
        <div className="flex gap-4">
          <Button
            variant={formData.weakEye === 'left' ? 'primary' : 'outline'}
            className="flex-1 h-32 text-2xl"
            onClick={() => setFormData({ ...formData, weakEye: 'left' })}
          >
            Left Eye
          </Button>
          <Button
            variant={formData.weakEye === 'right' ? 'primary' : 'outline'}
            className="flex-1 h-32 text-2xl"
            onClick={() => setFormData({ ...formData, weakEye: 'right' })}
          >
            Right Eye
          </Button>
        </div>
      )
    },
    {
      title: "Therapy Goals",
      icon: <Clock className="w-12 h-12 text-[#FFE66D]" />,
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Daily Patching Goal (Hours)</label>
            <input
              type="range"
              min="1"
              max="12"
              className="w-full accent-[#FF6B6B]"
              value={formData.patchHoursGoal}
              onChange={(e) => setFormData({ ...formData, patchHoursGoal: parseInt(e.target.value) })}
            />
            <div className="text-center text-2xl font-black text-[#FF6B6B]">{formData.patchHoursGoal} Hours</div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Daily Game Goal (Minutes)</label>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              className="w-full accent-[#4ECDC4]"
              value={formData.dailyMinutesGoal}
              onChange={(e) => setFormData({ ...formData, dailyMinutesGoal: parseInt(e.target.value) })}
            />
            <div className="text-center text-2xl font-black text-[#4ECDC4]">{formData.dailyMinutesGoal} Minutes</div>
          </div>
        </div>
      )
    },
    {
      title: "Safety First",
      icon: <ShieldCheck className="w-12 h-12 text-green-500" />,
      content: (
        <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-yellow-100 text-sm text-yellow-800">
          <p className="font-bold mb-2">Medical Disclaimer:</p>
          This app is a supportive tool and not a replacement for medical treatment. Always consult your ophthalmologist. Stop if you feel eye strain.
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#F7FFF7] p-6 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <div className="flex flex-col items-center text-center gap-6">
          {steps[step].icon}
          <h2 className="text-3xl font-black text-[#2F2F2F]">{steps[step].title}</h2>
          <div className="w-full">{steps[step].content}</div>
          
          <div className="flex gap-4 w-full mt-4">
            {step > 0 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
            )}
            <Button 
              className="flex-1"
              disabled={step === 0 && !formData.name}
              onClick={() => step < steps.length - 1 ? setStep(step + 1) : handleFinish()}
            >
              {step === steps.length - 1 ? "Let's Play!" : "Next"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
