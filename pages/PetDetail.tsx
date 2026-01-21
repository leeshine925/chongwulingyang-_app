
import React from 'react';
import { Pet } from '../types';

interface PetDetailProps {
  pet: Pet;
  onBack: () => void;
  onAdopt: () => void;
  onChat: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const PetDetail: React.FC<PetDetailProps> = ({ pet, onBack, onAdopt, onChat, isFavorite, onToggleFavorite }) => {
  return (
    <div className="relative min-h-screen bg-background-light pb-36">
      {/* Hero */}
      <div className="relative h-[50vh] overflow-hidden">
        <img src={pet.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" alt={pet.name} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/10"></div>

        <div className="absolute top-14 left-0 right-0 px-6 flex justify-between items-center">
          <button onClick={onBack} className="size-12 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 hover:bg-white/40 transition-all">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <button className="size-12 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 hover:bg-white/40 transition-all">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>

        <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-2.5">
          <div className="h-1.5 w-8 rounded-full bg-primary shadow-glow"></div>
          <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
          <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
        </div>
      </div>

      {/* Content Body */}
      <div className="relative -mt-10 bg-background-light rounded-t-[3rem] px-8 pt-10 shadow-2xl">
        <div className="flex justify-between items-start mb-8">
          <div>
            <span className="subtitle-eng block mb-1 text-primary-dark">Profile / 档案</span>
            <h1 className="text-4xl font-black tracking-tighter leading-none">{pet.name}</h1>
            <div className="mt-3 flex items-center gap-1.5 text-text-muted">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span className="text-sm font-bold tracking-tight">{pet.location} · {pet.distance}</span>
            </div>
          </div>
          <button
            onClick={onToggleFavorite}
            className={`size-14 rounded-3xl shadow-soft flex items-center justify-center transition-all active:scale-90 border-2 ${isFavorite ? 'bg-red-50 text-red-500 border-red-100' : 'bg-white text-gray-200 border-gray-50'}`}
          >
            <span className={`material-symbols-outlined text-[30px] ${isFavorite ? 'fill-current' : ''}`}>favorite</span>
          </button>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: '年龄', eng: 'AGE', value: pet.age },
            { label: '性别', eng: 'SEX', value: pet.gender },
            { label: '体重', eng: 'WGT', value: pet.weight }
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col items-center shadow-soft">
              <span className="text-[9px] font-black text-gray-300 tracking-widest mb-1.5">{stat.eng} / {stat.label}</span>
              <span className="text-xl font-extrabold tracking-tight text-text-main">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Health Section */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-lg font-black tracking-tight">健康与状态</h3>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Health & Status</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {pet.tags.map((tag, i) => (
              <div key={i} className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition-all text-xs font-black tracking-tight ${tag.includes('孩子') ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-primary/10 text-primary-content border-primary/20'}`}>
                <span className="material-symbols-outlined text-[18px]">{tag.includes('孩子') ? 'family_restroom' : 'verified'}</span>
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Owner Card */}
        <div className="mb-10 p-5 bg-white rounded-3xl border border-gray-100 shadow-soft flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-gray-100 text-primary font-bold text-xl shadow-sm">
                {pet.shelter.name[0]}
              </div>
              {pet.shelter.verified && (
                <div className="absolute -bottom-1.5 -right-1.5 size-6 bg-primary rounded-xl flex items-center justify-center border-2 border-white shadow-sm">
                  <span className="material-symbols-outlined text-[12px] font-black">check</span>
                </div>
              )}
            </div>
            <div>
              <h4 className="font-extrabold text-base tracking-tight">{pet.shelter.name}</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{pet.shelter.location || 'Shelter'}</p>
            </div>
          </div>
          <button onClick={onChat} className="size-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary/10 hover:text-primary transition-all">
            <span className="material-symbols-outlined">forum</span>
          </button>
        </div>

        {/* About */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-lg font-black tracking-tight">关于 {pet.name}</h3>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">About Me</span>
          </div>
          <p className="text-[15px] leading-relaxed text-gray-600 font-medium">
            {pet.description}
            <span className="text-primary-dark font-black cursor-pointer ml-2 hover:underline">READ MORE / 展开</span>
          </p>
        </div>

        {/* Gallery */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black tracking-tight">相册回馈</h3>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Gallery</span>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-8 px-8">
            {pet.gallery.map((url, i) => (
              <img key={i} src={url} className="size-28 rounded-2xl object-cover shrink-0 shadow-soft border-2 border-white transition-all hover:scale-105" alt="Gallery" />
            ))}
            <div className="size-28 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300 gap-1">
              <span className="material-symbols-outlined">add_a_photo</span>
              <span className="text-[8px] font-black tracking-widest">+4 MORE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 p-6">
        <div className="bg-white/80 backdrop-blur-2xl border border-white/50 rounded-3xl p-4 flex gap-4 shadow-2xl">
          <button onClick={onChat} className="size-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-soft text-text-main font-bold hover:bg-gray-50 transition-all active:scale-90">
            <span className="material-symbols-outlined text-[28px]">chat</span>
          </button>
          <button onClick={onAdopt} className="flex-1 h-16 bg-primary text-primary-content font-black text-lg rounded-2xl shadow-glow flex flex-col items-center justify-center group hover:bg-primary-dark transition-all active:scale-95">
            <span className="leading-none">立即领养</span>
            <span className="text-[8px] tracking-widest mt-1 opacity-60">ADOPT NOW / PETS</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetDetail;
