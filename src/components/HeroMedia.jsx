export function HeroMedia() {
  return (
    <div className="relative mx-auto w-full max-w-[430px]">
      <div className="absolute -left-6 top-8 h-32 w-32 rounded-full bg-[#e9df9d] opacity-55 blur-2xl" />
      <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#d7dccf] opacity-45 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(116,136,118,0.45),rgba(84,102,95,0.95))] shadow-[0_24px_60px_rgba(24,34,31,0.2)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_18%,rgba(255,255,255,0.28),transparent_23%),linear-gradient(180deg,rgba(242,246,242,0.05),rgba(18,27,26,0.4))]" />
        <div className="flex min-h-[420px] flex-col justify-between p-6 text-white sm:min-h-[500px] sm:p-7">
          <div className="flex items-start justify-between">
            <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.7rem] uppercase tracking-[0.32em] text-white/80 backdrop-blur-sm">
              Yoga studio
            </div>
            <div className="rounded-full bg-[#efe09c] px-4 py-4 text-center text-[#6b6b35] shadow-lg shadow-black/10">
              <p className="text-[0.68rem] uppercase tracking-[0.24em]">more than</p>
              <p className="font-serif text-3xl leading-none">200</p>
            </div>
          </div>

          <div className="mx-auto flex w-[76%] flex-1 items-end justify-center pb-4">
            <div className="relative w-full rounded-[1.8rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-4 backdrop-blur-sm">
              <div className="absolute -top-6 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-[#d8ccb7] opacity-45 blur-xl" />
              <div className="mx-auto h-[260px] w-[160px] rounded-[2rem] bg-[linear-gradient(180deg,#746d66,#a4988a_42%,#9d8f80_58%,#5f625c)] shadow-[0_18px_30px_rgba(0,0,0,0.18)]" />
              <div className="absolute inset-x-0 bottom-0 h-24 rounded-[1.8rem] bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_45%),linear-gradient(180deg,transparent,rgba(19,28,24,0.6))]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-[1.35rem] bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-white/70">Gentle flow</p>
              <p className="mt-2 font-serif text-2xl">Find your pace</p>
            </div>
            <div className="rounded-[1.35rem] bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-white/70">Daily classes</p>
              <p className="mt-2 font-serif text-2xl">Practice anytime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}