import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  isAuthenticated: boolean;
}

export default function AudioPlayer({ isAuthenticated }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (isAuthenticated && audioRef.current && !hasStarted) {
      const playAudio = async () => {
        try {
          await audioRef.current?.play();
          setHasStarted(true);
        } catch (error) {
          console.log('Autoplay prevented:', error);
        }
      };
      playAudio();
    }
  }, [isAuthenticated, hasStarted]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <>
      <audio
        ref={audioRef}
        loop
        muted={isMuted}
        src="/audio/Bima Tarore - Selamat Ulang Tahun (Official Music Video).mp3"
      />
      <button
        onClick={toggleMute}
        className="fixed bottom-6 right-6 z-50 bg-white/90 backdrop-blur-sm text-blue-600 p-4 rounded-full shadow-lg hover:bg-white transform hover:scale-110 transition-all duration-200"
        title={isMuted ? 'Nyalakan Musik' : 'Matikan Musik'}
      >
        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
      </button>
    </>
  );
}
