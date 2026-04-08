import { Container } from '../components/Container';

export function InstructorsSection() {
  const teachers = [
    { name: 'Bernie Heron', image: '/assets/teacher_1.png' },
    { name: 'Jim Bennitt', image: '/assets/teacher_2.png' },
    { name: 'Rod Stryker', image: '/assets/teacher_3.png' },
    { name: 'Noah Maze', image: '/assets/teacher_1.png' },
    { name: 'Jessica Stickler', image: '/assets/teacher_2.png' },
  ];

  return (
    <section id="teachers" className="py-24 bg-white">
      <Container>
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d160]">
            Our Teachers
          </span>
          <h2 className="mt-6 font-serif text-5xl font-bold leading-tight text-ink">
            A practice with confidence
          </h2>
          <p className="mt-6 text-lg text-ink/60 mx-auto max-w-2xl">
            Learn from the experts. Our teachers are here to guide you through every pose and every breath.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-16">
          {teachers.map((teacher, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#f4d160] scale-0 transition-transform duration-300 group-hover:scale-110 -z-10" />
                <img 
                  src={teacher.image} 
                  alt={teacher.name} 
                  className="h-32 w-32 rounded-full object-cover border-4 border-white shadow-md transition-transform duration-300 group-hover:-translate-y-2"
                />
              </div>
              <h4 className="mt-6 font-bold text-ink transition-colors group-hover:text-[#f4d160]">
                {teacher.name}
              </h4>
              <div className="mt-4 h-8 w-px bg-black/5" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}