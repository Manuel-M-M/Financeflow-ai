import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Application foundation', () => {
  it('identifies the application inside a single main landmark', () => {
    render(<App />);

    const main = screen.getByRole('main');
    expect(
      within(main).getByRole('heading', { level: 1, name: 'FinanceFlow AI' }),
    ).toBeVisible();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('explains current availability in a named region without offering financial actions', () => {
    render(<App />);

    const status = screen.getByRole('region', {
      name: 'Building the foundation',
    });
    expect(status).toBeVisible();
    expect(
      within(status).getByText(/Financial features are not available yet\./),
    ).toBeVisible();
    expect(
      within(status).getByText(/planned for later milestones\./),
    ).toBeVisible();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });
});
