import React, { createContext, useContext, useState, useEffect } from 'react';
import { ChildProfile, SessionRecord } from '../types';

interface AppContextType {
  profile: ChildProfile | null;
  setProfile: (profile: ChildProfile | null) => void;
  sessions: SessionRecord[];
  addSession: (session: SessionRecord) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfileState] = useState<ChildProfile | null>(null);
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedProfile = localStorage.getItem('vb_profile');
    const savedSessions = localStorage.getItem('vb_sessions');
    
    if (savedProfile) setProfileState(JSON.parse(savedProfile));
    if (savedSessions) setSessions(JSON.parse(savedSessions));
    
    setIsLoading(false);
  }, []);

  const setProfile = (newProfile: ChildProfile | null) => {
    setProfileState(newProfile);
    if (newProfile) {
      localStorage.setItem('vb_profile', JSON.stringify(newProfile));
    } else {
      localStorage.removeItem('vb_profile');
    }
  };

  const addSession = (session: SessionRecord) => {
    const newSessions = [session, ...sessions];
    setSessions(newSessions);
    localStorage.setItem('vb_sessions', JSON.stringify(newSessions));
  };

  return (
    <AppContext.Provider value={{ profile, setProfile, sessions, addSession, isLoading }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
