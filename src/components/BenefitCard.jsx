export function BenefitCard({ title, text, illustration }) {
  return (
    <div className="flex flex-col items-center text-center p-8 rounded-[2rem] border-2 border-dashed border-[#e6e2da] bg-white transition hover:border-[#f4d160] hover:shadow-soft">
      <div className="mb-6 h-48 w-full overflow-hidden flex items-center justify-center">
        <img src={illustration} alt={title} className="max-h-full object-contain" />
      </div>
      <h3 className="font-serif text-2xl font-bold text-ink">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-ink/60 max-w-[15rem]">
        {text}
      </p>
    </div>
  );
}