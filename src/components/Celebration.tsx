import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Heart {
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  speed: number;
  drift: number;
}

export const Celebration = () => {
  const heartsRef = useRef<Heart[]>([]);

  useEffect(() => {
    const colors = ['#ff4d6d', '#ffb7ce', '#ffd1dc', '#b76e79', '#d4a5a5', '#ffffff'];
    const hearts: Heart[] = [];
    for (let i = 0; i < 120; i++) {
      hearts.push({
        x: Math.random() * 100,
        y: 100 + Math.random() * 50,
        size: Math.random() * 12 + 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 5,
        speed: Math.random() * 0.02 + 0.01,
        drift: Math.random() * 2 - 1,
      });
    }
    heartsRef.current = hearts;
  }, []);

  return (
    <section className="relative w-full min-h-[100vh] bg-midnight-deep overflow-hidden flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep via-romantic-purple/40 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-lg mx-auto"
      >
        <motion.div
          className="inline-block mb-8"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-6xl">💖</span>
        </motion.div>

        <motion.h2
          className="display-font text-4xl md:text-5xl font-bold text-white mb-6 cursive-font leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          You just made my world more beautiful! ❤️
        </motion.h2>

        <motion.p
          className="modern-font text-lg md:text-xl text-soft-pink mb-10 max-w-lg mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Thank you for making this moment unforgettable, Jagruti.
        </motion.p>

        <motion.h1
          className="cursive-font text-5xl md:text-6xl font-bold text-rose-gold mb-12"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 1, type: 'spring', stiffness: 300, damping: 25 }}
        >
          Abhay ❤️ Jagruti
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="text-rose-gold-light text-sm font-light italic"
        >
          Forever and always ✨
        </motion.div>
      </motion.div>

      {/* Animated hearts background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {heartsRef.current.map((heart, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              background: heart.color,
              opacity: 0.7,
              borderRadius: '50%',
              boxShadow: `0 0 15px ${heart.color}`,
            }}
            animate={{
              y: [-100, -120],
              x: [0, heart.drift * 20, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: heart.speed * 60,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </section>
  );
};
