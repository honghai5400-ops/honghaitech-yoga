import { Container } from '../components/Container';
import { YellowButton } from '../components/Buttons';

export function SiteHeader({ navItems }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-md">
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-12">
          <a href="#home" className="flex items-center gap-3 font-serif text-2xl font-bold tracking-tight text-ink">
            <img src="/favicon.svg" alt="Yoga Studio Logo" className="h-8 w-8" />
            Yoga Studio
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-bold uppercase tracking-widest text-ink/70 md:flex">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="transition hover:text-[#f4d160]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-ink/60 transition hover:text-ink">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          
          <a href="#signin" className="text-sm font-bold uppercase tracking-widest text-ink/80 transition hover:text-ink">
            Sign In
          </a>

          <div className="hidden sm:block">
            <YellowButton href="#trial" className="!px-5 !py-2.5 !text-[11px]">
              Start your free trial
            </YellowButton>
          </div>
        </div>
      </Container>
    </header>
  );
}
