# PHIVOLCS minute watch

1. Extract the ZIP on your phone. In a new GitHub repository upload worker.mjs and wrangler.jsonc at the root. Create public/index.html by uploading index.html inside the public folder. If your phone cannot upload folders, use Add file → Create new file, name it public/.keep, commit, then open public and upload index.html.
2. In Cloudflare Workers & Pages choose Create application and connect your GitHub repository as a Worker. Leave the build command empty and use npx wrangler deploy for deployment. The configuration creates a SQLite Durable Object and a one-minute Cron Trigger.
3. Open the workers.dev address. Allow up to 15 minutes for trigger propagation. Check /feed on the same domain for the latest raw bulletin. If it keeps saying Waiting for initial check, inspect Worker logs for upstream fetch or format failures.
4. The dashboard displays the last successful retrieval time in Philippine time. A delayed check is flagged after 150 seconds. The browser polls once per minute and on return to the tab. This is an unofficial display. Publication delays and service outages are possible. Use https://earthquake.phivolcs.dost.gov.ph/ for official information.

GitHub stores the project. Cloudflare hosts the page and scheduled task. No PHP, GitHub Pages or GitHub Actions required. No push alerts are included. To stop polling remove the cron entry (set crons to []) and redeploy.
