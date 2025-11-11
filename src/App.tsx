import { useState } from 'react';
import LoginPage from './components/LoginPage';
import CandleGame from './components/CandleGame';
import GreetingCards from './components/GreetingCards';
import PhotoGallery from './components/PhotoGallery';
import AudioPlayer from './components/AudioPlayer';

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'game' | 'greeting' | 'gallery'>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('game');
  };

  const handleGameComplete = () => {
    setCurrentPage('greeting');
  };

  const handleGreetingComplete = () => {
    setCurrentPage('gallery');
  };

  return (
    <>
      <AudioPlayer isAuthenticated={isAuthenticated} />
      {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentPage === 'game' && <CandleGame onComplete={handleGameComplete} />}
      {currentPage === 'greeting' && <GreetingCards onComplete={handleGreetingComplete} />}
      {currentPage === 'gallery' && <PhotoGallery />}
    </>
  );
}

export default App;
