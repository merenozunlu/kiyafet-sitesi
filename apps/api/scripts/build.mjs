import { execSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const here = path.dirname(fileURLToPath(import.meta.url));
const apiRoot = path.resolve(here, '..');

dotenv.config({ path: path.resolve(apiRoot, '../../.env') });
dotenv.config({ path: path.resolve(apiRoot, '.env') });

const env = {
  ...process.env,
  DATABASE_URL: process.env.DATABASE_URL || 'file:./dev.db',
};

const run = (cmd) => execSync(cmd, { cwd: apiRoot, stdio: 'inherit', env });

run('npx prisma generate --schema=prisma/schema.prisma');
run('npx prisma db push --schema=prisma/schema.prisma');
run('npx tsc --noEmit -p tsconfig.json');
