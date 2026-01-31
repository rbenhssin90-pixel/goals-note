
import React, { useState } from 'react';
import { Goal, GoalType } from '../types';
import { translations } from '../translations';

interface GoalsListProps {
  goals: Goal[];
  lang: 'ar' | 'en';
  onAddGoal: (title: string, type: GoalType) => void;
  onToggleGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

const GoalsList: React.FC<GoalsListProps> = ({ goals, lang, onAddGoal, onToggleGoal, onDeleteGoal }) => {
  const t = translations[lang];
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [activeType, setActiveType] = useState<GoalType>('daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoalTitle.trim()) {
      onAddGoal(newGoalTitle, activeType);
      setNewGoalTitle('');
    }
  };

  const filteredGoals = goals.filter(g => g.type === activeType);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-2xl font-black text-slate-800 mb-6">{t.addGoal}</h3>
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder={t.goalPlaceholder}
            className="flex-1 bg-slate-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 outline-none font-medium transition-all"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-200"
          >
            {t.add}
          </button>
        </form>
      </div>

      <div className="flex bg-slate-200/50 p-1 rounded-2xl w-fit mx-auto">
        <button 
          onClick={() => setActiveType('daily')}
          className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${activeType === 'daily' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          {t.dailyGoals}
        </button>
        <button 
          onClick={() => setActiveType('monthly')}
          className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${activeType === 'monthly' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          {t.monthlyGoals}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredGoals.length > 0 ? (
          filteredGoals.map((goal) => (
            <div 
              key={goal.id} 
              className={`group bg-white p-6 rounded-2xl shadow-sm border transition-all flex items-center justify-between ${goal.completed ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-100 hover:border-emerald-200'}`}
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => onToggleGoal(goal.id)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${goal.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 group-hover:border-emerald-500'}`}
                >
                  {goal.completed && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                </button>
                <span className={`font-bold ${goal.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{goal.title}</span>
              </div>
              <button 
                onClick={() => onDeleteGoal(goal.id)}
                className="text-slate-300 hover:text-red-500 transition-colors p-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 font-medium">{t.noGoals}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoalsList;
