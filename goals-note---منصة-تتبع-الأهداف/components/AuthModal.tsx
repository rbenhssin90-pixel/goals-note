
import React, { useState } from 'react';
import { User } from '../types';
import { translations } from '../translations';
import { authService } from '../services/authService';

interface AuthModalProps {
  isOpen: boolean;
  lang: 'ar' | 'en';
  onClose: () => void;
  onAuth: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, lang, onClose, onAuth }) => {
  const t = translations[lang];
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '',
    confirmPassword: ''
  });

  if (!isOpen) return null;

  const getErrorMessage = (err: string) => {
    if (lang === 'ar') {
      switch (err) {
        case 'EMAIL_EXISTS': return 'هذا البريد الإلكتروني مسجل بالفعل.';
        case 'USER_NOT_FOUND': return 'الحساب غير موجود.';
        case 'INVALID_PASSWORD': return 'كلمة المرور غير صحيحة.';
        case 'PASSWORDS_DONT_MATCH': return 'كلمات المرور غير متطابقة.';
        default: return 'حدث خطأ غير متوقع.';
      }
    } else {
      switch (err) {
        case 'EMAIL_EXISTS': return 'Email already registered.';
        case 'USER_NOT_FOUND': return 'Account not found.';
        case 'INVALID_PASSWORD': return 'Incorrect password.';
        case 'PASSWORDS_DONT_MATCH': return "Passwords don't match.";
        default: return 'An unexpected error occurred.';
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        const user = await authService.login(formData.email, formData.password);
        onAuth(user);
        onClose();
      } else {
        if (formData.password !== formData.confirmPassword) {
          throw new Error('PASSWORDS_DONT_MATCH');
        }
        const user = await authService.signup(formData.name, formData.email, formData.password);
        onAuth(user);
        onClose();
      }
    } catch (err: any) {
      setError(getErrorMessage(err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
        <div className="p-10">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">
              {isLogin ? t.login : t.signup}
            </h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold animate-in slide-in-from-top-2">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {error}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                  {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                  placeholder={lang === 'ar' ? 'محمد أحمد' : 'John Doe'}
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                placeholder="mail@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                {lang === 'ar' ? 'كلمة المرور' : 'Password'}
              </label>
              <input 
                type="password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                placeholder="••••••••"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                  {lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                </label>
                <input 
                  type="password" 
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                  placeholder="••••••••"
                />
              </div>
            )}
            
            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-black text-lg mt-6 shadow-xl transition-all flex items-center justify-center gap-3 ${
                loading ? 'bg-slate-100 text-slate-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
              }`}
            >
              {loading && <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
              {isLogin ? t.login : t.signup}
            </button>
          </form>

          <div className="mt-10 text-center">
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(null); }}
              className="text-sm font-black text-emerald-600 hover:text-emerald-700 transition-colors underline-offset-4 hover:underline"
            >
              {isLogin 
                ? (lang === 'ar' ? 'ليس لديك حساب؟ سجل الآن مجاناً' : "Don't have an account? Sign up free") 
                : (lang === 'ar' ? 'لديك حساب بالفعل؟ ادخل من هنا' : 'Already have an account? Login here')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
