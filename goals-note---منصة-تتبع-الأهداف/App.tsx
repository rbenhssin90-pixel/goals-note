
import React, { useState, useEffect } from 'react';
import { Task, Goal, User, GoalType } from './types';
import { translations } from './translations';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import GoalsList from './components/GoalsList';
import WeeklyPlanner from './components/WeeklyPlanner';
import AnalysisView from './components/AnalysisView';
import AuthModal from './components/AuthModal';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'goals' | 'planner' | 'analysis'>('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const t = translations[lang];

  // تحميل البيانات عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('goalsnote_user');
    const savedTasks = localStorage.getItem('goalsnote_tasks');
    const savedGoals = localStorage.getItem('goalsnote_goals');
    const savedLang = localStorage.getItem('goalsnote_lang') as 'ar' | 'en';

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Error parsing user", e);
      }
    }
    
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Error parsing tasks", e);
      }
    }

    if (savedGoals) {
      try {
        setGoals(JSON.parse(savedGoals));
      } catch (e) {
        console.error("Error parsing goals", e);
      }
    }

    if (savedLang) setLang(savedLang);
  }, []);

  // حفظ البيانات تلقائياً عند أي تغيير
  useEffect(() => {
    if (user) {
      localStorage.setItem('goalsnote_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('goalsnote_user');
    }
    
    localStorage.setItem('goalsnote_tasks', JSON.stringify(tasks));
    localStorage.setItem('goalsnote_goals', JSON.stringify(goals));
    localStorage.setItem('goalsnote_lang', lang);
    
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [user, tasks, goals, lang, t.dir]);

  const handleAddTask = (title: string, day: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      day,
      createdAt: Date.now()
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleAddGoal = (title: string, type: GoalType) => {
    const newGoal: Goal = {
      id: crypto.randomUUID(),
      title,
      type,
      completed: false,
      createdAt: Date.now()
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const toggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('goalsnote_user');
    setActiveTab('dashboard');
  };

  const handleAuthSuccess = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setIsAuthModalOpen(false);
  };

  const renderContent = () => {
    if (!user && activeTab !== 'dashboard') {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100 max-w-md">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-4">{t.authRequired}</h2>
            <p className="text-slate-500 mb-8 font-medium">{t.authRequiredDesc}</p>
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl transition-all font-black shadow-xl shadow-emerald-100"
            >
              {t.authBtn}
            </button>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard tasks={tasks} goals={goals} user={user} lang={lang} onStart={() => setIsAuthModalOpen(true)} />;
      case 'goals':
        return <GoalsList goals={goals} lang={lang} onAddGoal={handleAddGoal} onToggleGoal={toggleGoal} onDeleteGoal={deleteGoal} />;
      case 'planner':
        return <WeeklyPlanner tasks={tasks} lang={lang} onAddTask={handleAddTask} onToggleTask={toggleTask} onDeleteTask={deleteTask} />;
      case 'analysis':
        return <AnalysisView tasks={tasks} goals={goals} user={user} lang={lang} />;
      default:
        return <Dashboard tasks={tasks} goals={goals} user={user} lang={lang} onStart={() => setIsAuthModalOpen(true)} />;
    }
  };

  return (
    <div className={`flex h-screen bg-[#FBFBFF] text-slate-900 overflow-hidden ${lang === 'en' ? 'font-sans' : ''}`}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
        lang={lang}
        onLogout={handleLogout} 
        onToggleLang={toggleLanguage}
      />
      
      <main className="flex-1 overflow-y-auto relative">
        <header className="sticky top-0 z-10 bg-white/60 backdrop-blur-xl border-b border-slate-100 px-10 py-5 flex justify-between items-center">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            {activeTab === 'dashboard' && t.dashboard}
            {activeTab === 'goals' && t.goals}
            {activeTab === 'planner' && t.planner}
            {activeTab === 'analysis' && t.analysis}
          </h1>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-500">{t.welcome} {user.name}</span>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-black border-2 border-white shadow-lg shadow-emerald-100">
                {user.name[0]}
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="text-sm font-black text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              {t.login}
            </button>
          )}
        </header>

        <div className="p-10 pb-24">
          {renderContent()}
        </div>
      </main>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        lang={lang} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuth={handleAuthSuccess} 
      />
    </div>
  );
};

export default App;
