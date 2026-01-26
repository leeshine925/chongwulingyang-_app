import React, { useEffect, useState } from 'react';
import { applicationService } from '../../services/applicationService';
import { Application } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

const ApplicationReview: React.FC = () => {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const shelterId = user?.shelterId;

    useEffect(() => {
        if (shelterId) {
            loadApplications();
        }
    }, [shelterId]);

    const loadApplications = async () => {
        if (!shelterId) return;
        setLoading(true);
        const data = await applicationService.getShelterApplications(shelterId);
        setApplications(data);
        setLoading(false);
    };

    const handleStatusUpdate = async (id: string, status: 'approved' | 'rejected') => {
        const success = await applicationService.updateStatus(id, status);
        if (success) {
            loadApplications();
        } else {
            alert('操作失败');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-text-main">领养审批</h2>
                <p className="text-gray-400 font-medium text-sm mt-1">审批来自用户的领养申请</p>
            </div>

            {loading ? (
                <div className="text-center py-12 text-gray-400">加载中...</div>
            ) : applications.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
                    <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">inbox</span>
                    <p className="text-gray-400 font-bold">暂无待处理申请</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {applications.map(app => (
                        <div key={app.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-soft flex gap-6">
                            {/* Pet Info */}
                            <div className="w-1/4 min-w-[160px] border-r border-gray-50 pr-6 flex flex-col items-center text-center">
                                <img src={app.petImageUrl} className="size-24 rounded-2xl object-cover shadow-sm mb-3" alt={app.petName} />
                                <h3 className="font-bold text-text-main">{app.petName}</h3>
                                <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-full mt-2">{app.petBreed}</span>
                            </div>

                            {/* Applicant Info & Reason */}
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            {app.applicantName?.[0] || 'U'}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-text-main">{app.applicantName}</h4>
                                            <p className="text-xs text-gray-400">{app.contactInfo} · {app.date}</p>
                                        </div>
                                    </div>
                                    <div>
                                        {app.status === 'pending' ? (
                                            <span className="bg-yellow-50 text-yellow-600 px-3 py-1 rounded-full text-xs font-bold border border-yellow-100">待审核</span>
                                        ) : app.status === 'approved' ? (
                                            <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold border border-green-100">已通过</span>
                                        ) : (
                                            <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold border border-red-100">已拒绝</span>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50 text-sm text-gray-600 leading-relaxed whitespace-pre-line mb-6">
                                    <span className="block text-xs font-black text-gray-300 uppercase tracking-widest mb-1">Application Message</span>
                                    {app.message}
                                </div>

                                {app.status === 'pending' && (
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => handleStatusUpdate(app.id, 'approved')}
                                            className="flex-1 h-12 bg-primary text-white font-bold rounded-xl shadow-glow hover:bg-primary-dark transition-colors"
                                        >
                                            同意领养
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(app.id, 'rejected')}
                                            className="px-6 h-12 border border-gray-200 font-bold rounded-xl hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-colors"
                                        >
                                            婉拒
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ApplicationReview;
