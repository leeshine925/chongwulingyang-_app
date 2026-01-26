import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pet } from '../../types';
import { petService } from '../../services/petService';
import { useAuth } from '../../contexts/AuthContext';

const PetManager: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [pets, setPets] = useState<Pet[]>([]);
    const [loading, setLoading] = useState(true);

    const shelterId = user?.shelterId;

    useEffect(() => {
        if (shelterId) {
            loadPets();
        }
    }, [shelterId]);

    const loadPets = async () => {
        if (!shelterId) return;
        setLoading(true);
        const data = await petService.getShelterPets(shelterId);
        setPets(data);
        setLoading(false);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('确定要删除这只宠物吗？')) {
            const success = await petService.deletePet(id);
            if (success) {
                loadPets();
            } else {
                alert('删除失败');
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-black text-text-main">宠物管理</h2>
                    <p className="text-gray-400 font-medium text-sm mt-1">管理您发布的待领养宠物</p>
                </div>
                <button
                    onClick={() => navigate('/admin/pets/new')}
                    className="bg-text-main text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-black transition-colors shadow-soft"
                >
                    <span className="material-symbols-outlined">add</span>
                    发布宠物
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="p-6 text-xs text-gray-400 font-black uppercase tracking-widest">宠物信息</th>
                            <th className="p-6 text-xs text-gray-400 font-black uppercase tracking-widest">状态</th>
                            <th className="p-6 text-xs text-gray-400 font-black uppercase tracking-widest">统计</th>
                            <th className="p-6 text-xs text-gray-400 font-black uppercase tracking-widest text-right">操作</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {loading ? (
                            <tr><td colSpan={4} className="p-10 text-center text-gray-400">加载中...</td></tr>
                        ) : pets.length === 0 ? (
                            <tr><td colSpan={4} className="p-10 text-center text-gray-400">暂无宠物数据</td></tr>
                        ) : (
                            pets.map(pet => (
                                <tr key={pet.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <img src={pet.imageUrl} className="size-16 rounded-2xl object-cover shadow-sm" alt={pet.name} />
                                            <div>
                                                <h3 className="font-bold text-text-main">{pet.name}</h3>
                                                <p className="text-xs text-gray-400 mt-0.5">{pet.breed} · {pet.gender} · {pet.age}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">待领养</span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex gap-4 text-xs font-bold text-gray-400">
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">visibility</span> 128</span>
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">favorite</span> 12</span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => navigate(`/admin/pets/edit/${pet.id}`)} className="size-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                            <button onClick={() => handleDelete(pet.id)} className="size-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-100 transition-colors">
                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PetManager;
