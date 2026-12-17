import { useRef, useState, useCallback, useEffect } from 'react';

export const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const toggleAudio = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.warn('Audio play blocked:', err);
      });
    }
    setIsPlaying((prev) => !prev);
  }, [isPlaying]);

  // Auto-start song when page opens
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.play().catch((err) => {
      console.warn('Autoplay blocked by browser:', err);
    });
    setIsPlaying(true);
  }, []);

  const handleLoaded = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="fixed top-6 right-6 z-50">
      <button
        onClick={toggleAudio}
        className="w-14 h-14 rounded-full glass-panel flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-rose-gold/50 active:scale-95"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isLoaded && isPlaying ? (
          <>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 001.519 0l1.519-4.674c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 001.519 0l1.519-4.674c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 001.519 0l1.519-4.674c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 001.519 0l1.519-4.674c.3-.921 1.603-.921 1.902 0" />
            </svg>
            <span className="absolute bottom-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </>
        ) : (
          <>
            {isLoaded ? (
              <>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </>
            ) : (
              <svg className="w-5 h-5 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            )}
            <span className="absolute bottom-1 right-1 w-2 h-2 bg-rose-gold/50 rounded-full"></span>
          </>
        )}
      </button>
      <audio
        ref={audioRef}
        src="/tum-hi-ho.mp3"
        loop
        onLoadedData={handleLoaded}
        preload="metadata"
      />
    </div>
  );
};
