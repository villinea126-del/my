import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThreeBackground } from './components/ThreeBackground';
import { AudioPlayer } from './components/AudioPlayer';
import { IntroScene } from './components/IntroScene';
import { MainProposal } from './components/MainProposal';
import { StorySection } from './components/StorySection';
import { ProposalQuestion } from './components/ProposalQuestion';
import { Celebration } from './components/Celebration';
import { LoveLetter } from './components/LoveLetter';

type Page = 'intro' | 'proposal' | 'story' | 'question' | 'celebration' | 'letter' | 'ended';

const pageVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition: any = {
  type: 'tween',
  ease: 'easeOut',
  duration: 0.6,
};

export const App = () => {
  const [page, setPage] = useState<Page>('intro');

  const goTo = (next: Page) => {
    setPage(next);
  };

  return (
    <div className="min-h-screen w-full overflow-y-auto bg-midnight-deep">
      <ThreeBackground />
      <AudioPlayer />

      <AnimatePresence mode="wait">
        {page === 'intro' && (
          <motion.div
            key="intro"
            initial={pageVariants.initial}
            animate={pageVariants.animate}
            exit={pageVariants.exit}
            transition={pageTransition}
            className="w-full"
          >
            <IntroScene onOpenHeart={() => goTo('proposal')} />
          </motion.div>
        )}

        {page === 'proposal' && (
          <motion.div
            key="proposal"
            initial={pageVariants.initial}
            animate={pageVariants.animate}
            exit={pageVariants.exit}
            transition={pageTransition}
            className="w-full"
          >
            <MainProposal />
            <div className="flex flex-col items-center mt-8 mb-12">
              <button
                onClick={() => goTo('story')}
                className="glass-panel px-8 py-4 rounded-full text-white text-sm font-medium border border-white/20 hover:bg-white/10 transition-all active:scale-95"
              >
                Continue →
              </button>
            </div>
          </motion.div>
        )}

        {page === 'story' && (
          <motion.div
            key="story"
            initial={pageVariants.initial}
            animate={pageVariants.animate}
            exit={pageVariants.exit}
            transition={pageTransition}
            className="w-full"
          >
            <StorySection />
            <div className="flex flex-col items-center mt-8 mb-12">
              <button
                onClick={() => goTo('question')}
                className="glass-panel px-8 py-4 rounded-full text-white text-sm font-medium border border-white/20 hover:bg-white/10 transition-all active:scale-95"
              >
                The Question →
              </button>
            </div>
          </motion.div>
        )}

        {page === 'question' && (
          <motion.div
            key="question"
            initial={pageVariants.initial}
            animate={pageVariants.animate}
            exit={pageVariants.exit}
            transition={pageTransition}
            className="w-full"
          >
            <ProposalQuestion
              onYes={() => goTo('celebration')}
              onNo={() => goTo('story')}
            />
          </motion.div>
        )}

        {page === 'celebration' && (
          <motion.div
            key="celebration"
            initial={pageVariants.initial}
            animate={pageVariants.animate}
            exit={pageVariants.exit}
            transition={pageTransition}
            className="w-full"
          >
            <Celebration />
            <div className="flex flex-col items-center mt-8 mb-12">
              <button
                onClick={() => goTo('letter')}
                className="glass-panel px-8 py-4 rounded-full text-white text-sm font-medium border border-white/20 hover:bg-white/10 transition-all active:scale-95"
              >
                Read My Letter →
              </button>
            </div>
          </motion.div>
        )}

        {page === 'letter' && (
          <motion.div
            key="letter"
            initial={pageVariants.initial}
            animate={pageVariants.animate}
            exit={pageVariants.exit}
            transition={pageTransition}
            className="w-full"
          >
            <LoveLetter />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
