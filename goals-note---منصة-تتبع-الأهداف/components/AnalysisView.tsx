
import React, { useState } from 'react';
import { Task, Goal, User } from '../types';
import { generateWeeklyReport } from '../services/geminiService';
import { translations } from '../translations';

interface AnalysisViewProps {
  tasks: Task[];
  goals: Goal[];
  user: User | null;
  lang: 'ar' | 'en';
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ tasks, goals, user, lang }) => {
  const t = translations[lang];
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const response = await generateWeeklyReport(tasks, goals, lang);
      setReport(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const completedPercentage = tasks.length > 0 
    ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)
    : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-center space-y-6">
        <div className="w-20 h-20 bg-purple-100 rounded-3xl flex items-center justify-center text-purple-600 mx-auto">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
        </div>
        <div>
          <h3 className="text-3xl font-black text-slate-800">{t.aiAnalysisTitle}</h3>
          <p className="text-slate-500 mt-2">{t.aiAnalysisDesc}</p>
        </div>

        {report ? (
          <div className="text-start bg-slate-50 p-8 rounded-3xl border border-slate-200 mt-8 relative">
            <div className={`absolute top-4 ${lang === 'ar' ? 'left-4' : 'right-4'} text-purple-600`}>
              <svg className="w-8 h-8 opacity-20" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L11.017 3V21H14.017ZM14.017 21L11.017 21V3L14.017 3V6C14.017 7.10457 14.9124 8 16.017 8H19.017C19.5693 8 20.017 8.44772 20.017 9V15C20.017 15.5523 19.5693 16 19.017 16H16.017C14.9124 16 14.017 16.8954 14.017 18V21L11.017 21Z" /></svg>
            </div>
            <div className="whitespace-pre-wrap leading-relaxed text-slate-700 font-medium">
              {report}
            </div>
            <button 
              onClick={() => setReport(null)}
              className="mt-8 text-sm font-bold text-slate-400 hover:text-slate-600"
            >
              {lang === 'ar' ? 'تحديث التقرير' : 'Refresh Report'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-center gap-12 py-8">
              <div className="text-center">
                <div className="text-4xl font-black text-emerald-600 mb-2">{completedPercentage}%</div>
                <div className="text-xs font-bold text-slate-400 uppercase">{lang === 'ar' ? 'إكمال المهام' : 'Completion'}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-blue-600 mb-2">{tasks.length}</div>
                <div className="text-xs font-bold text-slate-400 uppercase">{lang === 'ar' ? 'إجمالي المهام' : 'Total Tasks'}</div>
              </div>
            </div>
            
            <button
              onClick={handleGenerateReport}
              disabled={loading}
              className={`w-full max-w-sm mx-auto flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-purple-200 ${
                loading ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{t.loadingReport}</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  <span>{t.generateReport}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisView;
