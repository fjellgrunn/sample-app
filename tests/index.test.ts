import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { isDirectExecution, SampleApp } from '../src/index';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

describe('SampleApp', () => {
  let app: SampleApp;

  beforeEach(() => {
    app = new SampleApp(0, ':memory:');
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await app.stop();
  });

  describe('Constructor', () => {
    it('should create SampleApp with default port', async () => {
      const defaultApp = new SampleApp();
      expect(defaultApp).toBeInstanceOf(SampleApp);
      expect(defaultApp.getApp()).toBeDefined();
      expect(defaultApp.getDatabase()).toBeDefined();
      await defaultApp.stop();
    });

    it('should create SampleApp with custom port', async () => {
      const customApp = new SampleApp(8080);
      expect(customApp).toBeInstanceOf(SampleApp);
      expect(customApp.getApp()).toBeDefined();
      expect(customApp.getDatabase()).toBeDefined();
      await customApp.stop();
    });
  });

  describe('isDirectExecution', () => {
    it('should return true for equivalent relative/absolute argv paths', () => {
      const absolutePath = resolve('dist/index.js');
      const importMetaUrl = pathToFileURL(absolutePath).href;

      expect(isDirectExecution(importMetaUrl, 'dist/index.js')).toBe(true);
      expect(isDirectExecution(importMetaUrl, absolutePath)).toBe(true);
    });

    it('should return false when argv path is missing or different', () => {
      const importMetaUrl = pathToFileURL(resolve('dist/index.js')).href;

      expect(isDirectExecution(importMetaUrl, undefined)).toBe(false);
      expect(isDirectExecution(importMetaUrl, 'dist/other.js')).toBe(false);
    });
  });

  describe('Initialize', () => {
    it('should initialize successfully', async () => {
      await expect(app.initialize()).resolves.not.toThrow();
    });

    it('should setup middleware correctly', async () => {
      await app.initialize();

      const expressApp = app.getApp();
      expect(expressApp).toBeDefined();

      const response = await request(expressApp)
        .options('/api/widgets')
        .set('Origin', 'https://client.example')
        .expect(200);
      expect(response.headers['access-control-allow-headers']).toContain('Content-Type');
      expect(response.headers['access-control-allow-methods']).toContain('POST');
    });

    it('should handle initialization errors', async () => {
      // Mock database initialization to fail
      const database = app.getDatabase();
      vi.spyOn(database, 'initialize').mockRejectedValue(new Error('Database connection failed'));

      await expect(app.initialize()).rejects.toThrow('Database connection failed');
    });
  });

  describe('Application Routes', () => {
    beforeEach(async () => {
      await app.initialize();
    });

    it('should serve API info endpoint', async () => {
      const expressApp = app.getApp();
      const testRequest = request(expressApp);

      const response = await testRequest.get('/api');

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        name: 'Fjell Sample Application API',
        description: 'A reference implementation of the fjell server-side stack',
        version: '1.0.0',
        endpoints: expect.any(Object)
      });
      expect(response.body.timestamp).toBeDefined();
    });

    it('should serve database health check', async () => {
      const expressApp = app.getApp();
      const testRequest = request(expressApp);

      const response = await testRequest.get('/health/database');

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        database: {
          status: 'healthy'
        },
        timestamp: expect.any(String)
      });
    });

    it('should handle 404 for unknown routes', async () => {
      const expressApp = app.getApp();
      const testRequest = request(expressApp);

      const response = await testRequest.get('/unknown-route');

      expect(response.status).toBe(404);
      expect(response.body).toMatchObject({
        success: false,
        error: 'Route not found',
        message: 'GET /unknown-route is not a valid endpoint',
        timestamp: expect.any(String)
      });
    });

    it('should handle OPTIONS requests for CORS', async () => {
      const expressApp = app.getApp();
      const testRequest = request(expressApp);

      const response = await testRequest.options('/api/widgets');

      expect(response.status).toBe(200);
      expect(response.headers['access-control-allow-origin']).toBe('*');
      expect(response.headers['access-control-allow-methods']).toContain('GET, POST, PUT, DELETE, OPTIONS');
    });
  });

  describe('Error Handling', () => {
    beforeEach(async () => {
      await app.initialize();
    });

    it('should handle database health check failures', async () => {
      // Mock database health check to fail
      const database = app.getDatabase();
      vi.spyOn(database, 'healthCheck').mockRejectedValue(new Error('Database unavailable'));

      const expressApp = app.getApp();
      const testRequest = request(expressApp);

      const response = await testRequest.get('/health/database');

      expect(response.status).toBe(503);
      expect(response.body).toMatchObject({
        database: {
          status: 'unhealthy',
          error: 'Health check failed'
        },
        timestamp: expect.any(String)
      });
    });
  });

  describe('Middleware Configuration', () => {
    beforeEach(async () => {
      await app.initialize();
    });

    it('should parse JSON bodies', async () => {
      const { WidgetTypeModel, WidgetModel } = app.getDatabase().getModels();
      const type = await WidgetTypeModel.findOne({ where: { code: 'BUTTON' } });
      const input = {
        widgetTypeId: type.id,
        name: '  Scoreboard  ',
        data: { home: 0, away: 3 }
      };
      const response = await request(app.getApp())
        .post('/api/widgets')
        .send(input)
        .expect(201);

      const expected = { ...input, name: 'Scoreboard' };
      expect(response.body).toMatchObject({ success: true, data: expected });
      const saved = await WidgetModel.findByPk(response.body.data.id);
      expect(saved.toJSON()).toMatchObject(expected);
    });

    it('rejects a widget without a name before a write', async () => {
      const { WidgetModel } = app.getDatabase().getModels();
      const count = await WidgetModel.count();
      const response = await request(app.getApp())
        .post('/api/widgets')
        .send({ test: 'data' })
        .expect(400);

      expect(response.body).toMatchObject({ success: false, error: expect.any(String) });
      expect(await WidgetModel.count()).toBe(count);
    });

    it('should add CORS headers', async () => {
      const expressApp = app.getApp();
      const testRequest = request(expressApp);

      const response = await testRequest.get('/');

      expect(response.headers['access-control-allow-origin']).toBe('*');
      expect(response.headers['access-control-allow-methods']).toContain('GET, POST, PUT, DELETE, OPTIONS');
      expect(response.headers['access-control-allow-headers']).toContain('Origin, X-Requested-With, Content-Type, Accept, Authorization');
    });
  });

  describe('Lifecycle Management', () => {
    it('should start and stop gracefully', async () => {
      await app.initialize();

      const listen = vi.spyOn(app.getApp(), 'listen');
      await app.start();
      const server = listen.mock.results[0].value;
      try {
        expect(server.listening).toBe(true);
        await expect(app.start()).rejects.toThrow('already started');
        const closing = app.stop();
        expect(app.stop()).toBe(closing);
        await closing;
        expect(server.listening).toBe(false);
        await expect(app.stop()).resolves.toBeUndefined();
      } finally {
        if (server.listening) server.close();
      }
    });

    it('waits for the active request before closing SQLite', async () => {
      let release: () => void;
      let ready: () => void;
      const gate = new Promise<void>(resolve => { release = resolve; });
      const entered = new Promise<void>(resolve => { ready = resolve; });
      app.getApp().get('/pending', async (_req, res) => {
        ready();
        await gate;
        res.status(204).end();
      });
      const listen = vi.spyOn(app.getApp(), 'listen');
      const close = vi.spyOn(app.getDatabase(), 'close');
      await app.start();
      const server = listen.mock.results[0].value;
      const response = request(server).get('/pending').expect(204).then(res => res.status);
      await entered;
      const stopping = app.stop();
      try {
        expect(server.listening).toBe(false);
        expect(close).not.toHaveBeenCalled();
      } finally {
        release();
      }
      expect(await response).toBe(204);
      await stopping;
      expect(close).toHaveBeenCalledTimes(1);
    });

    it('reports a busy port without closing the first server', async () => {
      const listen = vi.spyOn(app.getApp(), 'listen');
      await app.start();
      const server = listen.mock.results[0].value;
      const other = new SampleApp(server.address().port, ':memory:');
      try {
        await expect(other.start()).rejects.toMatchObject({ code: 'EADDRINUSE' });
      } finally {
        await other.stop();
      }
      expect(server.listening).toBe(true);
    });

    it('should handle stop errors gracefully', async () => {
      await app.initialize();

      // Mock database close to fail
      const database = app.getDatabase();
      vi.spyOn(database, 'close').mockRejectedValue(new Error('Close failed'));

      await expect(app.stop()).rejects.toThrow('Close failed');
    });
  });

  describe('Getters', () => {
    it('should return Express app instance', () => {
      const expressApp = app.getApp();
      expect(expressApp).toBeDefined();
      expect(typeof expressApp.listen).toBe('function');
      expect(typeof expressApp.use).toBe('function');
    });

    it('should return Database instance', () => {
      const database = app.getDatabase();
      expect(database).toBeDefined();
      expect(typeof database.initialize).toBe('function');
      expect(typeof database.close).toBe('function');
    });
  });
});
