# svroot releases

Official downloads for svroot apps. Source code is not kept here.

**Downloads:** open [Releases](https://github.com/root-Shubh/svroot-releases/releases), or your app's page under [`apps/`](apps/).

Check a download against `SHA256SUMS.txt` in the same release:
`Get-FileHash <file>` (Windows) or `shasum -a 256 <file>` (macOS, Linux).

## Rules

1. **Final builds only.** No debug, test, beta or release-candidate builds, and no pre-releases.
2. **The owner approves every publish.**
3. **Binaries go on a GitHub Release, never into git.**
4. **One release per app per version.** Tag `<app>-v<MAJOR.MINOR.PATCH>`, for example `flatleaf-v1.0.0`.
5. **File names:** `<app>-<version>-<platform>[-<arch>].<ext>`, for example `myapp-1.2.0-windows-x64.exe`.
   - platform: `windows`, `macos`, `linux`, `android`, `vscode`, `chrome`, `firefox`
   - arch (optional): `x64`, `arm64`, `universal`
   A user guide or brochure may be attached as `<app>-<version>-user-guide.pdf` or `-brochure.pdf`.
6. **Every release has `SHA256SUMS.txt`** covering every file.
7. **Never replace a published file.** Fix it in a new version.
8. **No secrets or extras:** no `.env` files, keys, source maps, mapping files or debug symbols.
9. **Do not link to `/releases/latest`.** This repo holds several apps, so it points to whichever released last. Link the tag.

## Layout

```
apps/<app>/README.md     what the app is, current download, version history
scripts/check-release.mjs checks tag, file names and checksum list
.github/workflows/       runs the check when a release is published
```

`<app>` is lowercase letters, digits and hyphens, and is the same in the folder, tag and file names.
Add a folder with the app's first release.

## Publishing

1. Build the final version from the app's own repo and test that exact file.
2. Get the owner's approval.
3. Create a **draft** release with the tag, upload the files and `SHA256SUMS.txt`, then publish.
4. Update `apps/<app>/README.md` by pull request.
5. Confirm the **Check release** run passed. If it failed, tell the owner.

GitHub adds "Source code" archives to each release. They hold only this repo's files.
