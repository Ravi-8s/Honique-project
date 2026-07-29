import { motion } from 'framer-motion';
import { HOME } from '@/constants/testIds';

const STORY_IMG = 'https://images.unsplash.com/photo-1621517883002-eceec1c4a3a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwyfHxIb25leWJlZSUyMGNsb3NlLXVwfGVufDB8fHx8MTc4MjYwNjU0MHww&ixlib=rb-4.1.0&q=85';

export const OurStory = () => {
  return (
    <section
      id="story"
      data-testid={HOME.storySection}
      className="relative py-24 md:py-32 bg-[#F5EDDF]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
            className="aspect-[3/4] img-zoom"
            style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 94%, 0 100%)' }}
          >
            <img
              src={STORY_IMG}
              alt="Honey bee on wildflower"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#C5A059]" />
            <span className="overline">Our Story — Chapter 06</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[64px] leading-[1.02] tracking-tight text-[#1A1A1A]"
          >
            A small idea,<br />
            <span className="italic text-[#C5A059]">quietly kept.</span>
          </motion.h2>

          <div className="mt-10 md:mt-12 space-y-8 max-w-xl">
            {[
              {
                n: '§ I',
                text: 'Honique began with an obvious question — why should something as pure as honey ever be anything but? We started with two hives, a hand-labelled jar and a promise we still keep today.',
              },
              {
                n: '§ II',
                text: 'We work with a small circle of beekeepers who share our patience. No industrial pace, no compromise on the bees, and no honey that has to explain itself.',
              },
              {
                n: '§ III',
                text: 'Every jar is a chapter — of a flower, a hive, a season. We simply try to keep it that way from harvest to your kitchen.',
              },
            ].map((chapter, i) => (
              <motion.div
                key={chapter.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: i * 0.08 }}
                className="flex gap-6"
              >
                <span className="font-serif-editorial italic text-[#C5A059] text-[18px] mt-1 min-w-[36px]">
                  {chapter.n}
                </span>
                <p className="text-[15px] md:text-[16px] text-[#4A4A4A] leading-[1.9]">
                  {chapter.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
