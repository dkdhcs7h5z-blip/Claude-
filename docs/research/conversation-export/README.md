# Moving this work into a Claude Project

Claude can't move a chat into a Project by itself. These files let you rebuild everything there:

| Step | What to do | File |
|---|---|---|
| 1 | On claude.ai, create a new **Project** (e.g. "FMB – Fetal cardiac function in early FGR") | — |
| 2 | Paste this into **Project instructions** | [PROJECT-INSTRUCTIONS.md](PROJECT-INSTRUCTIONS.md) |
| 3 | Upload to **Project knowledge** | [knowledge-1-memory-notes-search.md](knowledge-1-memory-notes-search.md) (memory, plan, notes, search, extraction) |
| 4 | Upload to **Project knowledge** | [knowledge-2-lectures-verbatim.md](knowledge-2-lectures-verbatim.md) (all lectures word for word) |
| 5 | Upload to **Project knowledge** | [conversation-full.md](conversation-full.md) (the whole conversation: every message of yours verbatim, and my replies) |
| 6 (optional) | Upload images and visuals you want available | `../visuals/` (HTML, MP4, real images) |
| 7 (optional) | Upload the free full texts if you want them read there | `../fulltext/` (17 XML files) |

Notes:
- The Project can read these files but can't change them. When something new is added there, update `MEMORY.md` (or ask this Claude Code session to do it), then re-upload.
- This repository stays the master copy (branch `claude/fetal-cardiac-function-techniques-1ip9k4`).
