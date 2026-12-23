/** The mark is a chaukhat: jambs, lintel and threshold around a cusped arch. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="8 10 48 46" className={className} fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M8 10h48v6h-3v36h3v4H8v-4h3V16H8zM19 52V34a5 5 0 0 1 1.600-8.200A5.400 5.400 0 0 1 26 20.600Q30.500 20 32 16.500Q33.500 20 38 20.600A5.400 5.400 0 0 1 43.400 25.800A5 5 0 0 1 45 34V52z" />
    </svg>
  );
}

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={large ? "h-12 w-auto sm:h-14" : "h-9 w-auto sm:h-10"} />
      <span className="flex flex-col whitespace-nowrap">
        <span className={`font-display leading-none ${large ? "text-[1.6rem] sm:text-3xl" : "text-[1.3rem] sm:text-[1.45rem]"}`}>Ganpati Sandstone</span>
        <span className={`leading-none opacity-85 ${large ? "mt-2 text-base" : "mt-1.5 text-[0.8125rem]"}`}>with Ganpati Granite</span>
      </span>
    </span>
  );
}
