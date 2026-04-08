import { Container } from '../components/Container';
import { BenefitCard } from '../components/BenefitCard';

export function AboutSection({ benefits }) {
  return (
    <section id="about" className="py-24 bg-[#fbfaf7]">
      <Container>
        <div className="mb-16 text-center">
          <h2 className="font-serif text-4xl font-bold text-ink sm:text-5xl">Member Benefits</h2>
          <div className="mt-4 h-1 w-20 bg-[#f4d160] mx-auto" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard 
              key={benefit.title}
              title={benefit.title}
              text={benefit.text}
              illustration={benefit.illustration}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}