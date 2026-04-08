import { Container } from '../components/Container';

export function ClassesSection({ data }) {
  return (
    <section id="classes" className="py-24 bg-white overflow-hidden">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Content */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d160]">
              {data.eyebrow}
            </span>
            <h2 className="mt-6 font-serif text-5xl font-bold leading-tight text-ink">
              {data.title}
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-ink/60">
              {data.description}
            </p>
            
            <div className="mt-12 space-y-8">
              <div className="flex gap-6 items-start">
                <div className="mt-1 flex-shrink-0">
                  <div className="h-6 w-6 rounded-full border-2 border-[#f4d160] flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-[#f4d160]" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-ink">Personalized experience</h4>
                  <p className="mt-1 text-sm text-ink/60">Curate your journey with our advanced filter options.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="mt-1 flex-shrink-0">
                  <div className="h-6 w-6 rounded-full border-2 border-[#f4d160] flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-[#f4d160]" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-ink">World-renowned teachers</h4>
                  <p className="mt-1 text-sm text-ink/60">Learn from the very best in the yoga community.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Card */}
          <div className="relative">
            {/* Background blobs for depth */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#fcf9f2] -z-10 blur-3xl" />
            
            <div className="rounded-[2.5rem] bg-[#fbfaf7] p-8 shadow-soft border border-black/5 max-w-md mx-auto">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-md">
                <img 
                  src="/assets/course_1.png" 
                  alt="Yoga practice" 
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink shadow-sm">
                  {data.featuredClass.category}
                </div>
              </div>
              
              <div className="mt-8">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#f4d160]">
                  <span>{data.featuredClass.level}</span>
                  <span className="h-1 w-1 rounded-full bg-[#f4d160]" />
                  <span>{data.featuredClass.duration}</span>
                </div>
                <h3 className="mt-4 font-serif text-3xl font-bold text-ink">
                  {data.featuredClass.title}
                </h3>
                
                <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={data.featuredClass.instructorImg} 
                      alt={data.featuredClass.instructor}
                      className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <span className="text-sm font-bold text-ink/80">{data.featuredClass.instructor}</span>
                  </div>
                  <button className="h-10 w-10 rounded-full bg-ink flex items-center justify-center text-white transition hover:bg-[#f4d160] hover:text-ink">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
