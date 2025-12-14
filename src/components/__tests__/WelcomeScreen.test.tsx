import { render, screen, fireEvent } from '@testing-library/react';
import { WelcomeScreen } from '../WelcomeScreen';
import { describe, it, expect, vi } from 'vitest';

describe('WelcomeScreen Component', () => {
  
  it('debe hacer match con el snapshot', () => {

    const { container } = render(<WelcomeScreen onStart={() => {}} />);
    expect(container).toMatchSnapshot();
  });

  it('debe llamar a la función onStart cuando se hace click en el botón', () => {
    const mockOnStart = vi.fn();
    render(<WelcomeScreen onStart={mockOnStart} />);

    const button = screen.getByRole('button', { name: /comenzar aventura/i });
    fireEvent.click(button);

    expect(mockOnStart).toHaveBeenCalledTimes(1);
  });
});