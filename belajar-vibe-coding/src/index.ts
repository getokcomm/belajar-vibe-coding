import { Elysia, t } from 'elysia';
import { users } from './db/schema';
import { getDb } from './db/index';

const app = new Elysia()
  .get('/health', () => ({ status: 'ok' }))
  .get('/users', async () => {
    const db = await getDb();
    return await db.select().from(users);
  })
  .post('/users', async ({ body }) => {
    const db = await getDb();
    const newUser = await db.insert(users).values(body);
    return newUser;
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String(),
    })
  })
  .listen({ port: 3000 });

console.log(`Server running on http://localhost:3000`);
