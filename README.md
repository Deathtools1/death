# Death

Dark portfolio for Death, styled after aaryn.lat, with Home, Projects, Stack, and More.

## Links

- Discord Service: https://discord.gg/rPUZ6f5CC
- Discord Bot: https://discord.gg/qe6n6uTMy
- Website: https://bloxify.services
- TikTok: https://www.tiktok.com/@death.codes
- Email: bloxifyservices.noreply@gmail.com

## Admin

Open `/url/admin` and enter `death2026` to add, edit, archive, or delete projects.

On the live Vercel site, those saves go into Blob storage. Everyone who opens `/projects` sees the same list. You do not need to update GitHub after each project.

## One-time Blob setup

1. Push this project to GitHub and wait for Vercel to deploy it.
2. Open the Vercel project → **Storage** → **Create Storage** → **Blob**.
3. Set access to **Private**, name the store, and check **Add a read-write token env var to this connection**.
4. Create the store so it connects to this project.
5. Confirm `BLOB_READ_WRITE_TOKEN` is set in the Vercel project environment variables.
6. Redeploy once.

Locally, put the same token in `.env.local` as `BLOB_READ_WRITE_TOKEN=...`. Do not commit that file.

Then use `https://YOUR-SITE.vercel.app/url/admin`. After you add a project, refresh `/projects` on any device.

## Run

```bash
npm install
npm run dev
```
