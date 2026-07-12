type HeaderProps = {
  search?: string;
  onSearchChange?: (value: string) => void;
};

export function Header({ search, onSearchChange }: HeaderProps) {
  return (
    <header className="border-b border-ash-2 bg-void/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="mx-auto max-w-6xl px-4 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt="NEON ONI logo"
            className="h-14 sm:h-16 w-auto shrink-0"
          />
          <div>
            <h1 className="font-display uppercase tracking-wide text-3xl sm:text-4xl leading-none bg-gradient-to-r from-bone via-bone to-pink bg-clip-text text-transparent">
              Neon Nights
            </h1>
            <p className="font-mono text-xs sm:text-sm text-smoke mt-1 tracking-wider">
              Presented by <span className="text-pink">NEON ONI</span>
            </p>
          </div>
        </div>

        {onSearchChange && (
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search venue or band..."
            className="hidden sm:block w-56 rounded-md border border-ash-2 bg-ash px-3 py-2 text-sm text-bone placeholder:text-smoke focus:outline-none focus:border-pink"
          />
        )}
      </div>

      {onSearchChange && (
        <div className="sm:hidden px-4 pb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search venue or band..."
            className="w-full rounded-md border border-ash-2 bg-ash px-3 py-2 text-sm text-bone placeholder:text-smoke focus:outline-none focus:border-pink"
          />
        </div>
      )}
    </header>
  );
}
