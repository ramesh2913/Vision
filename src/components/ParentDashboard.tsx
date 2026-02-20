import React from 'react';
import { useApp } from '../context/AppContext';
import { Card, Button } from './UI';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Settings, Award, History, TrendingUp } from 'lucide-react';

export const ParentDashboard = () => {
  const { profile, sessions, setProfile } = useApp();

  const chartData = sessions.slice(0, 7).reverse().map(s => ({
    date: new Date(s.timestamp).toLocaleDateString(undefined, { weekday: 'short' }),
    accuracy: Math.round(s.accuracy),
    duration: s.durationMinutes,
  }));

  const totalMinutes = sessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const avgAccuracy = sessions.length ? Math.round(sessions.reduce((acc, s) => acc + s.accuracy, 0) / sessions.length) : 0;

  return (
    <div className="space-y-8 pb-20">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-[#2F2F2F]">Parent Dashboard</h1>
          <p className="text-gray-500">Monitoring {profile?.name}'s progress</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()} className="hidden md:flex">
            Print Report
          </Button>
          <Button variant="ghost" onClick={() => setProfile(null)}>
            <Settings className="w-6 h-6" />
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex flex-col items-center text-center p-8">
          <History className="w-8 h-8 text-[#FF6B6B] mb-2" />
          <div className="text-4xl font-black text-[#FF6B6B]">{totalMinutes}</div>
          <div className="text-sm text-gray-400 font-bold uppercase">Total Minutes</div>
        </Card>
        <Card className="flex flex-col items-center text-center p-8">
          <TrendingUp className="w-8 h-8 text-[#4ECDC4] mb-2" />
          <div className="text-4xl font-black text-[#4ECDC4]">{avgAccuracy}%</div>
          <div className="text-sm text-gray-400 font-bold uppercase">Avg Accuracy</div>
        </Card>
        <Card className="flex flex-col items-center text-center p-8">
          <Award className="w-8 h-8 text-[#FFE66D] mb-2" />
          <div className="text-4xl font-black text-[#FFE66D]">{sessions.length}</div>
          <div className="text-sm text-gray-400 font-bold uppercase">Sessions Done</div>
        </Card>
      </div>

      <Card className="h-[300px]">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#4ECDC4]" />
          Accuracy Trend
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip 
              contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            />
            <Line 
              type="monotone" 
              dataKey="accuracy" 
              stroke="#4ECDC4" 
              strokeWidth={4} 
              dot={{ r: 6, fill: '#4ECDC4', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg font-bold">Recent Activity</h3>
        <div className="space-y-3">
          {sessions.slice(0, 5).map((session) => (
            <div key={session.id} className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm border border-gray-100">
              <div>
                <div className="font-bold text-gray-700">
                  {new Date(session.timestamp).toLocaleDateString()} at {new Date(session.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div className="text-sm text-gray-400">{session.exercisesCompleted.length} exercises completed</div>
              </div>
              <div className="text-right">
                <div className="font-black text-[#4ECDC4]">{Math.round(session.accuracy)}%</div>
                <div className="text-xs text-gray-400 uppercase font-bold">{session.durationMinutes}m</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
