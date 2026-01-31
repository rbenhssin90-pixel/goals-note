
import React from 'react';
import { translations } from '../translations';

interface PricingModalProps {
  isOpen: boolean;
  lang: 'ar' | 'en';
  onClose: () => void;
  onSubscribe: () => void;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, lang, onClose, onSubscribe }) => {
  const t = translations[lang];
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="relative p-10 text-center">
          <button onClick={onClose} className={`absolute top-6 ${lang === 'ar' ? 'left-6' : 'right-6'} text-slate-400 hover:text-slate-600`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>

          <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
          </div>

          <h3 className="text-3xl font-black text-slate-800 mb-2">{lang === 'ar' ? 'إنجاز برو' : 'Enjaz Pro'}</h3>
          <p className="text-slate-500 mb-8">{t.upgradeDesc}</p>

          <div className={`space-y-4 mb-10 max-w-xs mx-auto ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
            {t.proFeatures.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8">
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{lang === 'ar' ? 'الاشتراك الشهري' : 'Monthly Subscription'}</div>
            <div className="text-5xl font-black text-slate-900">$11.99</div>
          </div>

          <button 
            onClick={onSubscribe}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-black text-lg shadow-xl transition-all"
          >
            {t.subscribeNow} $11.99
          </button>
          
          <p className="text-slate-400 text-xs mt-6">{lang === 'ar' ? 'يمكنك إلغاء الاشتراك في أي وقت.' : 'Cancel anytime. Terms apply.'}</p>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;
