
import React, { useState, useEffect } from 'react';
import { Pet } from '../types';
import { petService } from '../services/petService';

interface HomeProps {
  onSelectPet: (pet: Pet) => void;
  onProfile: () => void;
  onFavorites: () => void;
}

const Home: React.FC<HomeProps> = ({ onSelectPet, onProfile, onFavorites }) => {
  const [category, setCategory] = useState<'all' | 'dog' | 'cat'>('all');
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      const data = await petService.getPets();
      setPets(data);
      setLoading(false);
    };
    fetchPets();
  }, []);

  const filteredPets = category === 'all'
    ? pets
    : pets.filter(p => p.category === category);

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-light/80 backdrop-blur-xl px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onProfile} className="relative group active:scale-90 transition-all duration-200">
            <div className="size-12 rounded-2xl bg-gray-200 bg-cover bg-center border-2 border-white shadow-soft overflow-hidden transition-all group-hover:rounded-xl"
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAuS0J2BPF1u4tQmqkDlCz6Taw-_K41G3qEb218ZmpGoHHVPp_nHVerYtpqtntPp0AcKlxfJXcyzEYow9SuZveKONf17aVfJURf0_nW-31cDjvBJ4t3N5F7m8VNrGCH-yTHx3deGnMiPUD-7HKBMPBbba2yRIpqTOechiLV_Uleb5yM74kDW60P6zq0Xz4wn---KC9_-RLdP8v2XD6OSz9l-gFvfQTVJhTlErWmOVG16MN2N8Qy3CsQ2wYB_f4dgkbg-CAoBnFqCKY')` }}>
            </div>
            <div className="absolute -bottom-1 -right-1 size-4 bg-primary rounded-full border-2 border-white shadow-sm"></div>
          </button>
          <div>
            <span className="subtitle-eng block mb-0.5">Welcome back</span>
            <h1 className="text-xl font-extrabold tracking-tight leading-none">Alex Johnson <span className="text-primary-dark">👋</span></h1>
          </div>
        </div>
        <button className="size-11 flex items-center justify-center rounded-2xl bg-white shadow-soft border border-gray-100 hover:bg-gray-50 transition-colors">
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="absolute top-3.5 right-3.5 size-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        </button>
      </header>

      {/* Search */}
      <div className="px-6 mb-8">
        <div className="relative group">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            className="w-full h-14 pl-14 pr-5 rounded-2xl bg-white shadow-soft border border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-base placeholder:text-gray-300 placeholder:font-medium"
            placeholder="Search breed, location..."
            type="text"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mb-10 overflow-x-auto no-scrollbar flex gap-4">
        {[
          { id: 'all', icon: 'pets', label: '全部', sub: 'ALL' },
          { id: 'dog', icon: '🐩', label: '狗狗', sub: 'DOGS' },
          { id: 'cat', icon: '🐈', label: '猫咪', sub: 'CATS' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id as any)}
            className={`shrink-0 flex flex-col items-center justify-center w-24 py-4 rounded-2xl border transition-all duration-300 ${category === cat.id ? 'bg-primary border-primary shadow-glow scale-105' : 'bg-white border-gray-100 shadow-soft'}`}
          >
            <span className={`text-2xl mb-1 ${category === cat.id ? 'animate-bounce' : ''}`}>
              {cat.id === 'all' ? <span className="material-symbols-outlined">pets</span> : cat.icon}
            </span>
            <span className="text-xs font-black tracking-tight leading-none">{cat.label}</span>
            <span className={`text-[8px] font-bold mt-1 opacity-60 tracking-widest`}>{cat.sub}</span>
          </button>
        ))}
      </div>

      {/* Main List */}
      <main className="px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="subtitle-eng block mb-1">New arrivals</span>
            <h2 className="text-2xl font-black tracking-tight">新成员 <span className="text-primary-dark">●</span></h2>
          </div>
          <button className="text-[11px] font-bold text-primary-dark uppercase tracking-widest hover:underline">See all / 全部</button>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {filteredPets.map(pet => (
            <div
              key={pet.id}
              onClick={() => onSelectPet(pet)}
              className="group bg-white rounded-3xl shadow-soft border border-gray-100/50 p-3 flex flex-col gap-4 cursor-pointer active:scale-95 transition-all duration-300"
            >
              <div className="relative aspect-[1/1.2] rounded-2xl overflow-hidden shadow-sm">
                <img src={pet.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={pet.name} />
                <div className="absolute top-3 left-3 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[9px] text-white font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[10px]">near_me</span> {pet.distance}
                </div>
              </div>
              <div className="px-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold tracking-tight truncate leading-tight">{pet.name}</h3>
                  <div className={`size-6 rounded-full flex items-center justify-center text-[10px] font-black ${pet.gender === '公' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                    {pet.gender === '公' ? 'M' : 'F'}
                  </div>
                </div>
                <div className="flex flex-col mt-0.5">
                  <span className="text-[11px] font-bold text-text-muted truncate">{pet.breed}</span>
                  <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mt-1">{pet.age} / {pet.weight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-2xl border-t border-gray-100/50 flex justify-between items-center h-24 px-10 z-50">
        <button className="text-primary-dark flex flex-col items-center gap-1 transition-transform active:scale-90">
          <span className="material-symbols-outlined text-[32px] fill-current">home</span>
          <span className="text-[10px] font-black uppercase tracking-tight">首页</span>
        </button>
        <button onClick={onFavorites} className="text-gray-300 hover:text-primary-dark flex flex-col items-center gap-1 transition-transform active:scale-90">
          <span className="material-symbols-outlined text-[32px]">favorite</span>
          <span className="text-[10px] font-black uppercase tracking-tight">收藏</span>
        </button>
        <button className="text-gray-300 flex flex-col items-center gap-1 transition-transform active:scale-90">
          <span className="material-symbols-outlined text-[32px]">chat_bubble</span>
          <span className="text-[10px] font-black uppercase tracking-tight">聊天</span>
        </button>
        <button onClick={onProfile} className="text-gray-300 flex flex-col items-center gap-1 transition-transform active:scale-90">
          <span className="material-symbols-outlined text-[32px]">person</span>
          <span className="text-[10px] font-black uppercase tracking-tight">我的</span>
        </button>
      </nav>
    </div>
  );
};

export default Home;
