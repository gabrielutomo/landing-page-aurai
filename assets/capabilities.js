const { motion: motionCap } = window.Motion;

const CAPABILITY_CARDS = [
  {
    icon: ImageIcon,
    tags: ["Natural Context", "Photo Realism", "Infinite Settings", "Eco-Vibe"],
    title: "AI Scenery",
    body: "AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.",
  },
  {
    icon: MovieIcon,
    tags: ["Scale Fast", "Visual Consistency", "Time Saver", "Ready to Post"],
    title: "Batch Production",
    body: "Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.",
  },
  {
    icon: LightbulbIcon,
    tags: ["Ray Tracing", "Physical Shadows", "Studio Quality", "Sunlight Sync"],
    title: "Smart Lighting",
    body: "Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.",
  },
];

function Capabilities() {
  return (
    <section
      id="innovation"
      className="relative w-full min-h-screen bg-black overflow-hidden"
    >
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Gradient overlay for smooth blend from top */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent z-[1] pointer-events-none" />

      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-10 flex flex-col min-h-screen">
        <div className="mb-auto">
          <motionCap.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-sm font-body text-white/80 mb-6"
          >
            // Capabilities
          </motionCap.p>
          <motionCap.h2
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="font-heading italic text-white text-5xl md:text-6xl lg:text-[6rem] leading-[0.95] max-w-3xl"
            style={{ letterSpacing: "-3px" }}
          >
            Production
            <br />
            evolved
          </motionCap.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {CAPABILITY_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motionCap.div
                key={card.title}
                initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
                whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.15 }}
                className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="liquid-glass w-11 h-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1" />

                <div className="mt-6">
                  <h3
                    className="font-heading italic text-white text-3xl md:text-4xl leading-none"
                    style={{ letterSpacing: "-1px" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="mt-3 text-sm text-white/90 font-body font-light leading-snug"
                    style={{ maxWidth: "32ch" }}
                  >
                    {card.body}
                  </p>
                </div>
              </motionCap.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

window.Capabilities = Capabilities;
