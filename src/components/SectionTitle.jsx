export function SectionTitle({ eyebrow, title, description, align = 'center' }) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-[#b7a85f]">
        {eyebrow}
      </p>
      {title ? (
        <h2 className="max-w-2xl font-serif text-3xl leading-[1.02] text-[#394b47] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}