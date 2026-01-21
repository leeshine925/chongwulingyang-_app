
import React from 'react';
import { Pet } from '../types';
import { petService } from '../services/petService';

interface FavoritesProps {
  onBack: () => void;
  onSelectPet: (pet: Pet) => void;
  favoriteIds: string[];
}

const Favorites: React.FC<FavoritesProps> = ({ onBack, onSelectPet, favoriteIds }) => {
  const [favoritePets, setFavoritePets] = React.useState<Pet[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchFavorites = async () => {
      setLoading(true);
      if (favoriteIds.length > 0) {
        const pets = await petService.getPetsByIds(favoriteIds);
        setFavoritePets(pets);
      } else {
        setFavoritePets([]);
      }
      setLoading(false);
    };
    fetchFavorites();
  }, [favoriteIds]);

  return (
    <div className="min-h-screen bg-background-light pb-24">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-4 border-b border-gray-50 flex items-center justify-between">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-gray-50">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">我的收藏</h2>
        <div className="size-10"></div>
      </header>

      <main className="px-5 pt-6">
        {favoritePets.length === 0 ? (
          <div className="mt-20 flex flex-col items-center text-center px-10">
            <div className="size-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[48px] text-gray-300">favorite</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">还没有收藏宠物</h3>
            <p className="text-gray-400 mt-2 text-sm leading-relaxed">
              快去发现页面看看有没有心仪的小伙伴吧，点击爱心即可收藏！
            </p>
            <button
              onClick={onBack}
              className="mt-8 px-8 py-3 bg-primary text-primary-content font-bold rounded-2xl shadow-glow active:scale-95 transition-all"
            >
              去发现
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {favoritePets.map(pet => (
              <div
                key={pet.id}
                onClick={() => onSelectPet(pet)}
                className="group flex flex-col gap-3 bg-white p-3 rounded-2xl shadow-soft border border-gray-100 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                  <img src={pet.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={pet.name} />
                  <div className="absolute top-2 right-2 size-8 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-red-500">
                    <span className="material-symbols-outlined text-[20px] fill-current">favorite</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-bold truncate">{pet.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${pet.gender === '公' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}>
                      {pet.gender}
                    </span>
                  </div>
                  <p className="text-text-muted text-xs mt-0.5">{pet.breed}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
