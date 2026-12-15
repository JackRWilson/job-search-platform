## Rules & Token-Saving Guardrails
- **Scope:** Only read files directly relevant to the task. Avoid full-repo searches unless explicitly asked.
- **Output:** Keep responses concise. Output only changed code blocks or diffs rather than entire files.
- **Testing:** Run targeted single-file tests instead of the full test suite unless verifying a release.
- **Logs:** Pipe verbose test or build outputs through `tail -n 30` or `grep` to avoid flooding context.

## Project
- The whole app is `job-tracker.html`: vanilla HTML/CSS/JS, no build step, no dependencies, no CDN. Keep it that way.
- Runs from `file://` in Edge/Chrome. Persistence is the File System Access API: the user picks their resume folder and the app writes `_job-tracker/` inside it (data.json, versions/, backups/). The folder handle is remembered in IndexedDB.
- No paid APIs or AI calls; it's for personal use with no hosting.
- Never write to the user's resume files; only read them. Resume versions are never deleted.
- Test changes with a headless-Edge (puppeteer-core) script that uses OPFS as the folder, via `window.JobTracker.openFolder(handle)`.
- Older versions: branches `archive/nextjs-app` (Next.js + Supabase) and `archive/ats-listings` (listings ETL).
