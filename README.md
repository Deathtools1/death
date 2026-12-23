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

On your computer, admin saves into `data/projects.json`.

On Vercel, the live site can **read** that file, but it cannot **write** it. After you add projects locally, replace `data/projects.json` on GitHub. Vercel then redeploys and Projects shows them.

## GitHub and Vercel

1. Put this project on GitHub. Do not upload `node_modules` or `dist`.
2. In Vercel, import that GitHub repo. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
3. After a local admin change, commit and push `data/projects.json`.
4. Wait for the Vercel deployment to finish, then hard-refresh `/projects`.

If Projects is still empty, open `https://YOUR-SITE.vercel.app/api/projects`. It should return the same JSON as `data/projects.json`.

## Run

```bash
npm install
npm run dev
```
