import { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const [fireworks, setFireworks] = useState<Array<{ id: number; left: number; top: number }>>([]);
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    // Update countdown every second
    const countdownInterval = setInterval(() => {
      const now = new Date();
      const targetDate = new Date(2025, 10, 13, 0, 0, 0);
      
      if (now >= targetDate) {
        setCountdown('');
      } else {
        const diff = targetDate.getTime() - now.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        setCountdown(`${days}h ${hours}j ${minutes}m ${seconds}d`);
      }
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  useEffect(() => {
    const heartInterval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100,
        delay: Math.random() * 2,
      };
      setHearts((prev) => [...prev.slice(-20), newHeart]);
    }, 300);

    return () => clearInterval(heartInterval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin password - always accessible
    if (password === 'ganteng') {
      triggerFireworks();
      setTimeout(() => {
        onLogin();
      }, 2000);
      return;
    }
    
    // Birthday password - only on November 13, 2025
    if (password === '13111999') {
      const today = new Date();
      const unlockedDate = new Date(2025, 10, 13); // November 13, 2025
      
      if (today.toDateString() === unlockedDate.toDateString() || today > unlockedDate) {
        triggerFireworks();
        setTimeout(() => {
          onLogin();
        }, 2000);
      } else {
        setError(`Password ini baru bisa digunakan pada 13 November 2025 💝`);
        setTimeout(() => setError(''), 3000);
      }
      return;
    }
    
    // Wrong password
    setError('Password salah, coba lagi sayang ❤️');
    setTimeout(() => setError(''), 3000);
  };

  const triggerFireworks = () => {
    const newFireworks = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      top: Math.random() * 80,
    }));
    setFireworks(newFireworks);
    setTimeout(() => setFireworks([]), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center relative overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 text-pink-300 animate-float-up opacity-70"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart fill="currentColor" size={24} />
        </div>
      ))}

      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute animate-firework"
          style={{
            left: `${fw.left}%`,
            top: `${fw.top}%`,
          }}
        >
          <Sparkles className="text-yellow-300" size={32} />
        </div>
      ))}

      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-md w-full mx-4 transform hover:scale-105 transition-transform duration-300">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-700 mb-2">
            Surprise untuk Maya ❤️
          </h1>
          <p className="text-blue-600">Masukkan password khusus kamu</p>
          
          {countdown && (
            <div className="mt-4 p-4 bg-gradient-to-r from-pink-100 to-red-100 rounded-xl border-2 border-pink-300">
              <div className="flex items-center justify-center gap-2 text-pink-700 font-semibold">
                <Sparkles size={20} />
                <span>Countdown: {countdown}</span>
              </div>
              <p className="text-xs text-pink-600 mt-2">
                Sabar menunggu momen spesial 🎂✨
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Hari dimana kau terlahir di dunia untuk jadi miliku..."
              className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500 text-center text-lg"
            />
          </div>

          {error && (
            <p className="text-red-500 text-center animate-bounce">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-400 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-500 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Buka Surprise 🎁
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className="text-blue-500 text-sm">
            💡 Clue: Tanggal lahir Maya (format: DDMMYYYY)
          </p>
          <p className="text-blue-500 text-sm">
            Made with 💙 for Mariatul Kiptiyah
          </p>
        </div>
      </div>
    </div>
  );
}
