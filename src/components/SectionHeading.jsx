export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-moss">{eyebrow}</p>
      <h2 className="max-w-2xl font-serif text-3xl leading-none text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{description}</p>
    </div>
  );
}
