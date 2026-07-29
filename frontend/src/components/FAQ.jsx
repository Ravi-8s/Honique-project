import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HOME } from '@/constants/testIds';

const FAQS = [
  {
    q: 'Is your honey really raw?',
    a: 'Yes. Our honey is minimally strained and never pasteurised, so it keeps its natural aroma, texture and character. Crystallisation over time is a sign of authenticity.',
  },
  {
    q: 'How should I store it?',
    a: 'A cool, dry shelf away from direct sunlight is perfect. Never refrigerate. If it crystallises, warm the jar gently in a bowl of warm water.',
  },
  {
    q: 'Where does the honey come from?',
    a: 'Every batch is traceable to a specific season and a small circle of beekeepers we work closely with. The origin is printed on every jar.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'We currently ship within selected regions. Please reach out and we&apos;ll happily let you know if we deliver to your location.',
  },
  {
    q: 'What&apos;s your take on bee welfare?',
    a: 'Bee-first. The hives keep what they need to thrive through every season — we only bottle what the hive can genuinely spare.',
  },
];

export const FAQ = () => {
  return (
    <section
      id="faq"
      data-testid={HOME.faqSection}
      className="relative py-24 md:py-32 bg-[#F5EDDF]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#C5A059]" />
            <span className="overline">Questions — Chapter 08</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[56px] leading-[1.02] tracking-tight text-[#1A1A1A]"
          >
            Answered,<br />
            <span className="italic text-[#C5A059]">honestly.</span>
          </motion.h2>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-black/[0.12]"
              >
                <AccordionTrigger className="py-6 md:py-7 text-left font-serif-editorial text-[20px] md:text-[24px] tracking-tight text-[#1A1A1A] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-6 text-[15px] text-[#4A4A4A] leading-[1.85]">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
