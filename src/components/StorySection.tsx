import { motion } from 'framer-motion';

interface StoryItem {
  title: string;
  content: string;
  imagePlaceholder: string;
}

const storyItems: StoryItem[] = [
  {
    title: 'The First Thought of You',
    content: 'I remember the first time I thought of you &mdash; it was like a quiet melody that never left my heart. Everything changed the moment you entered my thoughts.',
    imagePlaceholder: 'thought',
  },
  {
    title: 'The Little Things',
    content: 'It&rsquo;s the little things &mdash; the way you laugh, how your eyes light up, the warmth you bring. These small moments are the ones I hold closest.',
    imagePlaceholder: 'little-things',
  },
  {
    title: 'Your Beautiful Smile',
    content: 'Your smile is my favorite sunrise. It turns any ordinary day into something magical, and it reminds me why I fall for you more every single day.',
    imagePlaceholder: 'smile',
  },
  {
    title: 'The Happiness You Bring',
    content: 'With you, my world feels brighter, lighter, and full of joy. You bring a happiness into my life that I never knew was possible.',
    imagePlaceholder: 'happiness',
  },
  {
    title: 'Reasons You Mean So Much',
    content: 'You are kind, you are strong, you are beautiful inside and out. You are my peace, my joy, and my home. You mean everything to me, Jagruti.',
    imagePlaceholder: 'reasons',
  },
];

export const StorySection = () => {
  return (
    <section className="relative w-full min-h-[100vh] bg-midnight overflow-hidden py-20 px-6">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-rose-gold/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-romantic-purple/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2
          className="display-font text-4xl md:text-5xl font-bold text-white mb-16 cursive-font text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Little Story 📖
        </motion.h2>

        <div className="space-y-16">
          {storyItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative group"
            >
              <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-midnight-deep to-romantic-purple/50" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20 group-hover:opacity-10 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-sm">
                    <span className="text-rose-gold text-xl">{index + 1}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 max-w-lg mx-auto text-center">
                <motion.h3
                  className="cursive-font text-3xl md:text-4xl text-white mb-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                >
                  {item.title}
                </motion.h3>
                <motion.p
                  className="modern-font text-lg text-soft-pink leading-relaxed font-light"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                >
                  {item.content}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
