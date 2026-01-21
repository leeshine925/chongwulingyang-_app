
import React, { useState, useEffect } from 'react';
import { Pet, View } from './types';
import { petService } from './services/petService';
import { applicationService } from './services/applicationService';
import Home from './pages/Home';
import PetDetail from './pages/PetDetail';
import ApplicationForm from './pages/ApplicationForm';
import Profile from './pages/Profile';
import ChatPage from './pages/ChatPage';
import Favorites from './pages/Favorites';
import Login from './pages/Login';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('pawsitive_is_logged_in') === 'true';
  });
  const [currentView, setCurrentView] = useState<View>(() => {
    return (localStorage.getItem('pawsitive_is_logged_in') === 'true') ? 'home' : 'login';
  });
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('pawsitive_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    localStorage.setItem('pawsitive_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (isLoggedIn) {
      applicationService.getMyApplications('Alex Johnson').then(apps => {
        setApplications(apps);
      });
    }
  }, [isLoggedIn]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleSelectPet = (pet: Pet) => {
    setSelectedPet(pet);
    setCurrentView('detail');
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('pawsitive_is_logged_in', 'true');
    setCurrentView('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('pawsitive_is_logged_in');
    setApplications([]); // Clear session-based applications
    setCurrentView('login');
  };

  const renderView = () => {
    // If not logged in, force login view
    if (!isLoggedIn) return <Login onLogin={handleLogin} />;

    switch (currentView) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'home':
        return <Home
          onSelectPet={handleSelectPet}
          onProfile={() => setCurrentView('profile')}
          onFavorites={() => setCurrentView('favorites')}
        />;
      case 'favorites':
        return <Favorites
          onBack={() => setCurrentView('home')}
          onSelectPet={handleSelectPet}
          favoriteIds={favorites}
        />;
      case 'detail':
        return selectedPet ? (
          <PetDetail
            pet={selectedPet}
            onBack={() => setCurrentView('home')}
            onAdopt={() => setCurrentView('form')}
            onChat={() => setCurrentView('chat')}
            isFavorite={favorites.includes(selectedPet.id)}
            onToggleFavorite={() => toggleFavorite(selectedPet.id)}
          />
        ) : <Home onSelectPet={handleSelectPet} onProfile={() => setCurrentView('profile')} onFavorites={() => setCurrentView('favorites')} />;
      case 'form':
        return selectedPet ? (
          <ApplicationForm
            pet={selectedPet}
            onBack={() => setCurrentView('detail')}
            onComplete={(app) => {
              setApplications(prev => [...prev, app]);
              setCurrentView('profile');
            }}
          />
        ) : null;
      case 'profile':
        return <Profile
          onBack={() => setCurrentView('home')}
          onFavorites={() => setCurrentView('favorites')}
          onLogout={handleLogout}
          applications={applications}
          favoritesCount={favorites.length}
          onSelectPetById={(id) => {
            petService.getPetById(id).then(pet => {
              if (pet) handleSelectPet(pet);
            });
          }}
        />;
      case 'chat':
        return selectedPet ? (
          <ChatPage
            pet={selectedPet}
            onBack={() => setCurrentView('detail')}
          />
        ) : null;
      default:
        return <Home onSelectPet={handleSelectPet} onProfile={() => setCurrentView('profile')} onFavorites={() => setCurrentView('favorites')} />;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen relative overflow-hidden bg-background-light shadow-2xl">
      {renderView()}
    </div>
  );
};

export default App;
