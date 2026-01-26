import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { petService } from '../../services/petService';
import { Pet } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

const PetEditor: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const { user } = useAuth();
    const shelterId = user?.shelterId;

    const [formData, setFormData] = useState({
        name: '',
        breed: '',
        age: '',
        gender: '公',
        weight: '',
        location: '加州圣地亚哥', // Default
        description: '',
        imageUrl: '',
        category: 'dog',
        tags: '' // Space separated
    });

    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEdit && id) {
            loadPet(id);
        }
    }, [id]);

    const loadPet = async (petId: string) => {
        const pet = await petService.getPetById(petId);
        if (pet) {
            setFormData({
                name: pet.name,
                breed: pet.breed,
                age: pet.age,
                gender: pet.gender,
                weight: pet.weight,
                location: pet.location,
                description: pet.description,
                imageUrl: pet.imageUrl,
                category: pet.category,
                tags: pet.tags.join(' ')
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!shelterId) {
            alert('错误：无法获取收容所信息');
            return;
        }
        setSaving(true);

        const payload = {
            ...formData,
            tags: formData.tags.split(' ').filter(t => t.trim().length > 0),
            gender: formData.gender as '公' | '母',
            category: formData.category as 'dog' | 'cat' | 'other',
            distance: '0km',
            shelterId: shelterId // API needs this for create
        };

        let success = false;
        if (isEdit && id) {
            success = await petService.updatePet(id, payload);
        } else {
            success = await petService.createPet(payload);
        }

        setSaving(false);
        if (success) {
            navigate('/admin/pets');
        } else {
            alert('保存失败，请检查输入或重试');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate('/admin/pets')} className="size-10 rounded-full hover:bg-gray-100 flex items-center justify-center">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div>
                    <h2 className="text-2xl font-black text-text-main">{isEdit ? '编辑宠物' : '发布新宠物'}</h2>
                    <p className="text-gray-400 font-medium text-sm">完善宠物资料，帮助它更快找到家</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-soft border border-gray-100 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">昵称</span>
                            <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" placeholder="例如：旺财" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">品种</span>
                            <input required type="text" value={formData.breed} onChange={e => setFormData({ ...formData, breed: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" placeholder="例如：金毛" />
                        </label>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">年龄</span>
                            <input required type="text" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" placeholder="例如：2 岁" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">体重</span>
                            <input required type="text" value={formData.weight} onChange={e => setFormData({ ...formData, weight: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" placeholder="例如：10 kg" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">性别</span>
                            <select value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50">
                                <option value="公">公</option>
                                <option value="母">母</option>
                            </select>
                        </label>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">分类</span>
                            <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50">
                                <option value="dog">狗狗</option>
                                <option value="cat">猫咪</option>
                                <option value="other">其他</option>
                            </select>
                        </label>
                        <label className="block">
                            <span className="text-sm font-bold text-gray-500 mb-2 block">位置</span>
                            <input required type="text" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" />
                        </label>
                    </div>

                    <label className="block">
                        <span className="text-sm font-bold text-gray-500 mb-2 block">标签 (空格分隔)</span>
                        <input type="text" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" placeholder="例如：已疫苗 亲人 乖巧" />
                    </label>

                    <label className="block">
                        <span className="text-sm font-bold text-gray-500 mb-2 block">图片链接</span>
                        <input required type="text" value={formData.imageUrl} onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} className="w-full h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-primary px-4 bg-gray-50/50" placeholder="https://..." />
                        {formData.imageUrl && (
                            <img src={formData.imageUrl} alt="Preview" className="mt-4 h-48 rounded-2xl object-cover border-4 border-white shadow-sm" />
                        )}
                    </label>

                    <label className="block">
                        <span className="text-sm font-bold text-gray-500 mb-2 block">详细描述</span>
                        <textarea required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full h-32 rounded-xl border-gray-200 focus:border-primary focus:ring-primary p-4 bg-gray-50/50" placeholder="介绍一下这只宠物的性格、喜好..." />
                    </label>

                    <div className="pt-4 flex justify-end gap-4">
                        <button type="button" onClick={() => navigate('/admin/pets')} className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors">取消</button>
                        <button type="submit" disabled={saving} className="px-8 py-3 rounded-xl bg-primary text-white font-bold shadow-glow hover:bg-primary-dark transition-colors disabled:opacity-70">
                            {saving ? '保存中...' : '提交保存'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PetEditor;
