const express = require('express');
const request = require('supertest');
const router = require('../../../src/routes');

function createApp() {
  const app = express();
  app.use(express.json());
  app.use('/api', router);
  return app;
}

describe('Routes - unit', () => {
  it('GET /api/health deve retornar 200 com sucesso true', async () => {
    const app = createApp();
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('API online');
    expect(response.body.timestamp).toBeDefined();
  });

  it('GET /api/rota-inexistente deve retornar 404', async () => {
    const app = createApp();
    const response = await request(app).get('/api/rota-inexistente');

    expect(response.status).toBe(404);
  });
});
