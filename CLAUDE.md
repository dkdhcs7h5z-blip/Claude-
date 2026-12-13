# Instructions for Claude

## Research memory protocol (applies to every turn)

The user is doing a research project on **fetal cardiac function**. Its memory is in **`docs/research/MEMORY.md`**.

1. **Before answering anything the user asks**, read `docs/research/MEMORY.md` in full, plus whatever files it points to that are relevant. Do this even for questions that look unrelated, so nothing is missed.
2. **When the user gives new information** (a title, a lecture, a requirement, a deadline, a preference, a correction), save it **in the same turn**:
   - lectures and pasted material go **verbatim** into a new file in `docs/research/`, never summarised in place of the original;
   - then update `MEMORY.md`: the index (§3), key facts (§4), decisions (§5), open questions (§6) and a log line (§7), with the date.
3. **Never drop or rewrite the user's words.** Corrections go in separate notes, and the original stays.
4. Commit and push memory changes to the working branch so they persist across sessions.
5. **Unfinished tasks (user's rule):** work on **one task at a time** and don't move to the next until the current one is finished. In **every** reply, remind the user what is still unfinished (MEMORY.md §0). A task is closed **only** when the user writes «إنهاء» or «أنهيته». Never close one on your own.
6. Answer in the language the user wrote in (Libyan Arabic or English), keeping medical terms in English. When the research title arrives, explain the research, its requirements, the measurements and the data to collect, simply and step by step.

## The codebase

This repository is also a women's-health EMR app (React + TypeScript + Supabase). See `README.md` and `docs/`. The research memory does not change how the app is built. Don't build research-related app features unless the user asks.
