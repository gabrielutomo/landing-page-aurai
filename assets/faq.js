const { motion: motionFaq, AnimatePresence } = window.Motion;
const { useState: useStateFaq } = React;

const FAQS = [
  {
    q: "When does the first crewed voyage depart?",
    a: "The maiden crewed voyage to Mars is scheduled for 2026, pending final certification of life-support systems and crew training cycles.",
  },
  {
    q: "What does the Voyager deposit cover?",
    a: "Your deposit secures a seat allocation, a cryo-pod fitting session, and entry into the pre-flight training program. It is fully refundable up to 12 months before launch.",
  },
  {
    q: "Do I need prior spaceflight experience?",
    a: "No. Our pre-flight training program is designed to prepare voyagers from any background. Science-corps routes require relevant research credentials.",
  },
  {
    q: "How is crew safety handled?",
    a: "Every vessel is built with redundant life-support, radiation shielding rated for deep-space transit, and continuous mission-control monitoring from launch to return.",
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="liquid-glass rounded-[1.25rem] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <span className="text-white font-body font-medium text-sm md:text-base">{item.q}</span>
        <motionFaq.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 ml-4"
        >
          <ChevronDown className="h-5 w-5 text-white" />
        </motionFaq.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motionFaq.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <p className="px-6 pb-5 text-sm text-white/80 font-body font-light leading-relaxed">
              {item.a}
            </p>
          </motionFaq.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useStateFaq(0);

  return (
    <section className="relative w-full bg-black py-28 px-8 md:px-16 lg:px-20">
      <div className="max-w-3xl mx-auto">
        <motionFaq.p
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-sm font-body text-white/80 mb-6 text-center"
        >
          // Frequently Asked
        </motionFaq.p>
        <motionFaq.h2
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="font-heading italic text-white text-4xl md:text-5xl leading-[0.95] text-center mb-12"
          style={{ letterSpacing: "-1.5px" }}
        >
          Questions before liftoff
        </motionFaq.h2>

        <div className="flex flex-col gap-3">
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

window.Faq = Faq;
