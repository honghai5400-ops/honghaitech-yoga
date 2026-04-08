import { Container } from '../components/Container';
import { YellowButton } from '../components/Buttons';

export function HeroSection({ hero }) {
  return (
    <section className="relative min-h-[85vh] overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={hero.backgroundImage} 
          alt="Yoga on mountain" 
          className="h-full w-full object-cover object-center"
        />
        {/* Soft white overlay for text readability */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]" />
        
        {/* Left directional light gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/20 to-transparent" />
        
        {/* Bottom blend gradient */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#fbfaf7] to-transparent" />
      </div>

      <Container className="relative z-10 py-20 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="font-serif text-6xl font-bold leading-[1.1] text-ink sm:text-7xl lg:text-[5.5rem]">
            {hero.title}
          </h1>
          <p className="mt-4 font-serif text-2xl font-medium text-ink/80 sm:text-3xl">
            {hero.subtitle}
          </p>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink/70">
            {hero.description}
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-8">
            <YellowButton href="#trial">
              {hero.cta}
            </YellowButton>
            
            {/* 200 classes badge */}
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#f4d160] text-center shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/60 leading-none">
                {hero.statLabel}
              </span>
              <span className="mt-1 text-3xl font-black text-ink leading-none">
                {hero.statValue}
              </span>
              <span className="text-[11px] font-bold uppercase text-ink/70 leading-none">
                classes
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}