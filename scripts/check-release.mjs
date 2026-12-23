// Checks a release's tag and file names against the README rules.
// Usage: node check-release.mjs <folder with downloaded assets> <tag> <prerelease: true|false>
import { readdirSync } from 'node:fs';

function check(folder, tag, prerelease) {
  const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)-v(\d+\.\d+\.\d+)$/.exec(tag);
  if (!match) return [`tag '${tag}' is not <app>-v<MAJOR.MINOR.PATCH>`];
  const [, app, version] = match;
  const name = new RegExp(
    `^${app}-${version.replaceAll('.', '\\.')}` +
      '-(windows|macos|linux|android|vscode|chrome|firefox)(-(x64|arm64|universal))?' +
      '\\.(exe|msi|zip|dmg|pkg|AppImage|deb|rpm|tar\\.gz|apk|vsix|xpi)$',
  );
  const doc = new RegExp(`^${app}-${version.replaceAll('.', '\\.')}-(user-guide|brochure)\\.pdf$`);
  const errors = prerelease ? ['pre-releases are not allowed'] : [];
  const files = readdirSync(folder);
  if (!files.some((f) => name.test(f))) errors.push('no build files attached');
  errors.push(...files.filter((f) => !name.test(f) && !doc.test(f)).map((f) => `bad file name: ${f}`));
  return errors;
}

const [folder, tag, prerelease] = process.argv.slice(2);
const problems = check(folder, tag, prerelease === 'true');
console.log(problems.join('\n') || 'Release OK');
process.exit(problems.length ? 1 : 0);
