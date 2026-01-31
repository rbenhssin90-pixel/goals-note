
import React from 'react';
import { Task, Goal, User } from '../types';
import { translations } from '../translations';

interface DashboardProps {
  tasks: Task[];
  goals: Goal[];
  user: User | null;
  lang: 'ar' | 'en';
  onStart: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, goals, user, lang, onStart }) => {
  const t = translations[lang];
  const completedTasks = tasks.filter(t => t.completed).length;
  const completedGoals = goals.filter(g => g.completed).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className={`bg-gradient-to-l from-emerald-600 to-teal-500 rounded-3xl p-10 text-white shadow-xl shadow-emerald-200 flex flex-col md:flex-row items-center justify-between gap-8 ${lang === 'en' ? 'bg-gradient-to-r' : ''}`}>
        <div className="space-y-4 max-w-xl">
          <h2 className="text-4xl font-black leading-tight">{t.heroTitle}</h2>
          <p className="text-emerald-50 text-lg">{t.heroSubtitle}</p>
          {!user && (
            <button 
              onClick={onStart}
              className="bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-lg"
            >
              {t.startFree}
            </button>
          )}
        </div>
        <div className="flex gap-6">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center w-32">
            <div className="text-3xl font-black mb-1">{tasks.length}</div>
            <div className="text-xs font-bold text-emerald-100 uppercase tracking-wider">{t.tasksCount}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center w-32">
            <div className="text-3xl font-black mb-1">{goals.length}</div>
            <div className="text-xs font-bold text-emerald-100 uppercase tracking-wider">{t.goalsCount}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800">{t.taskTracking}</h3>
          <p className="text-slate-500 text-sm">{t.taskTrackingDesc}</p>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full transition-all duration-1000" style={{ width: `${tasks.length ? (completedTasks / tasks.length) * 100 : 0}%` }}></div>
          </div>
          <span className="text-xs font-bold text-slate-400">{t.taskTracking}: {Math.round(tasks.length ? (completedTasks / tasks.length) * 100 : 0)}%</span>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800">{t.smartGoals}</h3>
          <p className="text-slate-500 text-sm">{t.smartGoalsDesc}</p>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full transition-all duration-1000" style={{ width: `${goals.length ? (completedGoals / goals.length) * 100 : 0}%` }}></div>
          </div>
          <span className="text-xs font-bold text-slate-400">{t.smartGoals}: {Math.round(goals.length ? (completedGoals / goals.length) * 100 : 0)}%</span>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800">{t.weeklyAnalysis}</h3>
          <p className="text-slate-500 text-sm">{t.weeklyAnalysisDesc}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
