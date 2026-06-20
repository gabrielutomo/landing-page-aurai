const { motion: motionFooter } = window.Motion;

const FOOTER_COLUMNS = [
  {
    title: "Mission",
    links: ["Voyages", "Worlds", "Innovation", "Plan Launch"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Partners"],
  },
  {
    title: "Resources",
    links: ["Safety Standards", "Training Program", "FAQ", "Support"],
  },
];

function Footer() {
  return (
    <footer className="relative w-full bg-black px-8 md:px-16 lg:px-20 pt-20 pb-10">
      <motionFooter.div
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="liquid-glass-strong rounded-[1.5rem] px-8 py-14 md:py-20 flex flex-col items-center text-center"
      >
        <RocketIcon className="h-8 w-8 text-white mb-6" />
        <h2
          className="font-heading italic text-white text-4xl md:text-6xl leading-[0.95] max-w-2xl"
          style={{ letterSpacing: "-2px" }}
        >
          Your seat among the stars is waiting
        </h2>
        <p className="mt-4 text-sm md:text-base text-white/80 font-body font-light max-w-xl">
          Join the first generation of voyagers. Reserve now and be part of the maiden crewed voyage to Mars.
        </p>
        <a
          href="#plan-launch"
          className="mt-8 bg-white text-black rounded-full px-6 py-3 text-sm font-medium flex items-center gap-2"
        >
          Claim a Spot
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motionFooter.div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-3">
            <div className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center">
              <span className="font-heading italic text-white text-xl lowercase">a</span>
            </div>
            <span className="font-heading italic text-white text-2xl">Aurai</span>
          </div>
          <p className="mt-4 text-sm text-white/60 font-body font-light max-w-xs leading-relaxed">
            Cinematic, secure, and extraordinary deep-space travel — built by aerospace pioneers, for the next generation of voyagers.
          </p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-white font-body font-medium text-sm mb-4">{col.title}</h4>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-white transition-colors text-sm font-body font-light"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-white/40 text-xs font-body">
          © {new Date().getFullYear()} Aurai Aerospace. All rights reserved.
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="text-white/40 hover:text-white text-xs font-body transition-colors">
            Privacy
          </a>
          <a href="#" className="text-white/40 hover:text-white text-xs font-body transition-colors">
            Terms
          </a>
          <a href="#" className="text-white/40 hover:text-white text-xs font-body transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
