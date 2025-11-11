import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Gift, Sparkles } from 'lucide-react';

export default function PhotoGallery() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [kesan, setKesan] = useState('');
  const [harapan, setHarapan] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [gifts, setGifts] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const [fireworks, setFireworks] = useState<Array<{ id: number; left: number; top: number }>>([]);

  const photos = [
    { url: '/photos/1.jpg', caption: 'Kenangan Indah Kita 1' },
    { url: '/photos/2.jpg', caption: 'Kenangan Indah Kita 2' },
    { url: '/photos/3.jpg', caption: 'Kenangan Indah Kita 3' },
    { url: '/photos/4.jpg', caption: 'Kenangan Indah Kita 4' },
    { url: '/photos/5.jpg', caption: 'Kenangan Indah Kita 5' },
    { url: '/photos/6.jpg', caption: 'Kenangan Indah Kita 6' },
    { url: '/photos/7.jpg', caption: 'Kenangan Indah Kita 7' },
    { url: '/photos/8.jpg', caption: 'Kenangan Indah Kita 8' },
    { url: '/photos/9.jpg', caption: 'Kenangan Indah Kita 9' },
    { url: '/photos/10.jpg', caption: 'Kenangan Indah Kita 10' },
  ];

  useEffect(() => {
    const giftInterval = setInterval(() => {
      const newGift = {
        id: Date.now(),
        left: Math.random() * 100,
        delay: Math.random() * 2,
      };
      setGifts((prev) => [...prev.slice(-15), newGift]);
    }, 500);

    return () => clearInterval(giftInterval);
  }, []);

  useEffect(() => {
    const fireworkInterval = setInterval(() => {
      const newFirework = {
        id: Date.now(),
        left: Math.random() * 100,
        top: Math.random() * 80,
      };
      setFireworks((prev) => [...prev.slice(-10), newFirework]);
    }, 800);

    return () => clearInterval(fireworkInterval);
  }, []);

  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(autoSlide);
  }, [photos.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % photos.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const sendWhatsApp = () => {
    // don't send empty messages
    if (!kesan.trim() && !harapan.trim()) return;
    setIsSending(true);

    const phone = '6285773635232'; // Indonesian format without +
    const message = `terimakasih ya sayang.... ${kesan.trim()}.${harapan.trim()}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // open in new tab/window
    window.open(url, '_blank');
    setIsSending(false);
    setSent(true);
    // clear inputs after sending (optional)
    setKesan('');
    setHarapan('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-600 flex items-center justify-center relative overflow-hidden">
      {gifts.map((gift) => (
        <div
          key={gift.id}
          className="absolute bottom-0 text-blue-200 animate-float-up opacity-70"
          style={{
            left: `${gift.left}%`,
            animationDelay: `${gift.delay}s`,
          }}
        >
          <Gift size={32} />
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
          <Sparkles className="text-yellow-300" size={40} />
        </div>
      ))}

      <div className="max-w-4xl w-full mx-4 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 animate-fade-in">
          Kenangan Kita Bersama 💙
        </h1>

        <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-4 shadow-2xl">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-blue-900">
            {photos.map((photo, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-contain"
                  onError={() => {
                    console.error(`Failed to load image: ${photo.url}`);
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-xl text-white font-semibold text-center">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-white w-8'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-white text-xl font-semibold">
            Slide {currentSlide + 1} dari {photos.length}
          </p>
          <p className="text-blue-200 mt-2">Happy 26th Birthday, Maya! 🎂✨</p>

          {/* Kesan & Harapan form */}
          <div className="mt-6 bg-white/5 p-4 rounded-xl">
            <h3 className="text-white font-semibold mb-2">Kesan & Harapan untuk Mamas</h3>
            <textarea
              value={kesan}
              onChange={(e) => setKesan(e.target.value)}
              placeholder="Kesan..."
              className="w-full mb-2 p-3 rounded-md bg-white/90 text-black placeholder-gray-500"
              rows={2}
            />
            <textarea
              value={harapan}
              onChange={(e) => setHarapan(e.target.value)}
              placeholder="Harapan..."
              className="w-full mb-3 p-3 rounded-md bg-white/90 text-black placeholder-gray-500"
              rows={2}
            />
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={sendWhatsApp}
                disabled={isSending || (!kesan.trim() && !harapan.trim())}
                className="bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-5 py-2 rounded-lg font-semibold"
              >
                Kirim ke WhatsApp
              </button>
              {sent && <span className="text-sm text-green-200">Pesan dibuka di WhatsApp</span>}
            </div>
            <p className="text-xs text-white/70 mt-3">Pesan akan dikirim ke WhatsApp mama secara otomatis.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
