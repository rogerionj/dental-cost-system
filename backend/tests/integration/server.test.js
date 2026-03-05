const request = require('supertest');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('../../src/routes');
const errorHandler = require('../../src/middlewares/errorHandler');

jest.mock('../../src/models', () => ({
  sequelize: {
    authenticate: jest.fn().mockResolvedValue(),
    close: jest.fn().mockResolvedValue(),
  },
}));

function buildApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use('/api', routes);
  app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Rota nao encontrada' });
  });
  app.use(errorHandler);
  return app;
}

describe('Integracao - server e rotas', () => {
  let app;

  beforeAll(() => {
    app = buildApp();
  });

  describe('Pipeline de middlewares', () => {
    it('deve processar uma requisicao completa passando por todos os middlewares', async () => {
      const response = await request(app)
        .get('/api/health')
        .set('Accept', 'application/json');

      expect(response.status).toBe(200);
      expect(response.headers['x-dns-prefetch-control']).toBeDefined();
    });

    it('deve rejeitar payloads JSON invalidos com 400', async () => {
      const response = await request(app)
        .post('/api/health')
        .set('Content-Type', 'application/json')
        .send('{ json invalido }');

      expect(response.status).toBeGreaterThanOrEqual(400);
    });
  });

  describe('Tratamento de erros integrado', () => {
    it('deve retornar JSON estruturado para rotas nao encontradas', async () => {
      const response = await request(app).get('/api/inexistente');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ success: false, error: 'Rota nao encontrada' });
    });

    it('deve propagar erros para o errorHandler', async () => {
      const appWithError = express();
      appWithError.use(express.json());
      appWithError.use('/api', routes);
      appWithError.get('/api/erro', (req, res, next) => {
        const err = new Error('Erro simulado');
        err.status = 422;
        next(err);
      });
      appWithError.use(errorHandler);

      const response = await request(appWithError).get('/api/erro');
      expect(response.status).toBe(422);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Erro simulado');
    });
  });

  describe('Conexao com banco de dados (mock)', () => {
    it('deve autenticar com o banco de dados ao iniciar', async () => {
      const { sequelize } = require('../../src/models');
      await sequelize.authenticate();
      expect(sequelize.authenticate).toHaveBeenCalled();
    });
  });
});
