import { Container } from '../components/Container';

export function TestimonialsSection({ items }) {
  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-5 lg:grid-cols-2">
          {items.map((item) => (
            <article key={item.author} className="rounded-[1.75rem] bg-ink p-8 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">Testimonial</p>
              <p className="mt-5 font-serif text-3xl leading-tight">{item.quote}</p>
              <p className="mt-6 text-sm font-semibold text-sage">- {item.author}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}