import { render, screen } from '@testing-library/react';
import HomePage from '../../../src/app/page';

jest.mock('../../../src/services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    interceptors: {
      response: { use: jest.fn() },
    },
  },
}));

describe('Integracao - pagina inicial', () => {
  it('deve renderizar a pagina completa com todos os elementos esperados', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Dental Cost System' })).toBeInTheDocument();
    expect(screen.getByText('Sistema de calculo de custos odontologicos')).toBeInTheDocument();
  });

  it('deve ter estrutura HTML semantica correta', () => {
    const { container } = render(<HomePage />);

    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();

    const h1 = main?.querySelector('h1');
    expect(h1).toBeInTheDocument();
    expect(h1?.textContent).toBe('Dental Cost System');
  });

  it('deve ter um unico elemento de cabecalho h1', () => {
    const { container } = render(<HomePage />);
    const headings = container.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
  });

  it('deve renderizar sem erros de console', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<HomePage />);
    expect(consoleSpy).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
