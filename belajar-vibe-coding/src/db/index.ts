import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

let connection: mysql.Connection | null = null;
let dbInstance: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!connection || !dbInstance) {
    connection = await mysql.createConnection(process.env.DATABASE_URL || 'mysql://user:password@localhost:3306/db');
    dbInstance = drizzle(connection, { schema, mode: 'default' });
  }
  return dbInstance;
}