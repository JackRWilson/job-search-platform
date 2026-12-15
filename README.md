# Job Tracker

A single-file app (`job-tracker.html`) for tracking job applications and the exact resume version sent to each one. There's no server, account or install.

## Use it
1. Open `job-tracker.html` in **Microsoft Edge or Google Chrome** and bookmark it.
2. Click **Choose your resume folder** and pick the folder that holds your resumes.
3. When the browser asks, choose **Allow on every visit** so the bookmark opens straight into the app.

## Where data lives
Everything is saved in a `_job-tracker` folder inside your resume folder:

| Path | What it is |
|---|---|
| `_job-tracker/data.json` | applications and resume version records |
| `_job-tracker/versions/` | an exact copy of every resume version (named by content hash) |
| `_job-tracker/backups/` | one copy of `data.json` per day, last 14 days |

Resume files are only read, never changed. When a resume changes, the next sync stores it as a new version, and applications keep pointing at the version you actually sent.

## Shortcuts
`N` new application · `/` search · `Ctrl+Enter` save · `Esc` close

## History
- `archive/nextjs-app`: earlier Next.js + Supabase version
- `archive/ats-listings`: job-listing ETL experiment (Greenhouse/Lever/Ashby)
