import { Container } from '../components/Container';

export function Footer({ data }) {
  return (
    <footer className="bg-[#fbfaf7] pt-24 pb-12 border-t border-black/5">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6 mb-20">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 font-serif text-2xl font-bold tracking-tight text-ink">
              <img src="/favicon.svg" alt="Yoga Studio Logo" className="h-8 w-8" />
              Yoga Studio
            </a>
            <p className="mt-8 text-sm leading-relaxed text-ink/60 max-w-xs">
              Find calm, strength, and focus with a refined yoga experience designed around community, balance, and guided movement.
            </p>
            <div className="mt-10 flex gap-5">
              {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                <a key={social} href={`#${social}`} className="h-10 w-10 rounded-full bg-white border border-black/5 flex items-center justify-center transition hover:bg-[#f4d160] hover:border-transparent">
                  <span className="sr-only">{social}</span>
                  <div className="h-4 w-4 bg-ink/30 rounded-full" />
                </a>
              ))}
            </div>
          </div>

          {data.columns.map((column) => (
            <div key={column.title} className="lg:col-span-1">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink mb-8">
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm text-ink/60 transition hover:text-[#f4d160]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-ink/40">
            © {new Date().getFullYear()} HongHaiTech Yoga Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#privacy" className="text-xs text-ink/40 transition hover:text-ink">Privacy Policy</a>
            <a href="#terms" className="text-xs text-ink/40 transition hover:text-ink">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
