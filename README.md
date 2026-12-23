# svroot releases

Official downloads for svroot apps. Source code is not kept here.

**Downloads:** open [Releases](https://github.com/root-Shubh/svroot-releases/releases), or your app's page under [`apps/`](apps/).

## Rules

**Hard rule: a release holds only final compiled installers, and user guides or brochures. No source
code in any form**, including readable scripts inside an installer.

1. **Final builds only.** No debug, test, beta or release-candidate builds, and no pre-releases.
2. **The owner approves every publish.**
3. **Binaries go on a GitHub Release, never into git.**
4. **One release per app per version.** Tag `<app>-v<MAJOR.MINOR.PATCH>`, for example `flatleaf-v1.0.0`.
5. **File names:** `<app>-<version>-<platform>[-<arch>].<ext>`, for example `myapp-1.2.0-windows-x64.exe`.
   - platform: `windows`, `macos`, `linux`, `android`, `vscode`, `chrome`, `firefox`
   - arch (optional): `x64`, `arm64`, `universal`
   A user guide or brochure may be attached as `<app>-<version>-user-guide.pdf` or `-brochure.pdf`.
6. **No other files.** GitHub shows a SHA-256 digest beside each file, so no checksum file is added.
7. **Never replace a published file.** Fix it in a new version.
8. **No secrets or extras:** no `.env` files, keys, source maps, mapping files or debug symbols.
9. **Do not link to `/releases/latest`.** This repo holds several apps, so it points to whichever released last. Link the tag.

## Layout

```
apps/<app>/README.md     what the app is, current download, version history
scripts/check-release.mjs checks tag and file names
.github/workflows/       runs the check on a published release, started by hand
```

`<app>` is lowercase letters, digits and hyphens, and is the same in the folder, tag and file names.
Add a folder with the app's first release.

## Publishing

1. Build the final version from the app's own repo and test that exact file. Unpack it and confirm the
   app's code is compiled or minified, with no source files or source maps. For private apps, stop and
   tell the owner what can still be read.
2. Get the owner's approval.
3. Run `node scripts/check-release.mjs <folder> <tag> false` on the files. It must print `Release OK`.
4. Create a **draft** release, upload the files, then publish. Set its target to the
   `release-tags` branch, which holds only a short note, so GitHub's "Source code" archives contain no code.
5. Update `apps/<app>/README.md` by pull request.
6. Run the **Check release** action with the tag. If it fails, tell the owner.

GitHub always shows "Source code" links on a release; they cannot be removed.
