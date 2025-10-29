import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

const cwd = process.cwd();
const envCandidates = [path.resolve(cwd, '.env'), path.resolve(cwd, 'apps/server/.env')];
for (const pth of envCandidates) {
  if (fs.existsSync(pth)) {
    dotenv.config({ path: pth });
    break;
  }
}

const databaseUrl = process.env.DATABASE_URL ?? 'file:./dev.db';

function resolveDbFile(url) {
  const prefix = 'file:';
  if (!url.startsWith(prefix)) return './prisma/dev.db';
  const p = url.slice(prefix.length);
  if (p.startsWith('./') || p.startsWith('../')) {
    const baseDir = fs.existsSync(path.resolve(cwd, 'prisma'))
      ? path.resolve(cwd, 'prisma')
      : path.resolve(cwd, 'apps/server/prisma');
    return path.resolve(baseDir, p.replace(/^\.\/?/, '').replace(/^\.\.\//, ''));
  }
  return p;
}

async function main() {
  const dbFile = resolveDbFile(databaseUrl);
  const backupsDir = path.resolve(cwd, 'apps/server/backups');
  if (!fs.existsSync(backupsDir)) fs.mkdirSync(backupsDir, { recursive: true });
  if (!fs.existsSync(dbFile)) {
    console.error(`SQLite file not found at: ${dbFile}`);
    console.error('Create it first by running:');
    console.error('  npm --workspace apps/server run prisma:generate');
    console.error('  npm --workspace apps/server run db:migrate');
    process.exit(1);
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const target = path.join(backupsDir, `backup-${stamp}.db`);
  await fs.promises.copyFile(dbFile, target);
  console.log(`Backup created: ${target}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


