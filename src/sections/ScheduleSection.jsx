import { Container } from '../components/Container';
import { CourseCard } from '../components/CourseCard';

export function ScheduleSection({ courses }) {
  return (
    <section id="courses" className="py-24 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d160]">
              Our Programs
            </span>
            <h2 className="mt-6 font-serif text-5xl font-bold leading-tight text-ink">
              Expertly Curated Courses
            </h2>
            <p className="mt-6 text-lg text-ink/60">
              Deepen your practice with structured paths designed for real progression.
            </p>
          </div>
          <div className="flex gap-4 mt-8 md:mt-0">
            <button className="text-sm font-bold uppercase tracking-widest text-ink/80 transition hover:text-[#f4d160]">
              View All Courses
            </button>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard 
              key={course.title}
              {...course}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}