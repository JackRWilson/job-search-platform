# Pathway

A single-file app (`pathway.html`) for tracking job applications and the exact resume version sent to each one. There's no server, account or install.

## Use it
1. Open `pathway.html` in **Microsoft Edge or Google Chrome** and bookmark it.
2. Click **Choose your resume folder** and pick the folder that holds your resumes.
3. When the browser asks, choose **Allow on every visit** so the bookmark opens straight into the app.

Hosted copy: https://jackrwilson.github.io/job-search-platform/ (same file, served by GitHub Pages; data still stays in your folder).

## What it does
- **Applications**: list or board, search, status history, CSV export.
- **Job descriptions**: pasted postings are tidied automatically (spacing, bullets, headings; no words removed), with a Format button, an Expand reading view, and Settings → Format all job descriptions.
- **Type-ahead**: job title, company, location and source complete from what you've entered before (most used first). Tab, Enter or → keeps a suggestion; keep typing, Backspace or Esc to ignore it.
- **Default resume**: new applications start with the resume from your last application, or one you choose (Settings, or Make default on a resume's page). You can change it on each application.
- **Quick add**: paste a job link and Pathway fills in what the link itself shows (company, source, sometimes the title) for LinkedIn, Indeed, Handshake, Hiring Café, Workday, Greenhouse, Lever, iCIMS and company career sites. The page is never fetched.
- **No-response suggestions**: applications sitting at Applied for 30+ days (adjustable in Settings) can be moved to No response in one click.
- **Resumes**: every version kept; click a resume to see the applications sent with it and how they went, and open the exact copy sent from any application.
- **Insights**: heard-back and interview rates overall, by resume version, by source and by job type, plus applications per month.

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
