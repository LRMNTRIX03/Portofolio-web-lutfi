interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

const SectionHeading = ({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) => {
  return (
    <div className="mb-12 max-w-3xl sm:mb-16">
      <div className="flex items-center gap-3">
        <span className="font-display text-xs font-medium text-emerald-400">
          {index}
        </span>
        <span className="h-px w-8 bg-emerald-400/40" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300/80">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
