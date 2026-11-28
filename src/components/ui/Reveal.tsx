import type { ReactNode } from "react";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const Reveal = ({ children, className = "", delay = 0 }: RevealProps) => {
  const { elementRef, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: "0px 0px -8% 0px",
  });

  return (
    <div
      ref={elementRef}
      className={`transition-all duration-700 ease-out ${
        isIntersecting ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default Reveal;
