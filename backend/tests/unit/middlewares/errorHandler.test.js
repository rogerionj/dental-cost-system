const errorHandler = require('../../../src/middlewares/errorHandler');

describe('errorHandler middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
  });

  it('deve retornar status 500 quando o erro nao tem status definido', () => {
    const err = new Error('Erro generico');

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ success: false, error: 'Erro generico' })
    );
  });

  it('deve retornar o status customizado do erro', () => {
    const err = new Error('Nao encontrado');
    err.status = 404;

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ success: false, error: 'Nao encontrado' })
    );
  });

  it('deve retornar mensagem padrao quando o erro nao tem message', () => {
    const err = {};

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ success: false, error: 'Erro interno do servidor' })
    );
  });

  it('deve incluir stack trace em ambiente de desenvolvimento', () => {
    process.env.NODE_ENV = 'development';
    const err = new Error('Erro de dev');

    errorHandler(err, req, res, next);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ stack: expect.any(String) })
    );

    delete process.env.NODE_ENV;
  });

  it('nao deve incluir stack trace fora do ambiente de desenvolvimento', () => {
    process.env.NODE_ENV = 'production';
    const err = new Error('Erro de producao');

    errorHandler(err, req, res, next);

    const callArg = res.json.mock.calls[0][0];
    expect(callArg).not.toHaveProperty('stack');

    delete process.env.NODE_ENV;
  });
});
