import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const prismaDir = path.resolve(here, '../prisma');
const devDb = path.join(prismaDir, 'dev.db');
const testDb = path.join(prismaDir, 'test.db');

if (!process.env.DATABASE_URL && fs.existsSync(devDb)) {
  fs.copyFileSync(devDb, testDb);
}

process.env.NODE_ENV = 'test';
process.env.DATA_SOURCE = 'prisma';
process.env.DATABASE_URL = process.env.DATABASE_URL ?? 'file:./test.db';
process.env.JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET ?? 'test-access-secret-0123456789';
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ?? 'test-refresh-secret-0123456789';
process.env.ACCESS_TOKEN_TTL = '15m';
