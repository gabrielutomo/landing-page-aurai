const { motion: motionHero } = window.Motion;

const fadeBlurUp = {
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
};

function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col"
    >
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: "120%", height: "120%" }}
      />

      {/* Gradient overlay for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black z-[1] pointer-events-none" />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar />

        <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 pb-8">
          <motionHero.div
            initial={fadeBlurUp.initial}
            animate={fadeBlurUp.animate}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            className="liquid-glass rounded-full flex items-center pl-1 pr-3 py-1 mb-6"
          >
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">
              New
            </span>
            <span className="text-sm text-white/90 ml-2.5 font-body">
              Maiden Crewed Voyage to Mars Arrives 2026
            </span>
          </motionHero.div>

          <BlurText
            text="Venture Past Our Sky Across the Universe"
            className="text-5xl md:text-6xl lg:text-[5.5rem] font-heading italic text-white leading-[0.9] max-w-5xl text-center px-4"
            style={{ letterSpacing: "-4px" }}
          />

          <motionHero.p
            initial={fadeBlurUp.initial}
            animate={fadeBlurUp.animate}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.8 }}
            className="mt-4 text-sm md:text-base text-white text-center max-w-2xl font-body font-light leading-relaxed px-4"
          >
            Discover the universe in ways once unimaginable. Our pioneering
            vessels and breakthrough engineering bring deep-space exploration
            within reach—secure and extraordinary.
          </motionHero.p>

          <motionHero.div
            initial={fadeBlurUp.initial}
            animate={fadeBlurUp.animate}
            transition={{ duration: 0.7, ease: "easeOut", delay: 1.1 }}
            className="flex items-center gap-6 mt-6"
          >
            <a
              href="#plan-launch"
              className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2"
            >
              Start Your Voyage
              <ArrowUpRight className="h-5 w-5" />
            </a>
            <a href="#worlds" className="flex items-center gap-2 text-sm font-medium text-white">
              <PlayIcon className="h-4 w-4" />
              View Liftoff
            </a>
          </motionHero.div>

          <motionHero.div
            initial={fadeBlurUp.initial}
            animate={fadeBlurUp.animate}
            transition={{ duration: 0.7, ease: "easeOut", delay: 1.3 }}
            className="flex flex-wrap items-stretch justify-center gap-4 mt-8"
          >
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] flex flex-col justify-between">
              <ClockIcon className="h-7 w-7 text-white" />
              <div className="mt-4">
                <div
                  className="text-4xl text-white font-heading italic leading-none"
                  style={{ letterSpacing: "-1px" }}
                >
                  34.5 Min
                </div>
                <div className="text-xs text-white font-body font-light mt-2">
                  Average Videos Watch Time
                </div>
              </div>
            </div>
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] flex flex-col justify-between">
              <GlobeIcon className="h-7 w-7 text-white" />
              <div className="mt-4">
                <div
                  className="text-4xl text-white font-heading italic leading-none"
                  style={{ letterSpacing: "-1px" }}
                >
                  2.8B+
                </div>
                <div className="text-xs text-white font-body font-light mt-2">
                  Users Across the Globe
                </div>
              </div>
            </div>
          </motionHero.div>
        </div>

        <motionHero.div
          initial={fadeBlurUp.initial}
          animate={fadeBlurUp.animate}
          transition={{ duration: 0.7, ease: "easeOut", delay: 1.4 }}
          className="flex flex-col items-center gap-4 pb-12 mt-8"
        >
          <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white">
            Collaborating with top aerospace pioneers globally
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 px-4">
            {["Aeon", "Vela", "Apex", "Orbit", "Zeno"].map((name) => (
              <span
                key={name}
                className="font-heading italic text-white text-xl md:text-2xl tracking-tight"
              >
                {name}
              </span>
            ))}
          </div>
        </motionHero.div>
      </div>
    </section>
  );
}

window.Hero = Hero;
