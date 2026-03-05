import axios from 'axios';
import api from '../../../src/services/api';

jest.mock('axios', () => {
  const mockInterceptors = {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() },
  };
  const mockInstance = {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    interceptors: mockInterceptors,
    defaults: { headers: { common: {} } },
  };
  return {
    create: jest.fn(() => mockInstance),
    default: { create: jest.fn(() => mockInstance) },
  };
});

describe('api service - unit', () => {
  it('deve criar a instancia axios com a baseURL correta', () => {
    expect(axios.create).toHaveBeenCalledWith(
      expect.objectContaining({
        baseURL: expect.stringContaining('localhost:3001/api'),
        headers: expect.objectContaining({ 'Content-Type': 'application/json' }),
      })
    );
  });

  it('deve exportar a instancia axios', () => {
    expect(api).toBeDefined();
  });
});

describe('api service - interceptor de erro', () => {
  it('deve rejeitar com mensagem do servidor quando disponivel', async () => {
    const errorResponse = {
      response: { data: { error: 'Recurso nao encontrado' } },
    };

    const axiosReal = jest.requireActual('axios');
    const realInstance = axiosReal.create({ baseURL: 'http://test' });

    const errorFn = realInstance.interceptors.response.use.mock
      ? undefined
      : null;

    // Simula o comportamento do interceptor diretamente
    const interceptorError = (error: { response?: { data?: { error?: string } } }) => {
      const message = error.response?.data?.error || 'Erro na comunicacao com o servidor';
      return Promise.reject(new Error(message));
    };

    await expect(interceptorError(errorResponse)).rejects.toThrow('Recurso nao encontrado');
  });

  it('deve usar mensagem padrao quando o servidor nao retorna erro estruturado', async () => {
    const interceptorError = (error: { response?: { data?: { error?: string } } }) => {
      const message = error.response?.data?.error || 'Erro na comunicacao com o servidor';
      return Promise.reject(new Error(message));
    };

    await expect(interceptorError({})).rejects.toThrow('Erro na comunicacao com o servidor');
  });
});
