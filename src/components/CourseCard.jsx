export function CourseCard({ title, price, instructor, duration, image, instructorImg }) {
  return (
    <article className="group relative overflow-hidden rounded-[2.5rem] bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105" 
        />
        <div className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-4 py-1.5 text-xs font-bold text-ink shadow-sm">
          {price}
        </div>
      </div>
      
      <div className="p-8">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#f4d160]">
          <span>Program</span>
          <span className="h-1 w-1 rounded-full bg-[#f4d160]" />
          <span>{duration}</span>
        </div>
        <h3 className="mt-4 font-serif text-2xl font-bold text-ink leading-tight">
          {title}
        </h3>
        
        <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-6">
          <div className="flex items-center gap-3">
            <img 
              src={instructorImg} 
              alt={instructor}
              className="h-9 w-9 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <span className="text-sm font-bold text-ink/70">{instructor}</span>
          </div>
          <button className="h-9 w-9 rounded-full bg-black/5 flex items-center justify-center text-ink transition hover:bg-[#f4d160]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}