import type { Achievement } from '../types/content';

const MEDAL_IMAGES = {
  gold: { src: '/assets/images/medals/gold-medal.webp', width: 188, height: 267 },
  silver: { src: '/assets/images/medals/silver-medal.webp', width: 202, height: 303 },
  bronze: { src: '/assets/images/medals/bronze-medal.webp', width: 182, height: 269 },
} as const;

export function AchievementMedal({
  medal,
  className = 'h-56 w-auto md:h-64',
}: {
  medal: Achievement['medal'];
  className?: string;
}) {
  const image = medal ? MEDAL_IMAGES[medal] : MEDAL_IMAGES.gold;
  const alt = medal ? `${medal} medal illustration` : 'Achievement medal illustration';
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      loading="lazy"
      className={`object-contain ${className}`}
    />
  );
}
