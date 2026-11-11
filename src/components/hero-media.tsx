const LAYERS = 48;

function spans() {
  return Array.from({ length: LAYERS }, (_, index) => {
    const t = index / (LAYERS - 1);
    const y = 392 - t * 360;
    let width = 56;

    if (t < 0.05) width = 200;
    else if (t < 0.09) width = 146;
    else if (t < 0.16) width = 146 - ((t - 0.09) / 0.07) * 98;
    else if (t < 0.3) width = 46;
    else if (t < 0.44) width = 46 + ((t - 0.3) / 0.14) * 148;
    else if (t < 0.86) {
      const u = (t - 0.44) / 0.42;
      width = 194 + Math.sin(u * Math.PI) * 18;
    } else width = 210;

    return { y, x1: 180 - width / 2, x2: 180 + width / 2 };
  });
}

const lines = spans();

function Lines({
  stroke,
  width,
}: {
  stroke: string;
  width: number;
}) {
  return lines.map((line) => (
    <line
      key={line.y}
      x1={line.x1}
      x2={line.x2}
      y1={line.y}
      y2={line.y}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="butt"
    />
  ));
}

export function HeroMedia() {
  return (
    <div className="relative h-full min-h-[28rem] overflow-hidden bg-[#0c0b0a] sm:min-h-[34rem] lg:min-h-full">
      <div className="chamber-plate pointer-events-none absolute inset-x-[4%] bottom-[6%] h-[38%] opacity-90" />
      <div className="absolute inset-[6%_10%_9%] flex items-end justify-center">
        <div className="relative aspect-[360/420] h-full max-w-full [container-type:size]">
          <svg
            viewBox="0 0 360 420"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Rétegről rétegre nyomtatott kupa"
          >
            <ellipse cx="180" cy="400" rx="126" ry="8" fill="rgba(176,141,92,0.2)" />
            <g opacity="0.16">
              <Lines stroke="#d9c19a" width={2.2} />
            </g>
            <line x1="42" x2="42" y1="18" y2="396" stroke="rgba(217,193,154,0.35)" strokeWidth="1.25" />
            <line x1="318" x2="318" y1="18" y2="396" stroke="rgba(217,193,154,0.35)" strokeWidth="1.25" />
          </svg>
          <div className="print-reveal absolute inset-0 overflow-hidden">
            <svg
              viewBox="0 0 360 420"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <linearGradient id="filament" x1="0" x2="1">
                  <stop offset="0%" stopColor="#6e5738" />
                  <stop offset="42%" stopColor="#f3eee4" />
                  <stop offset="100%" stopColor="#a68455" />
                </linearGradient>
              </defs>
              <Lines stroke="#f3eee4" width={5.4} />
            </svg>
          </div>
          <div className="print-nozzle pointer-events-none absolute right-[11%] left-[11%] z-10 h-px bg-accent-soft shadow-[0_0_16px_#e6d3ae]">
            <span className="absolute top-0 left-1/2 h-2.5 w-7 -translate-x-1/2 -translate-y-full bg-accent-soft" />
            <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
          </div>
        </div>
      </div>
      <p className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.18em] text-accent-soft/90 uppercase">
        FDM · 0.20 mm
      </p>
    </div>
  );
}
