import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test/test-utils';
import { Card } from './Card';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card Content</Card>);
    expect(screen.getByText('Card Content')).toBeInTheDocument();
  });

  it('is clickable when onClick is provided', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    
    render(<Card onClick={handleClick}>Clickable Card</Card>);
    
    const card = screen.getByRole('button');
    await user.click(card);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('responds to keyboard navigation (Enter)', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    
    render(<Card onClick={handleClick}>Keyboard Card</Card>);
    
    const card = screen.getByRole('button');
    card.focus();
    await user.keyboard('{Enter}');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('responds to keyboard navigation (Space)', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    
    render(<Card onClick={handleClick}>Keyboard Card</Card>);
    
    const card = screen.getByRole('button');
    card.focus();
    await user.keyboard(' ');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has correct aria-label when provided', () => {
    const handleClick = vi.fn();
    render(
      <Card onClick={handleClick} ariaLabel="View post details">
        Card
      </Card>
    );

    expect(screen.getByRole('button', { name: /view post details/i })).toBeInTheDocument();
  });

  it('is not a button when onClick is not provided', () => {
    render(<Card>Static Card</Card>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
