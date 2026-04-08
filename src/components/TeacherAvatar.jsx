export function TeacherAvatar({ letter }) {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(25,35,31,0.08)] ring-1 ring-slate-100">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e8edf0] font-serif text-xl text-[#6f7f79]">
        {letter}
      </div>
    </div>
  );
}