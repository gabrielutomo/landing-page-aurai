const { motion: motionTest } = window.Motion;

const TESTIMONIALS = [
  {
    quote:
      "The onboarding alone felt like a mission briefing from the future. Every detail, down to the cryo-pod fitting, was handled with precision.",
    name: "Lena Iskandar",
    role: "Voyager, Mars Flagship Route",
  },
  {
    quote:
      "I've followed deep-space programs for a decade. This is the first one that made crewed Mars travel feel inevitable rather than theoretical.",
    name: "Marco Hidalgo",
    role: "Science Corps, Europa Outpost",
  },
  {
    quote:
      "Transparent timelines, real engineering updates, no hype. Aurai treats voyagers like partners in the mission, not customers.",
    name: "Priya Ratnam",
    role: "Reservist, Titan Frontier",
  },
];

function Testimonials() {
  return (
    <section className="relative w-full bg-black py-28 px-8 md:px-16 lg:px-20">
      <motionTest.p
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-sm font-body text-white/80 mb-6"
      >
        // Voices from orbit
      </motionTest.p>

      <motionTest.h2
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="font-heading italic text-white text-5xl md:text-6xl lg:text-7xl leading-[0.95] max-w-3xl"
        style={{ letterSpacing: "-2px" }}
      >
        Trusted by the first generation of voyagers
      </motionTest.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        {TESTIMONIALS.map((t, i) => (
          <motionTest.div
            key={t.name}
            initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
            whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.15 }}
            className="liquid-glass rounded-[1.25rem] p-6 flex flex-col min-h-[260px]"
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <StarIcon key={idx} className="h-4 w-4 text-white" />
              ))}
            </div>
            <p className="mt-4 text-sm text-white/90 font-body font-light leading-relaxed flex-1">
              "{t.quote}"
            </p>
            <div className="mt-6">
              <div className="text-white font-body font-medium text-sm">{t.name}</div>
              <div className="text-white/60 font-body text-xs mt-0.5">{t.role}</div>
            </div>
          </motionTest.div>
        ))}
      </div>
    </section>
  );
}

window.Testimonials = Testimonials;
