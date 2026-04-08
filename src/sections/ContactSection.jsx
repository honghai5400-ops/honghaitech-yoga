import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';

export function ContactSection({ eyebrow, title, description, phone, email }) {
  return (
    <section id="contact" className="py-16">
      <Container>
        <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-soft lg:grid-cols-[1fr_0.9fr] lg:p-12">
          <div>
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-linen p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Phone
                </p>
                <p className="mt-2 text-lg font-medium text-ink">{phone}</p>
              </div>
              <div className="rounded-3xl bg-sage p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Email
                </p>
                <p className="mt-2 text-lg font-medium text-ink">{email}</p>
              </div>
            </div>
          </div>

          <form className="grid gap-4 rounded-[1.75rem] bg-linen p-6">
            <label className="grid gap-2 text-sm font-medium text-ink">
              Name
              <input
                type="text"
                placeholder="Your name"
                className="rounded-2xl border border-sand bg-white px-4 py-3 outline-none transition focus:border-moss"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="rounded-2xl border border-sand bg-white px-4 py-3 outline-none transition focus:border-moss"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Message
              <textarea
                rows="5"
                placeholder="Tell us what kind of class or package you need"
                className="rounded-2xl border border-sand bg-white px-4 py-3 outline-none transition focus:border-moss"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-moss"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}