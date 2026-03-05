const express = require('express');
const request = require('supertest');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('../../../src/routes');
const errorHandler = require('../../../src/middlewares/errorHandler');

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

describe('Health endpoint - functional', () => {
  let app;

  beforeAll(() => {
    app = buildApp();
  });

  it('GET /api/health deve retornar 200', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
  });

  it('deve retornar Content-Type application/json', async () => {
    const response = await request(app).get('/api/health');
    expect(response.headers['content-type']).toMatch(/application\/json/);
  });

  it('deve retornar o corpo com sucesso, mensagem e timestamp', async () => {
    const response = await request(app).get('/api/health');

    expect(response.body).toMatchObject({
      success: true,
      message: 'API online',
    });
    expect(new Date(response.body.timestamp).toISOString()).toBe(response.body.timestamp);
  });

  it('deve retornar 404 para rotas desconhecidas', async () => {
    const response = await request(app).get('/api/qualquer-coisa');
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  it('deve responder corretamente para metodo POST em /api/health', async () => {
    const response = await request(app).post('/api/health');
    expect(response.status).toBe(404);
  });
});
