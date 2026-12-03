const { spawnSync } = require('node:child_process');
const { readdirSync, statSync } = require('node:fs');
const { join } = require('node:path');

const folders = readdirSync(__dirname, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name)
  .sort((left, right) => left.localeCompare(right, 'en', { numeric: true }));

for (const folder of folders) {
  const cwd = join(__dirname, folder);
  if (!statSync(join(cwd, 'init.ts'), { throwIfNoEntry: false })?.isFile()) continue;

  console.log(`==== Running ${folder}/init.ts ====`);

  const result = spawnSync(process.execPath, ['--import', 'tsx', 'init.ts'], { cwd, stdio: 'inherit' });
  if (result.error) console.error(result.error);
  if (result.status !== 0) process.exitCode = 1;
}