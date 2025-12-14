import { render, screen } from '@testing-library/react';
import { Header } from '../Header';
import { describe, it, expect } from 'vitest';

describe('Header Component', () => {
  
  it('debe hacer match con el snapshot', () => {
    const { container } = render(<Header />);
    

    expect(container).toMatchSnapshot();
  });

  it('debe mostrar el título de la aplicación', () => {
    render(<Header />);
    const titleElement = screen.getByText(/TCGDex Finder/i);
    expect(titleElement).toBeInTheDocument();
  });
});