import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test/test-utils';
import userEvent from '@testing-library/user-event';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('renders with placeholder', () => {
    const handleChange = vi.fn();
    render(
      <SearchInput
        value=""
        onChange={handleChange}
        placeholder="Buscar posts..."
      />
    );

    expect(screen.getByPlaceholderText('Buscar posts...')).toBeInTheDocument();
  });

  it('calls onChange when typing', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    
    render(
      <SearchInput
        value=""
        onChange={handleChange}
        placeholder="Buscar..."
      />
    );

    const input = screen.getByPlaceholderText('Buscar...');
    await user.type(input, 'test');

    expect(handleChange).toHaveBeenCalledTimes(4); // t, e, s, t
    expect(handleChange).toHaveBeenLastCalledWith('t');
  });

  it('shows clear button when value is not empty', () => {
    const handleChange = vi.fn();
    
    render(
      <SearchInput
        value="search term"
        onChange={handleChange}
      />
    );

    expect(screen.getByRole('button', { name: /limpiar/i })).toBeInTheDocument();
  });

  it('does not show clear button when value is empty', () => {
    const handleChange = vi.fn();
    
    render(
      <SearchInput
        value=""
        onChange={handleChange}
      />
    );

    expect(screen.queryByRole('button', { name: /limpiar/i })).not.toBeInTheDocument();
  });

  it('calls onChange with empty string when clear button is clicked', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    
    render(
      <SearchInput
        value="search term"
        onChange={handleChange}
      />
    );

    const clearButton = screen.getByRole('button', { name: /limpiar/i });
    await user.click(clearButton);

    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('has proper aria-label', () => {
    const handleChange = vi.fn();
    
    render(
      <SearchInput
        value=""
        onChange={handleChange}
        ariaLabel="Buscar en posts"
      />
    );

    expect(screen.getByRole('searchbox', { name: /buscar en posts/i })).toBeInTheDocument();
  });
});
