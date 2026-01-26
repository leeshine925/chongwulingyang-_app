import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const AdminLayout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, logout, loading } = useAuth();

    useEffect(() => {
        if (!loading) {
            if (!isAuthenticated) {
                navigate('/login');
            } else if (user?.role !== 'shelter_admin') {
                alert('您没有权限访问管理后台');
                navigate('/');
            }
        }
    }, [isAuthenticated, user, loading, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { label: '宠物管理', icon: 'pets', path: '/admin/pets' },
        { label: '领养审批', icon: 'assignment_turned_in', path: '/admin/applications' },
    ];

    if (loading) return <div className="p-10 text-center text-gray-400">加载中...</div>;
    if (!isAuthenticated || user?.role !== 'shelter_admin') return null;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full z-10">
                <div className="p-6 border-b border-gray-50">
                    <div className="flex items-center gap-3">
                        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                            {user.name[0]}
                        </div>
                        <div>
                            <h1 className="font-black text-lg text-text-main line-clamp-1">管理后台</h1>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">{user.name}</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {menuItems.map(item => (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${location.pathname.startsWith(item.path) ? 'bg-primary text-white shadow-glow' : 'text-gray-400 hover:bg-gray-50 hover:text-text-main'}`}
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-50">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all font-bold"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        退出登录
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
