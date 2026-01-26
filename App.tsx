import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate, useLocation, useParams, Outlet } from 'react-router-dom';
import { Pet } from './types';
import { petService } from './services/petService';
import { applicationService } from './services/applicationService';

// Pages
import Home from './pages/Home';
import PetDetail from './pages/PetDetail';
import ApplicationForm from './pages/ApplicationForm';
import Profile from './pages/Profile';
import ChatPage from './pages/ChatPage';
import Favorites from './pages/Favorites';
import Login from './pages/Login';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import PetManager from './pages/admin/PetManager';
import PetEditor from './pages/admin/PetEditor';
import ApplicationReview from './pages/admin/ApplicationReview';

// Auth
import { AuthProvider, useAuth } from './contexts/AuthContext';

// --- Client Layout & Logic (Refactored to Layout) ---

const ClientLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, login, logout } = useAuth();

  // Global User Data
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('pawsitive_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    localStorage.setItem('pawsitive_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (location.pathname.startsWith('/admin')) return;

    if (isAuthenticated && user) {
      applicationService.getMyApplications(user.id).then(setApplications);
    } else if (location.pathname !== '/login' && location.pathname !== '/') {
      // Allow home page without login? Maybe not based on original code.
      // Original: if loggedIn -> fetch; else if not login -> nav to login.
      navigate('/login');
    }
  }, [isAuthenticated, user, navigate, location.pathname]);

  const handleLogin = () => {
    // Wrapper for existing consumers
    // This might be redundant if we update Login page to use useAuth directly
    // But for compatibility with existing context interface:
    login('adopter');
  };

  const handleLogout = () => {
    logout();
    setApplications([]);
    navigate('/login');
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]);
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen relative overflow-hidden bg-background-light shadow-2xl">
      <Outlet context={{ isLoggedIn: isAuthenticated, handleLogin, handleLogout, favorites, toggleFavorite, applications, setApplications }} />
    </div>
  );
};

// --- wrappers utilizing context ---
import { useOutletContext } from 'react-router-dom';

type ClientContextType = {
  isLoggedIn: boolean;
  handleLogin: () => void;
  handleLogout: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  applications: any[];
  setApplications: React.Dispatch<React.SetStateAction<any[]>>;
};

const WrapperHome = () => {
  const navigate = useNavigate();
  return <Home onSelectPet={(pet) => navigate(`/pet/${pet.id}`)} onProfile={() => navigate('/profile')} onFavorites={() => navigate('/favorites')} />;
}

const WrapperLogin = () => {
  return <Login />;
}

const WrapperProfile = () => {
  const navigate = useNavigate();
  const { handleLogout, applications, favorites } = useOutletContext<ClientContextType>();
  return <Profile
    onBack={() => navigate('/')}
    onFavorites={() => navigate('/favorites')}
    onLogout={handleLogout}
    applications={applications}
    favoritesCount={favorites.length}
    onSelectPetById={(id) => navigate(`/pet/${id}`)}
  />;
}

const WrapperFavorites = () => {
  const navigate = useNavigate();
  const { favorites } = useOutletContext<ClientContextType>();
  return <Favorites onBack={() => navigate('/')} onSelectPet={(pet) => navigate(`/pet/${pet.id}`)} favoriteIds={favorites} />;
}

const WrapperPetDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useOutletContext<ClientContextType>();
  const [pet, setPet] = useState<Pet | null>(null);
  useEffect(() => { if (id) petService.getPetById(id).then(setPet); }, [id]);

  if (!pet) return <div>Loading...</div>;
  return <PetDetail pet={pet} onBack={() => navigate(-1)} onAdopt={() => navigate(`/adopt/${pet.id}`)} onChat={() => navigate(`/chat/${pet.id}`)} isFavorite={favorites.includes(pet.id)} onToggleFavorite={() => toggleFavorite(pet.id)} />;
}

const WrapperApplicationForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setApplications } = useOutletContext<ClientContextType>();
  const [pet, setPet] = useState<Pet | null>(null);
  useEffect(() => { if (id) petService.getPetById(id).then(setPet); }, [id]);

  if (!pet) return <div>Loading...</div>;
  return <ApplicationForm pet={pet} onBack={() => navigate(-1)} onComplete={(app) => { setApplications((prev: any) => [...prev, app]); navigate('/profile'); }} />;
}

const WrapperChatPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  useEffect(() => { if (id) petService.getPetById(id).then(setPet); }, [id]);
  if (!pet) return <div>Loading...</div>;
  return <ChatPage pet={pet} onBack={() => navigate(-1)} />;
}


// --- Main App Component ---

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin Routes - Defined FIRST */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/pets" replace />} />
            <Route path="pets" element={<PetManager />} />
            <Route path="pets/new" element={<PetEditor />} />
            <Route path="pets/edit/:id" element={<PetEditor />} />
            <Route path="applications" element={<ApplicationReview />} />
          </Route>

          {/* Client Layout Routes */}
          <Route element={<ClientLayout />}>
            <Route path="/login" element={<WrapperLogin />} />
            <Route path="/" element={<WrapperHome />} />
            <Route path="/pet/:id" element={<WrapperPetDetail />} />
            <Route path="/adopt/:id" element={<WrapperApplicationForm />} />
            <Route path="/chat/:id" element={<WrapperChatPage />} />
            <Route path="/profile" element={<WrapperProfile />} />
            <Route path="/favorites" element={<WrapperFavorites />} />
          </Route>

          {/* Fallback 404 */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
              <h1 className="text-4xl font-bold text-gray-800">404</h1>
              <p className="text-gray-600 mt-2">页面未找到</p>
              <a href="/" className="mt-4 text-primary hover:underline">返回首页</a>
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
