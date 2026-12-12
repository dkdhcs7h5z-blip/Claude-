# RESEARCH MEMORY: fetal cardiac function

**The single source of truth for the user's research.** This file must be read **in full before every answer about the research**, and updated **in the same turn** whenever the user gives new information. The protocol is in [/CLAUDE.md](../../CLAUDE.md).

Last updated: 2026-12-12

---

## 1. Research identity

| Item | Value |
|---|---|
| Title | _Not given yet. The user will send it._ |
| Topic area | Fetal cardiac function |
| Type of study / design | _Unknown_ |
| Population | _Unknown_ |
| Primary outcome | _Unknown_ |
| Supervisor / institution / deadline | _Unknown_ |

## 2. What the user wants from Claude (their words, 2026-12-12)

1. Store everything. **"Every word, don't forget it."** Lectures and material are saved verbatim.
2. When the title is given: **explain the research** and its **requirements**, the **observations/measurements** and the **information needed**, **simply**, so the user understands what the research requires.
3. **Help the user do the research** afterwards.
4. Keep **one proper system**: check this memory every time the user asks anything, so no information is missed.
5. Language: the user writes in Libyan Arabic and English. Reply in the language the user used. Keep medical terms in English.

## 3. Material received (index)

| # | Date | File | What it is | Status |
|---|---|---|---|---|
| L1 | 2026-12-12 | [lecture-01-fetal-cardiac-function-transcript.md](lecture-01-fetal-cardiac-function-transcript.md) | Verbatim lecture: techniques to measure fetal cardiac function | **Incomplete**: stops at "myocardial motility" |
| L1-notes | 2026-12-12 | [../FETAL_CARDIAC_FUNCTION.md](../FETAL_CARDIAC_FUNCTION.md) | Structured, corrected notes of L1 | Complete for the part received |

## 4. Key facts learned so far (quick reference)

From L1. Details and formulas are in the notes file.

- The heart's job is to **fill (diastole)** and **eject (systole)**. Relaxation matters as much as contraction.
- Response to an insult (infection, hypoxia, pressure or volume overload): **adaptation → chronic adaptation → subclinical dysfunction → clinical failure (hydrops, death)**.
- **Diastolic** parameters fail **before** systolic ones. **Longitudinal** function fails **before** radial, because the subendocardial longitudinal fibres are farthest from the coronaries. **Rotation** cannot yet be measured reliably in the fetus.
- Techniques: **M-mode, conventional Doppler, STIC**, plus the advanced techniques **tissue Doppler, 2D speckle tracking and 4D STIC**.
- Parameters, from late to earlier:

| Parameter | Phase | Timing |
|---|---|---|
| EF / SF (M-mode) | Systolic | Late; angle-dependent |
| Cardiac output (Doppler VTI × area × FHR, or STIC) | Systolic | Late; variable |
| Ductus venosus a-wave | Diastolic | Late; reversed a-wave in FGR ≈ days to death |
| E/A ratio | Diastolic | Hard to interpret (pseudonormalisation); largely abandoned |
| MPI (Tei) = (ICT + IRT) / ET | Global | **Earliest** of these; cannot separate systolic from diastolic; depends on settings |

- Next topic in the lecture: **myocardial motility**, measuring the muscle directly instead of the blood.
- Transcript corrections: N mode = **M-mode**; S-stick/4D stick = **STIC**; Tay = **Tei**; "millimeters" of blood = **mL**. **SF ≠ EF** (different scales).

## 5. Decisions made

| Date | Decision |
|---|---|
| 2026-12-12 | Research memory lives in `docs/research/` in the repository (branch `claude/fetal-cardiac-function-techniques-1ip9k4`). `CLAUDE.md` makes every session read it. |
| 2026-12-12 | Lectures are saved verbatim, with a separate corrected-notes file. |
| 2026-12-12 | The app feature (fetal cardiac-function record) is **on hold**. It is not to be built unless the user asks. |

## 6. Open questions / waiting for the user

- [ ] **Research title** (the main item awaited)
- [ ] The rest of L1: myocardial motility, tissue Doppler, 2D speckle tracking, 4D STIC
- [ ] Study design, population, supervisor requirements and deadline: ask after the title arrives

## 7. Log (newest first)

| Date | What happened |
|---|---|
| 2026-12-12 | User asked for a permanent memory system that is checked on every question. Created `CLAUDE.md` with the protocol and turned this file into the master memory. |
| 2026-12-12 | User asked to store everything, saying the title will come and is related to cardiac function. Saved the L1 transcript verbatim. |
| 2026-12-12 | User pasted lecture L1. Created the structured notes. |
