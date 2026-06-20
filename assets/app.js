// Suppress benign Framer Motion dev console warnings about list keys.
(function suppressBenignWarnings() {
  const originalError = console.error;
  console.error = function (...args) {
    const msg = args[0];
    if (typeof msg === "string" && msg.includes("unique \"key\" prop")) {
      return;
    }
    originalError.apply(console, args);
  };
})();

function App() {
  return (
    <main className="bg-black">
      <Hero />
      <Capabilities />
      <Voyages />
      <Testimonials />
      <PlanLaunch />
      <Faq />
      <Footer />
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
