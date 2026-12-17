import { motion } from 'framer-motion';

export const LoveLetter = () => {
  const letterContent = [
    'Dear Jagruti,',
    '',
    'I made this little world just for you.',
    'Every animation, every heart and every little detail carries',
    'a simple message.',
    '',
    'You are special to me.',
    '',
    'With all my heart,',
    'Abhay ❤️',
  ];

  return (
    <section className="relative w-full min-h-[100vh] bg-midnight overflow-hidden flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-rose-gold/15 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-romantic-purple/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-md mx-auto"
      >
        {/* Envelope / paper effect */}
        <div className="glass-panel rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-gold/50 to-transparent" />

          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {letterContent.map((line, i) => (
              <motion.p
                key={i}
                className={`cursive-font text-white leading-tight mb-3 ${i === 0 || i === letterContent.length - 1 ? 'text-rose-gold font-bold' : 'text-soft-pink font-light'}`}
                style={{
                  fontSize: i === 0 || i === letterContent.length - 1 ? '1.5rem' : '1.25rem',
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.6 + i * 0.15,
                }}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: letterContent.length * 0.15 + 1.2, duration: 0.8 }}
        className="mt-16 text-center"
      >
        <motion.h2
          className="display-font text-3xl md:text-4xl font-bold text-white mb-4 cursive-font"
          animate={{
            opacity: 1,
            textShadow: ['0 0 0px transparent', '0 0 20px rgba(255, 183, 206, 0.7)', '0 0 15px rgba(183, 110, 121, 0.5)'],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Made With Love, Just For You ❤️
        </motion.h2>
      </motion.div>
    </section>
  );
};
