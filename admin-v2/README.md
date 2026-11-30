# ROAD TO LA28 — staging

Changes restricted to cms-test. Keep main, admin, and backup-before-decap-20261130 unchanged until end-to-end login, save, media, and publish tests pass.

- Decap uses the existing Cloudflare Worker and GitHub OAuth app; no secrets are checked in.
- Sports and main calendar use object wrappers to fit Decap file collections. The site renderer accepts both original and wrapped formats. All original data is preserved.
- Regulations remain in original files; structured fields are edited with validated JSON to avoid silent loss of heterogeneous tables and values.
- Uploaded images use assets/uploads and the project Pages path; ad rendering accepts HTTPS and the same site's uploads.
- Test the branch in a staging preview, verify every collection opens and round-trips unchanged data, then test a draft, media upload, and publication to cms-test. Audit diffs before promotion. Do not publish test content to main.
- Rotate the exposed OAuth app secret in GitHub and save it as a Cloudflare Worker secret; verify the configured callback and Client ID. Do not paste secrets into code or chats.
