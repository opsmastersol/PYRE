# PYRE — Solana Casino

## Deploy to Vercel (easiest path)

### Option A: GitHub + Vercel (recommended)

1. Create a new GitHub repo at https://github.com/new (any name, e.g. `pyre`)
2. Click "uploading an existing file" on the new repo page
3. Drag **all files from this folder** (including the `src` subfolder) into the upload area
4. Commit
5. Go to https://vercel.com/new and import the repo
6. Leave all settings at defaults — Vercel auto-detects Vite
7. Click **Deploy**

You'll have a live URL in ~60 seconds. Every future push auto-redeploys.

### Option B: Vercel CLI (no GitHub needed)

Requires Node.js installed (https://nodejs.org).

```bash
cd pyre-app
npm install
npx vercel
```

Follow the prompts. First run asks you to log in (email link). Second run just deploys.

## Run locally first (optional)

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
```

Outputs static files to `dist/` — drop that folder on https://app.netlify.com/drop for a free host without any account.

## Notes

- Tailwind is loaded via CDN in `index.html` (no config files needed)
- Wallet connect is currently simulated. To wire up real Solana wallets, install `@solana/wallet-adapter-react` and replace the connect logic in `src/App.jsx`
