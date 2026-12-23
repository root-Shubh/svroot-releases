// Checks a release's tag, file names and SHA256SUMS.txt against the README rules.
// Usage: node check-release.mjs <folder with downloaded assets> <tag> <prerelease: true|false>
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SUMS = 'SHA256SUMS.txt';

function check(folder, tag, prerelease) {
  const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)-v(\d+\.\d+\.\d+)$/.exec(tag);
  if (!match) return [`tag '${tag}' is not <app>-v<MAJOR.MINOR.PATCH>`];
  const [, app, version] = match;
  const name = new RegExp(
    `^${app}-${version.replaceAll('.', '\\.')}` +
      '-(windows|macos|linux|android|vscode|chrome|firefox)(-(x64|arm64|universal))?' +
      '\\.(exe|msi|zip|dmg|pkg|AppImage|deb|rpm|tar\\.gz|apk|vsix|xpi)$',
  );
  const doc = new RegExp(`^${app}-${version.replaceAll('.', '\\.')}-(user-guide|brochure)\\.pdf// Checks a release's tag, file names and SHA256SUMS.txt against the README rules.
// Usage: node check-release.mjs <folder with downloaded assets> <tag> <prerelease: true|false>
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SUMS = 'SHA256SUMS.txt';

function check(folder, tag, prerelease) {
  const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)-v(\d+\.\d+\.\d+)$/.exec(tag);
  if (!match) return [`tag '${tag}' is not <app>-v<MAJOR.MINOR.PATCH>`];
  const [, app, version] = match;
  const name = new RegExp(
    `^${app}-${version.replaceAll('.', '\\.')}` +
      '-(windows|macos|linux|android|vscode|chrome|firefox)(-(x64|arm64|universal))?' +
      '\\.(exe|msi|zip|dmg|pkg|AppImage|deb|rpm|tar\\.gz|apk|vsix|xpi)$',
  );
);
  const errors = prerelease ? ['pre-releases are not allowed'] : [];
  const all = readdirSync(folder);
  const files = all.filter((f) => f !== SUMS);
  if (!files.some((f) => name.test(f))) errors.push('no build files attached');
  errors.push(...files.filter((f) => !name.test(f) && !doc.test(f)).map((f) => `bad file name: ${f}`));
  if (!all.includes(SUMS)) return [...errors, `${SUMS} is missing`];
  const sums = new Map(
    readFileSync(join(folder, SUMS), 'utf8')
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .map((line) => /^([0-9a-fA-F]{64})\s+\*?(.+?)\s*$/.exec(line))
      .filter(Boolean)
      .map((m) => [m[2], m[1].toLowerCase()]),
  );
  for (const file of files) {
    const hash = createHash('sha256').update(readFileSync(join(folder, file))).digest('hex');
    if (sums.get(file) !== hash) errors.push(`checksum missing or wrong: ${file}`);
  }
  return errors;
}

const [folder, tag, prerelease] = process.argv.slice(2);
const problems = check(folder, tag, prerelease === 'true');
console.log(problems.join('\n') || 'Release OK');
process.exit(problems.length ? 1 : 0);
