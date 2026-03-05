import { render, screen } from '@testing-library/react';
import HomePage from '../../../src/app/page';

describe('HomePage - functional', () => {
  it('deve renderizar o titulo principal', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Dental Cost System')).toBeInTheDocument();
  });

  it('deve renderizar o subtitulo descritivo', () => {
    render(<HomePage />);
    expect(
      screen.getByText('Sistema de calculo de custos odontologicos')
    ).toBeInTheDocument();
  });

  it('deve ter o elemento main como container', () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector('main')).toBeInTheDocument();
  });

  it('deve aplicar estilos de layout centralizado ao container', () => {
    const { container } = render(<HomePage />);
    const main = container.querySelector('main') as HTMLElement;
    expect(main.style.display).toBe('flex');
    expect(main.style.alignItems).toBe('center');
    expect(main.style.justifyContent).toBe('center');
  });
});
