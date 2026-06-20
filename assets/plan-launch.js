const { motion: motionPlan } = window.Motion;

const PLANS = [
  {
    name: "Observer",
    price: "$0",
    period: "reserve a seat",
    desc: "Follow the mission and get first access to launch windows.",
    features: ["Mission updates", "Launch livestream access", "Community briefings"],
    cta: "Join Free",
    featured: false,
  },
  {
    name: "Voyager",
    price: "$2,400",
    period: "deposit",
    desc: "Secure your seat on the next available crewed route.",
    features: [
      "Priority route selection",
      "Cryo-pod fitting session",
      "Pre-flight training",
      "Dedicated mission liaison",
    ],
    cta: "Start Your Voyage",
    featured: true,
  },
  {
    name: "Founding Crew",
    price: "Custom",
    period: "by application",
    desc: "For researchers and institutions planning long-duration missions.",
    features: [
      "Custom route engineering",
      "Science-corps integration",
      "Equipment cargo allowance",
      "White-glove mission planning",
    ],
    cta: "Apply Now",
    featured: false,
  },
];

function PlanLaunch() {
  return (
    <section id="plan-launch" className="relative w-full bg-black py-28 px-8 md:px-16 lg:px-20">
      <motionPlan.p
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-sm font-body text-white/80 mb-6 text-center"
      >
        // Plan Launch
      </motionPlan.p>

      <motionPlan.h2
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="font-heading italic text-white text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-center max-w-3xl mx-auto"
        style={{ letterSpacing: "-2px" }}
      >
        Reserve your place among the stars
      </motionPlan.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 items-stretch">
        {PLANS.map((plan, i) => (
          <motionPlan.div
            key={plan.name}
            initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
            whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.15 }}
            className={`rounded-[1.25rem] p-6 flex flex-col ${
              plan.featured ? "liquid-glass-strong" : "liquid-glass"
            }`}
          >
            {plan.featured && (
              <span className="self-start bg-white text-black px-3 py-1 text-xs font-semibold rounded-full mb-4">
                Most Chosen
              </span>
            )}
            <h3
              className="font-heading italic text-white text-3xl leading-none"
              style={{ letterSpacing: "-1px" }}
            >
              {plan.name}
            </h3>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl text-white font-heading italic">{plan.price}</span>
              <span className="text-xs text-white/60 font-body">{plan.period}</span>
            </div>
            <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug">
              {plan.desc}
            </p>

            <ul className="mt-6 flex flex-col gap-2.5 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-white/90 font-body font-light">
                  <CheckIcon className="h-4 w-4 text-white shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className={`mt-8 rounded-full px-5 py-3 text-sm font-medium text-center flex items-center justify-center gap-2 ${
                plan.featured ? "bg-white text-black" : "liquid-glass text-white"
              }`}
            >
              {plan.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motionPlan.div>
        ))}
      </div>
    </section>
  );
}

window.PlanLaunch = PlanLaunch;
