import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ProposalQuestionProps {
  onYes: () => void;
  onNo: () => void;
}

export const ProposalQuestion: React.FC<ProposalQuestionProps> = ({ onYes, onNo }) => {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [yesButtonScale, setYesButtonScale] = useState(1);

  const handleNoMouseMove = (e: React.MouseEvent) => {
    if (choice !== null) return;
    const button = e.currentTarget as HTMLElement;
    const rect = button.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const dx = mouseX - buttonCenterX;
    const dy = mouseY - buttonCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Push button away when cursor gets close
    if (distance < 120) {
      const angle = Math.atan2(dy, dx);
      const pushDistance = 120 - distance;
      setNoButtonPosition({
        x: Math.cos(angle) * pushDistance,
        y: Math.sin(angle) * pushDistance,
      });
    } else {
      setNoButtonPosition({ x: 0, y: 0 });
    }
  };

  const handleYesClick = () => {
    setChoice('yes');
    setYesButtonScale(1.2);
    setTimeout(() => onYes(), 600);
  };

  const handleNoClick = () => {
    setChoice('no');
    setTimeout(() => onNo(), 600);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-midnight-deep">
      {/* Background glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-heart-glow/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-romantic-pink/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-xl">
        {/* Animated couple - using the provided image */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative inline-block mb-10"
        >
          <img
            src="/couple.png"
            alt="Abhay proposing to Jagruti"
            className="w-full max-w-md rounded-full shadow-2xl border-4 border-white/20 object-cover"
            style={{ width: 'clamp(180px, 45vw, 320px)', height: 'auto', aspectRatio: '1' }}
          />
          <div className="absolute -inset-2 rounded-full border border-heart-glow/40 blur-xl opacity-60 animate-pulse" />
        </motion.div>

        <motion.h2
          className="display-font text-4xl md:text-5xl font-bold text-white mb-4 cursive-font leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Jagruti, you are someone truly special to me.
        </motion.h2>

        <motion.p
          className="modern-font text-lg md:text-xl text-soft-pink mb-10 max-w-lg mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          I don&rsquo;t know what the future holds, but I know that I would love
          to make beautiful memories with you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mb-8"
        >
          <motion.h1
            className="display-font text-5xl md:text-6xl font-black text-white mb-4 cursive-font"
            animate={{
              opacity: 1,
              scale: [0.8, 1.1, 1],
              textShadow: ['0 0 0px transparent', '0 0 30px rgba(255, 183, 206, 0.8)', '0 0 20px rgba(183, 110, 121, 0.6)'],
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Will You Marry Me ❤️
          </motion.h1>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <motion.button
            onClick={handleYesClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: yesButtonScale }}
            className="group relative px-12 py-5 bg-gradient-to-r from-heart-glow to-romantic-purple text-white rounded-full font-bold text-lg shadow-[0_0_30px_rgba(255,77,109,0.6)] border border-white/20 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-all" />
            <span className="relative z-10 flex items-center gap-2">
              Yes, Abhay! ❤️
            </span>
          </motion.button>

          <motion.button
            onMouseMove={handleNoMouseMove}
            onClick={handleNoClick}
            whileTap={{ scale: 0.95 }}
            style={{ transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)` }}
            className="group relative px-10 py-4 bg-transparent text-rose-gold-light border-2 border-rose-gold/40 rounded-full font-semibold text-lg hover:text-white hover:border-rose-gold transition-all duration-200"
          >
            <span className="relative z-10">I need a moment 💗</span>
          </motion.button>
        </div>

        {choice === 'no' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-10"
          >
            <p className="modern-font text-lg text-soft-pink font-light italic max-w-lg mx-auto">
              No pressure at all, my love. Take all the time you need. I&rsquo;ll
              be right here, waiting for you. ❤️
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};
