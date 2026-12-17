import { motion } from 'framer-motion';

export const MainProposal = () => {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-midnight-deep">
      {/* Decorative glow elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-romantic-purple/30 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-0 right-1/2 -translate-x-1/2 w-80 h-80 bg-rose-gold/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/3 left-1/3 -translate-x-1/2 w-64 h-64 bg-romantic-pink/20 rounded-full blur-[60px]" style={{ animationDelay: '6s' }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-12"
        >
          {/* Couple image placeholder - using the provided photo */}
          <div className="relative inline-block">
            <img
              src="/couple.png"
              alt="Abhay and Jagruti"
              className="w-full max-w-md rounded-2xl shadow-2xl border border-white/20 object-cover"
              style={{ width: 'clamp(200px, 50vw, 400px)', height: 'auto', aspectRatio: '1' }}
            />
            <div className="absolute -inset-1 rounded-2xl border border-rose-gold/40 blur opacity-50 animate-pulse" />
          </div>
        </motion.div>

        <motion.h2
          className="display-font text-5xl md:text-7xl font-bold text-white leading-tight mb-6 cursive-font"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Jagruti ❤️
        </motion.h2>

        <motion.p
          className="modern-font text-lg md:text-xl text-soft-pink mt-4 mb-10 max-w-lg mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          There's something I&rsquo;ve been wanting to tell you&hellip;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="max-w-lg mx-auto"
        >
          <p className="modern-font text-base md:text-lg text-white leading-relaxed mb-6 font-light italic">
            Every moment feels more beautiful because you exist in my world.
            You bring happiness to my ordinary days, and your smile makes
            everything special.
          </p>
          <p className="cursive-font text-2xl md:text-3xl text-rose-gold font-bold mt-4">
            With Love, Abhay ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
};
