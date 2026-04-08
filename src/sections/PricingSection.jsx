import { Container } from '../components/Container';

export function PricingSection({ data }) {
  return (
    <section id="challenge" className="py-24 bg-[#fbfaf7]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d160]">
              {data.eyebrow}
            </span>
            <h2 className="mt-6 font-serif text-5xl font-bold leading-tight text-ink">
              {data.title}
            </h2>
            <p className="mt-6 text-lg text-ink/60">
              {data.description}
            </p>
          </div>
          <div className="flex gap-4 mt-8 md:mt-0">
            <button className="h-14 w-14 rounded-full border border-black/10 flex items-center justify-center transition hover:bg-white hover:border-[#f4d160]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="h-14 w-14 rounded-full border border-black/10 flex items-center justify-center transition hover:bg-white hover:border-[#f4d160]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="group relative aspect-[1.1] overflow-hidden rounded-[2.5rem] shadow-md">
            <img 
              src="/assets/course_1.png" 
              alt="Yoga challenge" 
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="absolute bottom-10 left-10 text-white translate-y-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <h4 className="font-serif text-3xl font-bold">Deep Practice</h4>
              <p className="mt-2 text-sm text-white/80">30 days of mindful flow</p>
            </div>
          </div>
          <div className="group relative aspect-[1.1] overflow-hidden rounded-[2.5rem] shadow-md">
            <img 
              src="/assets/course_2.png" 
              alt="Yoga challenge" 
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="absolute bottom-10 left-10 text-white translate-y-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <h4 className="font-serif text-3xl font-bold">Strength & Soul</h4>
              <p className="mt-2 text-sm text-white/80">Intensive power yoga series</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}