export function TrophySculpture() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div className="build-plate absolute inset-[8%] rounded-full" />
      <div className="absolute inset-0 animate-layers">
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full"
          role="img"
          aria-label="Rétegről rétegre épülő geometrikus díj"
        >
          <defs>
            <linearGradient id="metal" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#f0e6d2" />
              <stop offset="42%" stopColor="#c4a574" />
              <stop offset="100%" stopColor="#7d6240" />
            </linearGradient>
            <pattern
              id="layers"
              width="8"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="5" fill="url(#metal)" />
              <rect width="8" height="1" fill="rgba(9,9,8,0.28)" />
            </pattern>
          </defs>

          <ellipse
            cx="160"
            cy="268"
            rx="78"
            ry="10"
            fill="rgba(196,165,116,0.18)"
          />

          <path
            d="M104 246h112l-10 18H114z"
            fill="url(#layers)"
          />
          <path
            d="M114 228h92l-6 18H120z"
            fill="url(#layers)"
          />
          <rect x="146" y="156" width="28" height="72" fill="url(#layers)" />
          <path
            d="M118 156c8-44 22-72 42-86 20 14 34 42 42 86H118Z"
            fill="url(#layers)"
          />
          <path
            d="M128 92c10-18 22-28 32-34 10 6 22 16 32 34-18-8-46-8-64 0Z"
            fill="url(#metal)"
            opacity="0.9"
          />
        </svg>
      </div>
      <div className="animate-print pointer-events-none absolute inset-x-[18%] h-px bg-accent shadow-[0_0_18px_#c4a574]" />
      <p className="absolute right-2 bottom-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:right-6">
        Z 142.0 · 0.12 mm
      </p>
    </div>
  );
}

export function WorkForm({
  variant,
}: {
  variant: "cup" | "shield" | "totem";
}) {
  if (variant === "shield") {
    return (
      <svg viewBox="0 0 200 220" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="m2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ead9b6" />
            <stop offset="100%" stopColor="#8a6b3e" />
          </linearGradient>
        </defs>
        <path
          d="M40 28h120v86c0 46-36 76-60 86-24-10-60-40-60-86V28Z"
          fill="url(#m2)"
        />
        <g className="layer-fill" fill="rgba(9,9,8,0.35)">
          <path d="M40 28h120v86c0 46-36 76-60 86-24-10-60-40-60-86V28Z" />
        </g>
      </svg>
    );
  }

  if (variant === "totem") {
    return (
      <svg viewBox="0 0 200 220" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="m3" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f3eee4" />
            <stop offset="100%" stopColor="#b08950" />
          </linearGradient>
        </defs>
        <rect x="78" y="24" width="44" height="28" fill="url(#m3)" />
        <rect x="62" y="56" width="76" height="18" fill="url(#m3)" />
        <rect x="86" y="74" width="28" height="72" fill="url(#m3)" />
        <rect x="54" y="146" width="92" height="22" fill="url(#m3)" />
        <rect x="42" y="172" width="116" height="28" fill="url(#m3)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 220" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="m1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f6eddc" />
          <stop offset="100%" stopColor="#9a7544" />
        </linearGradient>
      </defs>
      <path d="M70 118c8-40 20-64 30-76 10 12 22 36 30 76H70Z" fill="url(#m1)" />
      <rect x="92" y="118" width="16" height="48" fill="url(#m1)" />
      <path d="M58 186h84l-8 16H66z" fill="url(#m1)" />
      <path d="M68 170h64l-6 16H74z" fill="url(#m1)" />
    </svg>
  );
}
