import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test/test-utils';
import { ErrorMessage } from './ErrorMessage';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

describe('ErrorMessage', () => {
  it('renders with default title and message', () => {
    render(<ErrorMessage message="Something went wrong" />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Ha ocurrido un error')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders with custom title', () => {
    render(
      <ErrorMessage
        title="Custom Error"
        message="Error details"
      />
    );

    expect(screen.getByText('Custom Error')).toBeInTheDocument();
    expect(screen.getByText('Error details')).toBeInTheDocument();
  });

  it('renders retry button when onRetry is provided', () => {
    const handleRetry = vi.fn();
    render(
      <ErrorMessage
        message="Error"
        onRetry={handleRetry}
      />
    );

    expect(screen.getByRole('button', { name: /reintentar/i })).toBeInTheDocument();
  });

  it('calls onRetry when retry button is clicked', async () => {
    const user = userEvent.setup();
    const handleRetry = vi.fn();
    
    render(
      <ErrorMessage
        message="Error"
        onRetry={handleRetry}
      />
    );

    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it('does not render retry button when onRetry is not provided', () => {
    render(<ErrorMessage message="Error" />);

    expect(screen.queryByRole('button', { name: /reintentar/i })).not.toBeInTheDocument();
  });
});
