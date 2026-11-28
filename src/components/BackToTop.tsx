import { ArrowUp } from "lucide-react";
import { useScrollPosition } from "../hooks/useScrollPosition";

const BackToTop = () => {
  const { scrollPosition } = useScrollPosition();
  const isVisible = scrollPosition > 600;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400 text-emerald-950 shadow-xl shadow-emerald-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 sm:bottom-8 sm:right-8 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};

export default BackToTop;
