const { motion: motionVoy } = window.Motion;

const WORLDS = [
  {
    name: "Mars",
    tag: "Flagship Route",
    desc: "Seven-month transit aboard our cryo-stabilized vessels. Crewed missions begin 2026.",
    eta: "ETA 2026",
  },
  {
    name: "Europa",
    tag: "Research Outpost",
    desc: "Subsurface ocean exploration beneath the ice. Reserved for science-corps voyagers.",
    eta: "ETA 2029",
  },
  {
    name: "Titan",
    tag: "Deep Frontier",
    desc: "Saturn's largest moon, with a thick atmosphere and methane seas. Our longest route.",
    eta: "ETA 2032",
  },
];

function Voyages() {
  return (
    <section id="worlds" className="relative w-full bg-black py-28 px-8 md:px-16 lg:px-20">
      <motionVoy.p
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-sm font-body text-white/80 mb-6"
      >
        // Worlds
      </motionVoy.p>

      <motionVoy.h2
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="font-heading italic text-white text-5xl md:text-6xl lg:text-7xl leading-[0.95] max-w-3xl"
        style={{ letterSpacing: "-2px" }}
      >
        Charted destinations, ready for crew
      </motionVoy.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        {WORLDS.map((world, i) => (
          <motionVoy.div
            key={world.name}
            initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
            whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.15 }}
            className="liquid-glass rounded-[1.25rem] p-6 flex flex-col min-h-[280px]"
          >
            <div className="flex items-center justify-between">
              <span className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body">
                {world.tag}
              </span>
              <span className="text-[11px] text-white/60 font-body">{world.eta}</span>
            </div>
            <div className="flex-1" />
            <h3
              className="font-heading italic text-white text-4xl leading-none"
              style={{ letterSpacing: "-1px" }}
            >
              {world.name}
            </h3>
            <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug max-w-[34ch]">
              {world.desc}
            </p>
          </motionVoy.div>
        ))}
      </div>
    </section>
  );
}

window.Voyages = Voyages;
