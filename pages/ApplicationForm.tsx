
import React, { useState } from 'react';
import { Pet } from '../types';
import { applicationService } from '../services/applicationService';

interface ApplicationFormProps {
  pet: Pet;
  onBack: () => void;
  onComplete: (app: any) => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ pet, onBack, onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: 'Alex Johnson', // Pre-fill for prototype
    phone: '',
    address: '',
    houseType: '住宅',
    hasYard: true,
    motivation: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const newApp = await applicationService.submitApplication({
        petId: pet.id,
        userId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380003', // Hardcoded Alex Johnson ID for prototype
        message: `申请人: ${formData.name}\n联系方式: ${formData.phone}, ${formData.address}\n居住环境: ${formData.houseType}, 院子: ${formData.hasYard ? '有' : '无'}\n申请理由: ${formData.motivation}`
      });

      if (newApp) {
        // Hydrate with pet info for local display immediately (optional, or refetch)
        onComplete({
          ...newApp,
          petName: pet.name,
          petBreed: pet.breed,
          petImageUrl: pet.imageUrl
        });
      } else {
        alert('提交失败，请重试');
      }
    } catch (e) {
      console.error(e);
      alert('提交出错');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-light flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-4 flex items-center justify-between">
        <button onClick={onBack} className="size-10 rounded-full hover:bg-gray-50 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">领养申请表</h2>
        <button className="text-text-muted font-bold px-3">保存</button>
      </header>

      {/* Pet Context */}
      <div className="px-4 py-4 flex items-center gap-4 bg-white border-b border-gray-100">
        <img src={pet.imageUrl} className="size-12 rounded-full object-cover border-2 border-primary" alt={pet.name} />
        <div>
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">正在申请</p>
          <p className="text-base font-bold leading-none mt-0.5">{pet.name}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4 pt-6 pb-2">
        <div className="flex justify-between mb-2">
          {['个人', '环境', '经验', '原因'].map((s, i) => (
            <span key={i} className={`text-xs font-bold transition-colors ${i < step ? 'text-primary' : 'text-gray-300'}`}>{s}</span>
          ))}
        </div>
        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(step / 4) * 100}%` }}></div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-4 pt-6 pb-32">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold">个人信息</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium mb-2 block">姓名</span>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary transition-all px-4"
                  placeholder="例如：王小明"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium mb-2 block">电话号码</span>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary transition-all px-4"
                  placeholder="138 0000 0000"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium mb-2 block">当前住址</span>
                <input
                  type="text"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary transition-all px-4"
                  placeholder="街道、城市、邮政编码"
                />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold">居住环境</h2>
            <div className="grid grid-cols-2 gap-3">
              {['住宅', '公寓', '大厦', '其他'].map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, houseType: type })}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${formData.houseType === type ? 'border-primary bg-primary/5 text-primary-content' : 'border-gray-100 bg-white text-gray-400'}`}
                >
                  <span className="material-symbols-outlined text-3xl">
                    {type === '住宅' ? 'home' : type === '公寓' ? 'apartment' : type === '大厦' ? 'domain' : 'other_houses'}
                  </span>
                  <span className="text-sm font-bold">{type}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-text-muted">fence</span>
                <span className="font-medium">你有围栏院子吗？</span>
              </div>
              <button
                onClick={() => setFormData({ ...formData, hasYard: !formData.hasYard })}
                className={`w-12 h-6 rounded-full relative transition-colors ${formData.hasYard ? 'bg-primary' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${formData.hasYard ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        )}

        {step > 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold">领养动机</h2>
            <textarea
              value={formData.motivation}
              onChange={e => setFormData({ ...formData, motivation: e.target.value })}
              className="w-full h-48 rounded-2xl border-gray-200 focus:border-primary focus:ring-primary transition-all p-4 resize-none"
              placeholder={`请告诉我们您的生活方式、活动水平，以及为什么您认为自己非常适合领养 ${pet.name}...`}
            />
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 flex gap-4">
        <button
          onClick={() => step === 1 ? onBack() : setStep(s => s - 1)}
          className="flex-1 h-14 rounded-2xl border border-gray-200 font-bold hover:bg-gray-50"
        >
          返回
        </button>
        <button
          onClick={() => step < 3 ? setStep(s => s + 1) : handleSubmit()}
          disabled={submitting}
          className={`flex-[2] h-14 rounded-2xl bg-primary text-primary-content font-bold shadow-glow flex items-center justify-center gap-2 hover:bg-[#25d625] ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {step === 3 ? (submitting ? '提交中...' : '提交申请') : '下一步'}
          {!submitting && <span className="material-symbols-outlined">arrow_forward</span>}
        </button>
      </footer>
    </div>
  );
};

export default ApplicationForm;
