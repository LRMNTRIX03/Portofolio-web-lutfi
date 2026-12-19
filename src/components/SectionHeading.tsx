import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
}

const SectionHeading = ({
  id,
  index,
  label,
  title,
  intro,
}: SectionHeadingProps) => (
  <header className="section-head">
    <p className="section-tag">
      <span className="section-tag__index">{index}</span>
      <span className="section-tag__label">{label}</span>
      <span className="section-tag__line" aria-hidden="true" />
    </p>

    <div className="section-head__row">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  </header>
);

export default SectionHeading;
