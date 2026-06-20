const { motion: motionNav } = window.Motion;
const { useState: useStateNav, useEffect: useEffectNav } = React;

const NAV_LINKS = ["Home", "Voyages", "Worlds", "Innovation", "Plan Launch"];

function Navbar() {
  const [activeSection, setActiveSection] = useStateNav("home");

  useEffectNav(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((link) => {
        const id = link.toLowerCase().replace(/\s+/g, "-");
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          return {
            id,
            top: rect.top,
            bottom: rect.bottom,
            height: rect.height,
          };
        }
        return null;
      }).filter(Boolean);

      // Find which section is currently most visible in viewport
      let maxVisibleSection = null;
      let maxVisibleArea = 0;

      sections.forEach((section) => {
        // Calculate how much of the section is visible
        const viewportHeight = window.innerHeight;
        const visibleTop = Math.max(0, Math.min(section.bottom, viewportHeight));
        const visibleBottom = Math.max(0, Math.min(section.top, 0));
        const visibleArea = visibleTop - visibleBottom - Math.max(0, section.top);

        if (visibleArea > maxVisibleArea) {
          maxVisibleArea = visibleArea;
          maxVisibleSection = section.id;
        }
      });

      if (maxVisibleSection && maxVisibleSection !== activeSection) {
        setActiveSection(maxVisibleSection);
      }
    };

    // Initial check
    handleScroll();

    // Throttle scroll events for smoother performance
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Listen to scroll
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeSection]);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16">
      <div className="liquid-glass w-12 h-12 rounded-full flex items-center justify-center shrink-0">
        <span className="font-heading italic text-white text-2xl lowercase">a</span>
      </div>

      <div className="hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1">
        {NAV_LINKS.map((link) => {
          const sectionId = link.toLowerCase().replace(/\s+/g, "-");
          const isActive = activeSection === sectionId;
          
          return (
            <a
              key={link}
              href={`#${sectionId}`}
              className={`px-3 py-2 text-sm font-medium font-body rounded-full transition-all duration-500 ease-in-out ${
                isActive
                  ? "bg-white text-black"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {link}
            </a>
          );
        })}
        <a
          href="#plan-launch"
          className="flex items-center gap-1.5 bg-white text-black whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium ml-1 hover:bg-white/90 transition-colors"
        >
          Claim a Spot
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="w-12 h-12 shrink-0" aria-hidden="true" />
    </nav>
  );
}

window.Navbar = Navbar;
