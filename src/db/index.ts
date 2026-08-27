import { drizzle, type MySql2Database } from 'drizzle-orm/mysql2';
import * as schema from './schema';

// Lazily create the connection pool so importing this module (e.g. during
// `next build` route analysis) does not require DATABASE_URL to be set.
let pool: MySql2Database<typeof schema> | undefined;

const db = new Proxy({} as MySql2Database<typeof schema>, {
  get(_target, prop, receiver) {
    if (!pool) {
      pool = drizzle(process.env.DATABASE_URL!, { schema, mode: 'default' });
    }
    return Reflect.get(pool, prop, receiver);
  },
});

export { db, schema };
