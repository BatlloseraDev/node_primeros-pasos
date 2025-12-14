import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CardManager } from '../CardManager';
import { describe, it, expect, vi } from 'vitest';
import * as api from '../../api/tcg.api';

describe('CardManager Component', () => {
  
  it('debe hacer match con el snapshot (estado inicial)', () => {
    const { container } = render(<CardManager />);
    expect(container).toMatchSnapshot();
  });

  it('debe cargar y mostrar una carta cuando se pulsa el botón', async () => {
    const mockCard = {
      id: '123',
      name: 'Pikachu Test',
      image: 'http://imagen-falsa.com/pikachu.png'
    };

    // Espiamos la API para que devuelva siempre nuestra carta falsa (esto lo tuve que buscar)
    vi.spyOn(api, 'getRandomCard').mockResolvedValue(mockCard);

    render(<CardManager />);

    // Click en buscar
    const button = screen.getByRole('button', { name: /cargar carta/i });
    fireEvent.click(button);

  
    await waitFor(() => {
      expect(screen.getByText('Pikachu Test')).toBeInTheDocument();
      

    });
  });
});