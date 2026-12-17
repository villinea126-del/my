import React from 'react';
import { motion } from 'framer-motion';

interface IntroSceneProps {
  onOpenHeart: () => void;
}

export const IntroScene: React.FC<IntroSceneProps> = ({ onOpenHeart }) => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-midnight-deep overflow-y-auto">
      {/* Dark purple rounded card background */}
      <div className="relative z-0 w-full h-full flex items-center justify-center px-6">
        <motion.div
          className="relative w-full max-w-2xl rounded-[3rem] bg-gradient-to-br from-romantic-purple/80 via-midnight-deep/90 to-romantic-purple/60 backdrop-blur-xl border border-white/10 shadow-[0_0_60px_rgba(255,183,206,0.15)] overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* Inner glow border */}
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-r from-rose-gold/20 via-transparent to-heart-glow/20 pointer-events-none" />

          <div className="relative z-10 text-center px-8 py-12">
            {/* Main title */}
            <motion.h1
              className="cursive-font text-5xl md:text-7xl font-bold leading-tight"
              style={{
                fontSize: 'clamp(2.5rem, 10vw, 5rem)',
                background: 'linear-gradient(135deg, #ffb7ce 0%, #ff4d6d 50%, #b76e79 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Hey Jagruti... ❤️
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="modern-font text-xl md:text-2xl mt-8 text-white leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              Someone has something special to tell you.
            </motion.p>

            {/* Button */}
            <motion.div
              className="mt-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 1 }}
            >
              <button
                onClick={onOpenHeart}
                className="group relative w-full max-w-md px-10 py-5 rounded-full bg-gradient-to-r from-romantic-purple via-heart-glow to-romantic-purple text-white font-bold text-xl shadow-[0_0_40px_rgba(255,77,109,0.6)] border border-white/20 overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(255,183,206,0.8)] hover:scale-[1.02] active:scale-95"
              >
                <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Open My Heart ❤️
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
