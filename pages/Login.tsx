
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

type LoginView = 'options' | 'phone';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [view, setView] = useState<LoginView>('options');
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let timer: number;
    if (countdown > 0) {
      timer = window.setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const handleProviderSelect = async (provider: string) => {
    if (provider === 'phone') {
      setView('phone');
    } else if (provider === 'admin_demo') {
      setIsLoading(provider);
      await login('shelter_admin');
      navigate('/admin');
    } else {
      setIsLoading(provider);
      // Demo: login as adopter for other providers
      setTimeout(async () => {
        await login('adopter');
        navigate('/');
      }, 1200);
    }
  };

  const handleGetCode = () => {
    if (!/^1[3-9]\d{9}$/.test(phoneNumber)) {
      setError('请输入正确的手机号码');
      return;
    }
    setError(null);
    setCountdown(60);
    // Simulate sending SMS
    console.log('Sending SMS to', phoneNumber);
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsCode || smsCode.length < 4) {
      setError('请输入正确的验证码');
      return;
    }
    setIsLoading('phone_submit');
    setError(null);

    // Demo login as adopter
    await new Promise(r => setTimeout(r, 1000));
    await login('adopter');
    navigate('/');
  };

  const loginOptions = [
    { id: 'phone', label: '手机号码登录', sub: 'PHONE NUMBER', icon: 'smartphone', color: 'bg-primary text-primary-content shadow-glow', secondary: false },
    { id: 'wechat', label: '微信账号登录', sub: 'WECHAT LOGIN', icon: 'chat_bubble', color: 'bg-[#07C160] text-white', secondary: true },
    { id: 'google', label: '谷歌账号登录', sub: 'GOOGLE ACCOUNT', icon: 'globe_asia', color: 'bg-white text-gray-700 border border-gray-100', secondary: true },
  ];

  if (view === 'phone') {
    return (
      <div className="min-h-screen bg-background-light flex flex-col px-10 py-16 animate-in slide-in-from-right duration-300">
        <header className="mb-12">
          <button
            onClick={() => setView('options')}
            className="size-12 rounded-2xl bg-white shadow-soft border border-gray-100 flex items-center justify-center text-text-muted hover:text-primary transition-colors active:scale-90"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        </header>

        <div className="flex-1">
          <span className="subtitle-eng block mb-2 text-primary-dark">Auth / 身份验证</span>
          <h2 className="text-3xl font-black tracking-tight text-text-main mb-2">手机号登录</h2>
          <p className="text-gray-400 text-sm font-medium mb-10 tracking-tight">验证码将发送至您的手机</p>

          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-200 pr-3 pointer-events-none">
                  <span className="text-sm font-black text-text-main">+86</span>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  placeholder="请输入手机号"
                  className="w-full h-16 pl-20 pr-5 rounded-2xl bg-white border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-gray-300 shadow-soft"
                />
              </div>

              <div className="relative flex gap-3">
                <input
                  type="text"
                  value={smsCode}
                  onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="短信验证码"
                  className="flex-1 h-16 px-6 rounded-2xl bg-white border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-gray-300 shadow-soft"
                />
                <button
                  type="button"
                  disabled={countdown > 0}
                  onClick={handleGetCode}
                  className={`px-6 h-16 rounded-2xl font-black text-[11px] tracking-widest uppercase transition-all active:scale-95 whitespace-nowrap ${countdown > 0 ? 'bg-gray-100 text-gray-400' : 'bg-white border border-primary/20 text-primary-dark shadow-soft hover:bg-primary/5'}`}
                >
                  {countdown > 0 ? `${countdown}s 重发` : '获取验证码'}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-500 bg-red-50 p-4 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2">
                <span className="material-symbols-outlined text-sm">error</span>
                <span className="text-xs font-bold">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading === 'phone_submit'}
              className="w-full h-16 bg-primary text-primary-content rounded-2xl font-black text-lg shadow-glow flex flex-col items-center justify-center transition-all active:scale-95 disabled:opacity-70"
            >
              {isLoading === 'phone_submit' ? (
                <div className="size-6 border-3 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="leading-none">登录</span>
                  <span className="text-[8px] tracking-[0.2em] mt-1 opacity-60">CONFIRM & SIGN IN</span>
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest text-center mt-auto">
          Secured by Pawsitive Cloud
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light flex flex-col items-center justify-between px-10 py-16 animate-in fade-in duration-500">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="relative mb-8">
          <div className="size-24 bg-white rounded-[2.5rem] shadow-soft flex items-center justify-center animate-bounce duration-[2000ms]">
            <span className="material-symbols-outlined text-primary-dark text-[48px] fill-current">pets</span>
          </div>
          <div className="absolute -top-2 -right-2 size-8 bg-primary rounded-2xl border-4 border-background-light shadow-sm flex items-center justify-center">
            <span className="material-symbols-outlined text-[14px] font-black text-primary-content">star</span>
          </div>
        </div>

        <h1 className="text-4xl font-black tracking-tighter text-text-main mb-3">
          Pawsitive<span className="text-primary-dark">.</span>
        </h1>
        <div className="flex flex-col gap-1">
          <p className="text-gray-400 text-sm font-bold tracking-tight">为流浪动物寻找温暖的家</p>
          <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em]">Find your forever friend</span>
        </div>
      </div>

      <div className="w-full space-y-4">
        {loginOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleProviderSelect(option.id)}
            disabled={isLoading !== null}
            className={`w-full h-16 rounded-2xl font-black text-sm flex flex-col items-center justify-center relative active:scale-95 transition-all disabled:opacity-70 ${option.color}`}
          >
            {isLoading === option.id ? (
              <div className="size-6 border-3 border-current border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[22px]">{option.icon}</span>
                  <span className="text-base tracking-tight">{option.label}</span>
                </div>
                <span className={`text-[8px] tracking-[0.15em] mt-1 opacity-60`}>{option.sub}</span>
              </>
            )}
          </button>
        ))}

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
          <div className="relative flex justify-center"><span className="bg-background-light px-2 text-xs text-gray-400 font-bold">OR</span></div>
        </div>

        <button
          onClick={() => handleProviderSelect('admin_demo')}
          disabled={isLoading !== null}
          className="w-full h-14 rounded-2xl font-bold text-xs bg-gray-900 text-white flex items-center justify-center gap-2 active:scale-95 transition-all shadow-xl"
        >
          {isLoading === 'admin_demo' ? '...' : (
            <>
              <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
              我是救助站管理员 (Demo)
            </>
          )}
        </button>

        <div className="pt-6 flex flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            <input type="checkbox" id="terms" className="size-5 rounded-lg border-gray-200 text-primary focus:ring-primary focus:ring-offset-background-light" defaultChecked />
            <label htmlFor="terms" className="text-[11px] text-gray-400 font-bold leading-tight">
              同意 <span className="text-text-main underline decoration-primary decoration-2 underline-offset-2">服务条款</span> 与 <span className="text-text-main underline decoration-primary decoration-2 underline-offset-2">隐私政策</span>
            </label>
          </div>
          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest text-center">
            Secured by Pawsitive Cloud
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
