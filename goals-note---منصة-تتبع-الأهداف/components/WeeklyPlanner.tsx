
import React, { useState } from 'react';
import { Task } from '../types';
import { translations } from '../translations';

interface WeeklyPlannerProps {
  tasks: Task[];
  lang: 'ar' | 'en';
  onAddTask: (title: string, day: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const WeeklyPlanner: React.FC<WeeklyPlannerProps> = ({ tasks, lang, onAddTask, onToggleTask, onDeleteTask }) => {
  const t = translations[lang];
  
  const days = [
    { id: 'sat', name: t.days.sat },
    { id: 'sun', name: t.days.sun },
    { id: 'mon', name: t.days.mon },
    { id: 'tue', name: t.days.tue },
    { id: 'wed', name: t.days.wed },
    { id: 'thu', name: t.days.thu },
    { id: 'fri', name: t.days.fri },
  ];

  const [selectedDay, setSelectedDay] = useState(days[0].id);
  const [taskTitle, setTaskTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskTitle.trim()) {
      onAddTask(taskTitle, selectedDay);
      setTaskTitle('');
    }
  };

  const dayName = days.find(d => d.id === selectedDay)?.name;

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 animate-in slide-in-from-left-4 duration-500">
      <div className="lg:col-span-1 space-y-4">
        <h3 className="text-xl font-black text-slate-800 mb-6 px-2">{t.weekDays}</h3>
        <div className="space-y-2">
          {days.map((day) => (
            <button
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              className={`w-full text-start px-6 py-4 rounded-2xl font-bold transition-all flex justify-between items-center ${
                selectedDay === day.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              <span>{day.name}</span>
              <span className={`text-[10px] px-2 py-1 rounded-full ${selectedDay === day.id ? 'bg-white/20' : 'bg-slate-100 text-slate-400'}`}>
                {tasks.filter(t => t.day === day.id).length} {t.tasks}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-3 space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-2xl font-black text-slate-800 mb-6">{t.addTaskForDay}</h3>
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder={`${t.taskPlaceholder}${dayName}...`}
              className="flex-1 bg-slate-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 outline-none font-medium transition-all"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg"
            >
              {t.add}
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end px-2">
            <h4 className="text-xl font-bold text-slate-700">{t.tasks} {dayName}</h4>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {tasks.filter(t => t.day === selectedDay).length > 0 ? (
              tasks.filter(t => t.day === selectedDay).map((task) => (
                <div 
                  key={task.id} 
                  className={`group bg-white p-6 rounded-2xl shadow-sm border transition-all flex items-center justify-between ${task.completed ? 'border-emerald-200 opacity-60' : 'border-slate-100'}`}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => onToggleTask(task.id)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 group-hover:border-emerald-500'}`}
                    >
                      {task.completed && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </button>
                    <span className={`font-bold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.title}</span>
                  </div>
                  <button 
                    onClick={() => onDeleteTask(task.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-2"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 font-medium">{t.noTasks}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyPlanner;
