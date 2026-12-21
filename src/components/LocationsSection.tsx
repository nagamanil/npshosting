import { useMemo } from 'react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { SERVER_LOCATIONS, type PageId } from '../data/siteData';

interface LocationsSectionProps {
  selectedRegion: string;
  onSelectRegion: (regionId: string) => void;
  onNavigate: (page: PageId) => void;
  id?: string;
}

// Compact 56x26 equirectangular land mask ('#' = land, '.' = ocean)
// Renders a crisp Cloudflare/Stripe-style dotted global network map.
const WORLD_MASK: ReadonlyArray<string> = [
  '........................................................',
  '.......#####.####.........##....######..................',
  '....##################..#####...###################.....',
  '...#####################.###..########################..',
  '....###################.......########################..',
  '.....##################.......########################..',
  '......################........#######################...',
  '.......##############.........######################....',
  '........############..........#####################.....',
  '.........###########..........####################......',
  '..........#######.##...........####..###########.#......',
  '...........###..###............###...##########.........',
  '............##..####...........##....####..###..........',
  '..............######.................###...###..........',
  '..............#######...............####....##.#........',
  '..............########..............#####...####........',
  '..............#########.............#####.....#.#.......',
  '...............########.............####................',
  '...............#######..............####......#####.....',
  '...............######...............###......#######....',
  '................#####...............###......#######....',
  '................####.........................######.....',
  '................###............................####.....',
  '................##................................#.....',
  '........................................................',
  '........................................................',
];

const MAP_PIN_COORDS: Record<string, { x: number; y: number }> = {
  us: { x: 24.5, y: 34.5 },
  uk: { x: 47.0, y: 24.5 },
  nl: { x: 50.8, y: 23.0 },
  de: { x: 53.8, y: 26.8 },
  sg: { x: 78.2, y: 57.5 },
};

export function LocationsSection({
  selectedRegion,
  onSelectRegion,
  onNavigate,
  id = 'server-locations',
}: LocationsSectionProps) {
  const activeLocation =
    SERVER_LOCATIONS.find((l) => l.id === selectedRegion) ?? SERVER_LOCATIONS[0];

  const dots = useMemo(() => {
    const out: Array<{ x: number; y: number }> = [];
    const rows = WORLD_MASK.length;
    const cols = WORLD_MASK[0].length;
    for (let r = 0; r < rows; r++) {
      const row = WORLD_MASK[r];
      for (let c = 0; c < cols; c++) {
        if (row[c] === '#') {
          out.push({
            x: (c / (cols - 1)) * 960 + 20,
            y: (r / (rows - 1)) * 420 + 24,
          });
        }
      }
    }
    return out;
  }, []);

  return (
    <section id={id} className="bg-[#101827] py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Global infrastructure
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
            Deploy close to your trading markets
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7] sm:text-[16px]">
            Select a region on the map or cards below to preview availability. Exact city assignments remain configurable per plan.
          </p>
        </div>

        {/* Interactive Dotted World Map */}
        <div className="relative mx-auto mt-12 max-w-[1120px] overflow-hidden rounded-[18px] border border-white/[0.08] bg-[radial-gradient(circle_at_50%_42%,rgba(52,120,246,0.14)_0%,#080D19_70%)] p-3 sm:p-5">
          <div className="relative w-full">
            <svg
              viewBox="0 0 1000 468"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="block h-auto w-full rounded-[12px]"
            >
              <defs>
                <linearGradient id="nexusRoute" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3478F6" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#3478F6" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Subtle latitude guide hairlines */}
              <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
                <line x1="20" y1="110" x2="980" y2="110" />
                <line x1="20" y1="220" x2="980" y2="220" />
                <line x1="20" y1="330" x2="980" y2="330" />
              </g>

              {/* Dotted continents */}
              <g fill="#2A3E63">
                {dots.map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r="3.4" />
                ))}
              </g>

              {/* Fiber-optic routing arcs between regions */}
              <g fill="none" stroke="url(#nexusRoute)" strokeWidth="1.6" strokeDasharray="4 6">
                <path d="M245 161 Q358 72 470 115" />
                <path d="M470 115 Q504 98 538 125" />
                <path d="M538 125 Q668 138 782 269" />
                <path d="M245 161 Q510 38 782 269" opacity="0.38" />
              </g>
            </svg>

            {/* Interactive Pin Controls */}
            {SERVER_LOCATIONS.filter((l) => l.pin && MAP_PIN_COORDS[l.id]).map((loc) => {
              const coord = MAP_PIN_COORDS[loc.id];
              const isActive = loc.id === selectedRegion;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => onSelectRegion(loc.id)}
                  aria-label={`Select ${loc.name} server location`}
                  aria-pressed={isActive}
                  style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 focus-visible:outline-2 focus-visible:outline-[#00D4FF]"
                >
                  <span
                    className={`block h-3.5 w-3.5 rounded-full border-2 border-[#080D19] transition-transform duration-200 ${
                      isActive
                        ? 'scale-125 bg-[#20C997] shadow-[0_0_0_7px_rgba(32,201,151,0.22)]'
                        : 'bg-[#00D4FF] shadow-[0_0_0_4px_rgba(0,212,255,0.16)] group-hover:scale-115 group-hover:bg-[#20C997]'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 rounded-md border border-white/[0.16] bg-[#080D19]/95 px-2.5 py-1 text-[11px] font-semibold text-white whitespace-nowrap transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {loc.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Region Summary Bar */}
          <div className="mt-4 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Globe2 className="h-5 w-5 shrink-0 text-[#00D4FF]" aria-hidden="true" />
              <div>
                <p
                  data-testid="active-region-name"
                  className="text-[15px] font-semibold text-white"
                >
                  {activeLocation.name} — {activeLocation.hub}
                </p>
                <p className="text-[13px] text-[#A9B5C7]">{activeLocation.summary}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate(activeLocation.id === 'custom' ? 'contact' : 'pricing')
              }
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-white/[0.16] px-4 text-[13px] font-semibold text-white transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF]/[0.06] whitespace-nowrap shrink-0"
            >
              {activeLocation.id === 'custom'
                ? 'Request Region'
                : 'View Plans for Region'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 6 Region Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVER_LOCATIONS.map((loc) => {
            const isActive = loc.id === selectedRegion;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectRegion(loc.id)}
                className={`flex h-full cursor-pointer flex-col rounded-[14px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? 'border-[#00D4FF]/65 bg-[#151F31] shadow-[0_14px_32px_rgba(0,0,0,0.35)]'
                    : 'border-white/[0.08] bg-[#151F31] hover:border-[#3478F6]/45'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <h3 className="text-[18px] font-bold text-white">{loc.name}</h3>
                  <span
                    className={`text-[12px] font-medium whitespace-nowrap ${
                      isActive ? 'text-[#20C997]' : 'text-[#A9B5C7]'
                    }`}
                  >
                    {loc.availability}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] font-medium text-[#00D4FF]">
                  {loc.hub}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#A9B5C7]">
                  {loc.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
