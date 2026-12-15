# Pathway

A single-file app (`pathway.html`) for tracking job applications and the exact resume version sent to each one. There's no server, account or install.

## Use it
1. Open `pathway.html` in **Microsoft Edge or Google Chrome** and bookmark it.
2. Click **Choose your resume folder** and pick the folder that holds your resumes.
3. When the browser asks, choose **Allow on every visit** so the bookmark opens straight into the app.

## Where data lives
Everything is saved in a `_pathway` folder inside your resume folder:

| Path | What it is |
|---|---|
| `_pathway/data.json` | applications and resume version records |
| `_pathway/versions/` | an exact copy of every resume version (named by content hash) |
| `_pathway/backups/` | one copy of `data.json` per day, last 14 days |

Nothing is stored in the browser except which folder you picked, so clearing cookies or site data can't lose applications; at worst you pick the folder again. For an extra copy outside OneDrive, use **Settings → Download a backup**, and **Restore from a backup…** to bring one back (your current data is saved first).

Resume files are only read, never changed. When a resume changes, the next sync stores it as a new version, and applications keep pointing at the version you actually sent.

## Shortcuts
`N` new application · `/` search · `Ctrl+Enter` save · `Esc` close

## History
- `archive/nextjs-app`: earlier Next.js + Supabase version
- `archive/ats-listings`: job-listing ETL experiment (Greenhouse/Lever/Ashby)
