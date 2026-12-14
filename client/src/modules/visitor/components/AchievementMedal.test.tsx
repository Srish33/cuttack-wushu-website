import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AchievementMedal } from './AchievementMedal';

describe('AchievementMedal', () => {
  it('renders number 1 for gold, 2 for silver and 3 for bronze', () => {
    const { rerender, container } = render(<AchievementMedal medal="gold" />);
    expect(screen.getByRole('img', { name: 'gold medal' })).toBeInTheDocument();
    expect(container.textContent).toContain('1');

    rerender(<AchievementMedal medal="silver" />);
    expect(screen.getByRole('img', { name: 'silver medal' })).toBeInTheDocument();
    expect(container.textContent).toContain('2');

    rerender(<AchievementMedal medal="bronze" />);
    expect(screen.getByRole('img', { name: 'bronze medal' })).toBeInTheDocument();
    expect(container.textContent).toContain('3');
  });

  it('renders a generic award placeholder when no medal is verified', () => {
    render(<AchievementMedal medal={null} />);
    expect(screen.getByText('emoji_events')).toBeInTheDocument();
  });
});
