import type { Server } from 'node:http';
import express, { Application, NextFunction, Request, Response } from 'express';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { getLogger } from '@fjell/logging';
import { Database } from './database';
import { initializeLibraryRegistry } from './lib';
import { createApiRoutes } from './routes';

const logger = getLogger('SampleApp');

/**
 * Fjell Sample Application
 *
 * A reference implementation demonstrating the fjell server-side stack with:
 * - Express.js web framework
 * - SQLite database with Sequelize ORM
 * - Fjell core items and keys
 * - Fjell lib for business logic
 * - Fjell lib-sequelize for database integration
 * - Fjell express-router for REST API
 * - Fjell logging for structured logging
 */
class SampleApp {
  private app: Application;
  private database: Database;
  private port: number;

  private server?: Server;
  private stopping?: Promise<void>;

  constructor(port: number = 3000, databasePath?: string) {
    this.port = port;
    this.app = express();
    this.database = new Database(databasePath);

    logger.info('Fjell Sample Application initialized', { port });
  }

  /**
   * Initialize the application
   */
  async initialize(): Promise<void> {
    logger.info('Starting application initialization...');

    try {
      // Initialize database
      logger.info('Initializing database...');
      await this.database.initialize();

      // Initialize library registry
      logger.info('Initializing library registry...');
      const { libraries } = await initializeLibraryRegistry(this.database);

      // Configure Express middleware
      this.configureMiddleware();

      // Setup API routes
      logger.info('Setting up API routes...');
      const apiRoutes = createApiRoutes(libraries.widget, libraries.widgetType, libraries.widgetComponent);
      this.app.use('/api', apiRoutes);

      // Setup additional routes
      this.setupAdditionalRoutes();

      // Setup error handling
      this.setupErrorHandling();

      logger.info('Application initialization completed successfully', {
        libraries: Object.keys(libraries)
      });

    } catch (error) {
      logger.error('Application initialization failed', { error });
      throw error;
    }
  }

  /**
   * Configure Express middleware
   */
  private configureMiddleware(): void {
    logger.info('Configuring Express middleware...');

    // Parse JSON bodies
    this.app.use(express.json({ limit: '10mb' }));

    // Parse URL-encoded bodies
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Serve static files (React app)
    this.app.use('/public', express.static('dist/public'));
    this.app.use('/src/public', express.static('src/public'));

    // Request logging middleware
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      const start = Date.now();

      // Log request
      logger.info('Incoming request', {
        method: req.method,
        url: req.url,
        userAgent: req.get('User-Agent'),
        ip: req.ip,
        contentType: req.get('Content-Type')
      });

      // Override res.json to log responses
      const originalJson = res.json;
      res.json = function (obj: any) {
        const duration = Date.now() - start;
        logger.info('Outgoing response', {
          method: req.method,
          url: req.url,
          statusCode: res.statusCode,
          duration: `${duration}ms`,
          responseSize: JSON.stringify(obj).length
        });
        return originalJson.call(this, obj);
      };

      next();
    });

    // CORS headers (simple implementation for sample app)
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, X-Client-Name');

      if (req.method === 'OPTIONS') {
        res.sendStatus(200);
      } else {
        next();
      }
    });

    logger.info('Express middleware configured successfully');
  }

  /**
   * Setup additional routes (non-API)
   */
  private setupAdditionalRoutes(): void {
    logger.info('Setting up additional routes...');

    // Serve React app for root route
    this.app.get('/', (req: Request, res: Response) => {
      res.sendFile('index.html', { root: 'src/public' });
    });

    // API info endpoint
    this.app.get('/api', (req: Request, res: Response) => {
      res.json({
        name: 'Fjell Sample Application API',
        description: 'A reference implementation of the fjell server-side stack',
        version: '1.0.0',
        endpoints: {
          api: '/api',
          health: '/api/health',
          status: '/api/status',
          dashboard: '/api/dashboard',
          widgets: '/widgets',
          widgetTypes: '/widget-types',
          cache: '/cache'
        },
        documentation: {
          widgets: 'Manage widget instances with references to widget types',
          widgetTypes: 'Manage widget type definitions and configurations',
          features: [
            'RESTful API with fjell-express-router',
            'SQLite database with Sequelize ORM',
            'Fjell core items and keys',
            'Structured logging with fjell-logging',
            'Automatic CRUD operations',
            'Data validation and relationships',
            'React frontend with fjell-providers',
            'IndexDB caching with fjell-cache',
            'Two Layer Cache architecture with query/facet layers',
            'Cache poisoning prevention and smart TTL management'
          ]
        },
        timestamp: new Date().toISOString()
      });
    });

    // Database health check endpoint
    this.app.get('/health/database', async (req: Request, res: Response) => {
      try {
        const healthCheck = await this.database.healthCheck();
        res.status(healthCheck.status === 'healthy' ? 200 : 503).json({
          database: healthCheck,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        logger.error('Database health check failed', { error });
        res.status(503).json({
          database: { status: 'unhealthy', error: 'Health check failed' },
          timestamp: new Date().toISOString()
        });
      }
    });

    logger.info('Additional routes configured successfully');
  }

  /**
   * Setup error handling middleware
   */
  private setupErrorHandling(): void {
    logger.info('Setting up error handling...');

    // 404 handler
    this.app.use((req: Request, res: Response) => {
      logger.warning('Route not found', {
        method: req.method,
        url: req.url,
        userAgent: req.get('User-Agent')
      });

      res.status(404).json({
        success: false,
        error: 'Route not found',
        message: `${req.method} ${req.url} is not a valid endpoint`,
        timestamp: new Date().toISOString()
      });
    });

    // Global error handler
    this.app.use((error: Error, req: Request, res: Response) => {
      logger.error('Unhandled error in request', {
        error: error.message,
        stack: error.stack,
        method: req.method,
        url: req.url
      });

      res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: 'An unexpected error occurred',
        timestamp: new Date().toISOString(),
        ...(process.env.NODE_ENV === 'development' && {
          details: error.message,
          stack: error.stack
        })
      });
    });

    logger.info('Error handling configured successfully');
  }

  /**
   * Start the Express server
   */
  async start(): Promise<void> {
    if (this.server || this.stopping) {
      throw new Error('Server already started or stopping');
    }
    return new Promise((resolve, reject) => {
      try {
        const server = this.app.listen(this.port);
        this.server = server;
        const failed = (error: Error) => {
          if (this.server === server) this.server = undefined;
          logger.error('Server failed to start', { error, port: this.port });
          reject(error);
        };
        const closed = () => failed(new Error('Server closed before listening'));
        server.once('error', failed);
        server.once('close', closed);
        server.once('listening', () => {
          server.off('error', failed);
          server.off('close', closed);
          server.on('error', error => logger.error('HTTP server error', { error }));
          const address = server.address();
          const port = address && typeof address !== 'string' ? address.port : this.port;
          logger.info('Fjell Sample Application started successfully', {
            port,
            environment: process.env.NODE_ENV || 'development',
            pid: process.pid,
            urls: {
              local: `http://localhost:${port}`,
              api: `http://localhost:${port}/api`,
              health: `http://localhost:${port}/api/health`,
              dashboard: `http://localhost:${port}/api/dashboard`
            }
          });

          console.log(`\nFjell Sample Application is running!`);
          console.log(`Server: http://localhost:${port}`);
          console.log(`API: http://localhost:${port}/api`);
          console.log(`Health: http://localhost:${port}/api/health`);
          console.log(`Dashboard: http://localhost:${port}/api/dashboard`);
          console.log(`\nTry these commands:`);
          console.log(`   curl http://localhost:${port}/api/health`);
          console.log(`   curl http://localhost:${port}/api/status`);
          console.log(`   curl http://localhost:${port}/api/widget-types`);
          console.log(`   curl http://localhost:${port}/api/widgets`);
          console.log(`   curl http://localhost:${port}/api/cache/info`);
          console.log(`   open http://localhost:${port}/cache-demo`);
          console.log(`\nPress Ctrl+C to stop\n`);

          resolve();
        });
      } catch (error) {
        logger.error('Failed to start server', { error, port: this.port });
        reject(error);
      }
    });
  }

  /**
   * Stop the application gracefully
   */
  stop(): Promise<void> {
    // Multiple shutdown signals must wait for the same in-flight requests.
    if (!this.stopping) {
      this.stopping = this.shutdown().finally(() => { this.stopping = undefined; });
    }
    return this.stopping;
  }

  private async shutdown(): Promise<void> {
    logger.info('Stopping application...');

    try {
      const server = this.server;
      if (server) {
        await new Promise<void>((resolve, reject) => {
          server.close(error => {
            if (error && (error as NodeJS.ErrnoException).code !== 'ERR_SERVER_NOT_RUNNING') reject(error);
            else resolve();
          });
        });
        this.server = undefined;
      }
      await this.database.close();
      logger.info('Application stopped successfully');
    } catch (error) {
      logger.error('Error during application shutdown', { error });
      throw error;
    }
  }

  /**
   * Get the Express application instance
   */
  getApp(): Application {
    return this.app;
  }

  /**
   * Get the database instance
   */
  getDatabase(): Database {
    return this.database;
  }
}

/**
 * Main function to start the application
 */
async function main() {
  // Do not replace the caller's stack formatter when SampleApp is imported.
  await import('source-map-support/register.js');
  const port = parseInt(process.env.PORT || '3000', 10);
  const app = new SampleApp(port);

  // Graceful shutdown handling
  const gracefulShutdown = async () => {
    logger.info('Received shutdown signal, shutting down gracefully...');
    try {
      await app.stop();
      process.exit(0);
    } catch (error) {
      logger.error('Error during graceful shutdown', { error });
      process.exit(1);
    }
  };

  process.on('SIGTERM', gracefulShutdown);
  process.on('SIGINT', gracefulShutdown);

  // Handle uncaught exceptions and rejections
  process.on('uncaughtException', (error) => {
    logger.error('Uncaught exception', { error });
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled rejection', { reason, promise });
    process.exit(1);
  });

  try {
    await app.initialize();
    await app.start();
  } catch (error) {
    logger.error('Failed to start application', { error });
    process.exit(1);
  }
}

export function isDirectExecution(importMetaUrl: string, argvPath?: string): boolean {
  if (!argvPath) {
    return false;
  }

  const argvUrl = pathToFileURL(resolve(argvPath)).href;
  const normalizedImportMetaUrl = pathToFileURL(fileURLToPath(importMetaUrl)).href;
  return argvUrl === normalizedImportMetaUrl;
}

// Start the application if this file is run directly
if (isDirectExecution(import.meta.url, process.argv[1])) {
  main().catch((error) => {
    console.error('Application startup failed:', error);
    process.exit(1);
  });
}

// Export for testing or programmatic use
export { SampleApp };
export default SampleApp;
