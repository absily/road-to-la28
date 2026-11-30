# ROAD TO LA28 — Decap CMS staging

Backup: backup-before-decap-20261130 (a05d010744fe372cac8a16315cc14abe4839ef04). Public site and existing admin unchanged.

Configuration template: config.yml (JSON syntax, valid YAML). OAuth is deliberately disabled until the real Worker URL is known. Do not publish secrets to GitHub. Use the proxy template referenced by Decap: https://github.com/sterlingwes/decap-proxy .

1. Create an isolated Cloudflare Worker, name la28-cms-auth. Obtain its workers.dev origin; do not change DNS.
2. Create GitHub OAuth App at https://github.com/settings/applications/new with Homepage URL equal to the Worker origin and callback URL equal to that origin + /callback.
3. Deploy the referenced OAuth proxy, configure its documented secret variables in Cloudflare, and restrict allowed CMS origin and scope as supported. A public repository only needs public_repo scope. OAuth access may encompass other public repositories accessible to the signed-in user.
4. Set backend.base_url to actual worker origin and enable Decap script only after reviewing OAuth origin/state handling. Test on a separate branch before enabling production writes.
5. Initial config covers object-root files public-content.json and ads.json. Root-array files sports.json and dates.json and heterogeneous regulations need schema-preserving adapters, not blind Decap rewrites. Do not migrate until round-trip tests pass. Test images and links against the public site's actual renderer before publishing.

Docs: https://decapcms.org/docs/backends-overview/ ; https://developers.cloudflare.com/workers/configuration/secrets/ .
