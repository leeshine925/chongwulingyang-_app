
import React from 'react';

interface ProfileProps {
  onBack: () => void;
  onFavorites: () => void;
  onLogout: () => void;
  applications: any[];
  favoritesCount: number;
  onSelectPetById: (id: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ onBack, onFavorites, onLogout, applications, favoritesCount, onSelectPetById }) => {
  return (
    <div className="min-h-screen bg-background-light pb-24">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-4 border-b border-gray-50 flex items-center justify-between">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-gray-50">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">个人中心</h2>
        <div className="size-10"></div>
      </header>

      {/* User Info */}
      <section className="flex flex-col items-center pt-8 pb-6">
        <div className="relative">
          <div className="size-28 rounded-full bg-cover bg-center ring-4 ring-white shadow-lg" style={{backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAHCHTnlOXs96hmX1Qa8xgrieLLhp4v_dVLqqAJDl93O1JJai6Bk7uPyGHaclh5rs3jYGOVmiapxTBpU9T29CuKgNduqtfzF5XUNLCxkkcE2cR7vipFaZOx8j2Wmi9HXYi4FVOLecfBmhaSAWwfMZUqZ5ixgNtasj61dGx80omX1bqKAAfIMbco566-x6lc9XShbCZgPvEiI42jaGA8QhfM8TKJlyBnEueVLOZpSIIfZsayt3W5vlXD2GH7vZTSzxE3tXl0alRo4PI')`}}></div>
          <div className="absolute bottom-1 right-1 bg-primary p-1.5 rounded-full ring-2 ring-white text-black flex items-center justify-center">
            <span className="material-symbols-outlined text-[16px] font-bold">pets</span>
          </div>
        </div>
        <div className="mt-4 text-center">
          <h1 className="text-2xl font-bold">Alex Johnson</h1>
          <p className="text-sm text-gray-400 font-medium mt-1">加入日期 2023</p>
          <button className="mt-3 px-6 py-2 rounded-full bg-white border border-gray-100 text-sm font-bold text-gray-700 hover:bg-gray-50">
            编辑资料
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="px-5 mb-8">
        <div className="flex gap-3">
          {[
            { label: '收藏', value: favoritesCount, action: onFavorites },
            { label: '审核中', value: applications.length, action: () => {} },
            { label: '发布', value: 0, action: () => {} }
          ].map((stat, i) => (
            <div 
              key={i} 
              onClick={stat.action}
              className="flex-1 bg-white p-4 rounded-2xl shadow-soft border border-gray-50 text-center cursor-pointer active:scale-95 transition-transform"
            >
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section className="px-5 mb-8">
        <h2 className="text-xl font-bold mb-4">我的申请</h2>
        <div className="space-y-3">
          {applications.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-gray-200 text-gray-400 italic">
              暂无申请记录
            </div>
          ) : (
            applications.map(app => (
              <div 
                key={app.id} 
                onClick={() => onSelectPetById(app.petId)}
                className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 cursor-pointer hover:border-primary/50 transition-colors"
              >
                <img src={app.petImageUrl} className="size-16 rounded-xl object-cover" alt={app.petName} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold">{app.petName}</h3>
                    <span className="px-2.5 py-1 bg-yellow-50 text-yellow-600 text-[10px] font-bold rounded-full">
                      {app.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{app.petBreed} • {app.date}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Menu */}
      <section className="px-5 space-y-3">
        <div className="bg-white rounded-2xl border border-gray-50 overflow-hidden shadow-soft">
          <button 
            onClick={onFavorites}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-pink-500">favorite</span>
              <span className="font-bold text-sm">我的收藏</span>
            </div>
            <span className="material-symbols-outlined text-gray-300">chevron_right</span>
          </button>
          <div className="h-px bg-gray-50 ml-12"></div>
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-blue-500">article</span>
              <span className="font-bold text-sm">我的动态</span>
            </div>
            <span className="material-symbols-outlined text-gray-300">chevron_right</span>
          </button>
        </div>
        <button 
          onClick={onLogout}
          className="w-full bg-white p-4 rounded-2xl border border-gray-50 text-red-500 font-bold text-sm shadow-soft hover:bg-red-50 transition-colors text-left flex items-center gap-3 active:scale-95"
        >
          <span className="material-symbols-outlined">logout</span>
          退出登录
        </button>
      </section>
    </div>
  );
};

export default Profile;
