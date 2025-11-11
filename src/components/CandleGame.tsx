import { useState, useEffect } from 'react';
import { Flame, Gift, Sparkles } from 'lucide-react';

interface CandleGameProps {
  onComplete: () => void;
}

export default function CandleGame({ onComplete }: CandleGameProps) {
  const [isBlowing, setIsBlowing] = useState(false);
  const [blowProgress, setBlowProgress] = useState(0);
  const [isLit, setIsLit] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [fireworks, setFireworks] = useState<Array<{ id: number; left: number; top: number }>>([]);
  const [gifts, setGifts] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    if (blowProgress >= 100) {
      setIsLit(false);
      
      // Trigger fireworks
      const newFireworks = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        top: Math.random() * 80,
      }));
      setFireworks(newFireworks);
      
      // Trigger falling gifts
      const newGifts = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
      }));
      setGifts(newGifts);
      
      // Wait 3.5 seconds to let user enjoy the celebration
      setTimeout(() => {
        setShowDialog(true);
      }, 3500);
    }
  }, [blowProgress]);

  const handleMouseDown = () => {
    setIsBlowing(true);
  };

  const handleMouseUp = () => {
    setIsBlowing(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBlowing && isLit) {
      interval = setInterval(() => {
        setBlowProgress((prev) => Math.min(prev + 2, 100));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isBlowing, isLit]);

  const handleContinue = () => {
    setShowDialog(false);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {!showDialog ? (
        <div className="text-center z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-pulse">
            Tiup Lilinnya Sayang! 🎂
          </h2>

          {/* Fireworks Display */}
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

          {/* Falling Gifts */}
          {gifts.map((gift) => (
            <div
              key={gift.id}
              className="absolute text-red-500 animate-gift-throw"
              style={{
                left: `${gift.left}%`,
                top: '0',
                animationDelay: `${gift.delay}s`,
              }}
            >
              <Gift size={32} fill="currentColor" />
            </div>
          ))}

          {/* Multiple Candles */}
          <div className="relative mb-12">
            <div className="flex justify-center gap-4 flex-wrap max-w-4xl mx-auto">
              {Array.from({ length: 26 }).map((_, i) => (
                <div key={i} className="relative">
                  <div className="bg-gradient-to-br from-pink-400 to-pink-600 w-12 h-24 rounded-lg shadow-lg">
                    {isLit && (
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                        <Flame
                          className="text-orange-400 animate-flicker"
                          size={24}
                          fill="currentColor"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 w-64 mx-auto">
            <div className="bg-gray-700 rounded-full h-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-full transition-all duration-300"
                style={{ width: `${blowProgress}%` }}
              />
            </div>
            <p className="text-white mt-2">{Math.round(blowProgress)}%</p>
          </div>

          <button
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            disabled={!isLit}
            className="mt-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-full text-xl font-semibold hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50"
          >
            {isLit ? 'Tahan untuk Meniup 💨' : 'Lilin Mati! 🎉'}
          </button>
        </div>
      ) : (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-3xl shadow-2xl max-w-md mx-4 text-center transform animate-scale-up">
            <h1 className="text-5xl font-bold text-white mb-4">
              🎉 Selamat Ulang Tahun! 🎉
            </h1>
            <h2 className="text-3xl font-bold text-yellow-300 mb-6">
              MARIATUL KIPTIYAH
            </h2>
            <p className="text-white text-xl mb-8">
              Semoga di usia 26 tahun ini, Maya selalu dikelilingi kebahagiaan, kesehatan, dan cinta yang tulus ❤️
            </p>
            <button
              onClick={handleContinue}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Lanjut ke Pesan Spesial 💌
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
