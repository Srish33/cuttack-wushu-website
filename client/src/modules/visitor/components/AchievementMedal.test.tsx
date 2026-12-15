import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AchievementMedal } from './AchievementMedal';

describe('AchievementMedal', () => {
  it('renders the gold, silver and bronze medal illustrations', () => {
    const { rerender } = render(<AchievementMedal medal="gold" />);
    expect(screen.getByRole('img', { name: 'gold medal illustration' })).toHaveAttribute(
      'src',
      '/assets/images/medals/gold-medal.webp',
    );

    rerender(<AchievementMedal medal="silver" />);
    expect(screen.getByRole('img', { name: 'silver medal illustration' })).toHaveAttribute(
      'src',
      '/assets/images/medals/silver-medal.webp',
    );

    rerender(<AchievementMedal medal="bronze" />);
    expect(screen.getByRole('img', { name: 'bronze medal illustration' })).toHaveAttribute(
      'src',
      '/assets/images/medals/bronze-medal.webp',
    );
  });

  it('renders the gold illustration as the temporary asset when no medal is verified', () => {
    render(<AchievementMedal medal={null} />);
    expect(screen.getByRole('img', { name: 'Achievement medal illustration' })).toHaveAttribute(
      'src',
      '/assets/images/medals/gold-medal.webp',
    );
  });
});
