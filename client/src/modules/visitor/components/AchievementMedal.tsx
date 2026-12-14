import type { Achievement } from '../types/content';

const MEDAL_NUMBERS = {
  gold: '1',
  silver: '2',
  bronze: '3',
} as const;

const MEDAL_FILLS = {
  gold: 'fill-gold',
  silver: 'fill-steel',
  bronze: 'fill-warm',
} as const;

export function AchievementMedal({
  medal,
  className = 'h-48 w-48 md:h-56 md:w-56',
}: {
  medal: Achievement['medal'];
  className?: string;
}) {
  if (!medal) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center rounded-full border-4 border-dashed border-gold/60 ${className}`}
      >
        <span className="material-symbols-outlined text-7xl text-gold">emoji_events</span>
      </div>
    );
  }

  return (
    <svg viewBox="0 0 200 230" className={className} role="img" aria-label={`${medal} medal`}>
      <polygon points="74,2 98,100 64,100 42,2" className="fill-burgundy" />
      <polygon points="126,2 158,2 136,100 102,100" className="fill-red" />
      <circle cx="100" cy="150" r="64" className={MEDAL_FILLS[medal]} />
      <circle cx="100" cy="150" r="50" fill="none" strokeWidth="3" className="stroke-white/50" />
      <text
        x="100"
        y="173"
        textAnchor="middle"
        fontSize="68"
        fontWeight="700"
        className={medal === 'bronze' ? 'fill-white' : 'fill-navy'}
      >
        {MEDAL_NUMBERS[medal]}
      </text>
    </svg>
  );
}
