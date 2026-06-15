import path from 'path';
import fs from 'fs';
import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Database => {
  const client = env('DATABASE_CLIENT', 'sqlite');

  // Resolve the SQLite filename to an absolute path anchored on the Strapi
  // project root (where package.json lives). Using process.cwd() is more
  // reliable than __dirname here, because in Strapi v5 dev mode the config
  // is compiled by SWC and `__dirname` can point at an unrelated location.
  // We also walk upwards from cwd looking for package.json in case the
  // process was launched from elsewhere (e.g. `npm --prefix backend run …`).
  function findProjectRoot(start: string): string {
    let dir = path.resolve(start);
    while (true) {
      if (fs.existsSync(path.join(dir, 'package.json'))) return dir;
      const parent = path.dirname(dir);
      if (parent === dir) return start;
      dir = parent;
    }
  }
  const projectRoot = fs.existsSync(path.join(process.cwd(), 'package.json'))
    ? process.cwd()
    : findProjectRoot(__dirname);
  // Note: env('FOO', 'default') only falls back to the default when FOO is
  // *undefined*. If .env sets FOO to an empty string, env returns ''. We
  // explicitly coalesce empty values to the intended default here.
  const dbFile = env('DATABASE_FILENAME', '.tmp/data.db') || '.tmp/data.db';
  const sqliteFilename = path.isAbsolute(dbFile)
    ? dbFile
    : path.join(projectRoot, dbFile);

  if (client === 'sqlite') {
    try {
      fs.mkdirSync(path.dirname(sqliteFilename), { recursive: true });
    } catch {
      /* ignore — Strapi will surface a clearer error if creation fails */
    }
  }

  const connections = {
    mysql: {
      connection: {
        host: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 3306),
        database: env('DATABASE_NAME', 'strapi'),
        user: env('DATABASE_USERNAME', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),
        ssl: env.bool('DATABASE_SSL', false) && {
          key: env('DATABASE_SSL_KEY', undefined),
          cert: env('DATABASE_SSL_CERT', undefined),
          ca: env('DATABASE_SSL_CA', undefined),
          capath: env('DATABASE_SSL_CAPATH', undefined),
          cipher: env('DATABASE_SSL_CIPHER', undefined),
          rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', true),
        },
      },
      pool: { min: env.int('DATABASE_POOL_MIN', 2), max: env.int('DATABASE_POOL_MAX', 10) },
    },
    postgres: {
      connection: {
        connectionString: env('DATABASE_URL'),
        host: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 5432),
        database: env('DATABASE_NAME', 'strapi'),
        user: env('DATABASE_USERNAME', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),
        ssl: env.bool('DATABASE_SSL', false) && {
          key: env('DATABASE_SSL_KEY', undefined),
          cert: env('DATABASE_SSL_CERT', undefined),
          ca: env('DATABASE_SSL_CA', undefined),
          capath: env('DATABASE_SSL_CAPATH', undefined),
          cipher: env('DATABASE_SSL_CIPHER', undefined),
          rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', true),
        },
        schema: env('DATABASE_SCHEMA', 'public'),
      },
      pool: { min: env.int('DATABASE_POOL_MIN', 2), max: env.int('DATABASE_POOL_MAX', 10) },
    },
    sqlite: {
      connection: {
        filename: sqliteFilename,
      },
      useNullAsDefault: true,
    },
  };

  return {
    connection: {
      client,
      ...connections[client],
      acquireConnectionTimeout: env.int('DATABASE_CONNECTION_TIMEOUT', 60000),
    },
  };
};

export default config;
