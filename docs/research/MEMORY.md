# RESEARCH MEMORY: fetal cardiac function

**The single source of truth for the user's research.** This file must be read **in full before every answer about the research**, and updated **in the same turn** whenever the user gives new information. The protocol is in [/CLAUDE.md](../../CLAUDE.md).

Last updated: 2026-12-12

---

## 1. Research identity

| Item | Value |
|---|---|
| Title | **Fetal Cardiac function in early FGR** (verbatim title and abstract: [00-title-and-abstract.md](00-title-and-abstract.md)) |
| Source | Sent to the user by **"FMB"** (identity not confirmed) |
| Topic area | Fetal cardiac function in early-onset fetal growth restriction |
| Type of study / design | **Literature review** ("This review aims to evaluate current literature…"). Narrative vs systematic: **not confirmed** |
| Population | Fetuses with **early-onset FGR (< 32 weeks)**, mostly from placental insufficiency |
| Hypothesis | Cardiac dysfunction **may precede Doppler deterioration**. **MPI** and **speckle tracking** may detect subclinical impairment earlier |
| Aim / outcome | Evaluate fetal cardiac functional changes in early FGR and their role in **predicting adverse perinatal outcomes** |
| Explanation for the user | [01-research-brief.md](01-research-brief.md): requirements, concepts, data-extraction sheet, steps, outline, references to verify |
| Supervisor / institution / deadline / word limit | _Unknown: ask_ |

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
| T | 2026-12-12 | [00-title-and-abstract.md](00-title-and-abstract.md) | Research title and abstract, verbatim (from FMB) | Complete |
| B | 2026-12-12 | [01-research-brief.md](01-research-brief.md) | Claude's explanation of the research requirements | Draft v1. References still to verify |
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
- **Research link:** early FGR causes afterload and hypoxia, which leads to remodeling (globular heart) and diastolic/longitudinal dysfunction first. That makes MPI (IRT), MAPSE/TAPSE, TDI and longitudinal strain the candidate "early" markers ahead of DV and UA changes. Early FGR definition: Delphi consensus (Gordijn 2016, verify).
- Transcript corrections: N mode = **M-mode**; S-stick/4D stick = **STIC**; Tay = **Tei**; "millimeters" of blood = **mL**. **SF ≠ EF** (different scales).

## 5. Decisions made

| Date | Decision |
|---|---|
| 2026-12-12 | Research memory lives in `docs/research/` in the repository (branch `claude/fetal-cardiac-function-techniques-1ip9k4`). `CLAUDE.md` makes every session read it. |
| 2026-12-12 | Lectures are saved verbatim, with a separate corrected-notes file. |
| 2026-12-12 | The app feature (fetal cardiac-function record) is **on hold**. It is not to be built unless the user asks. |

## 6. Open questions / waiting for the user

- [x] Research title: received 2026-12-12
- [ ] Who is FMB? Narrative or systematic review? Meta-analysis? Word limit, format, citation style, deadline? Date range? Early-only or early vs late?
- [ ] Verify every reference in the brief §7 against the original papers before citing
- [ ] The rest of L1: myocardial motility, tissue Doppler, 2D speckle tracking, 4D STIC

## 7. Log (newest first)

| Date | What happened |
|---|---|
| 2026-12-12 | User sent the research title and abstract (from FMB). Saved verbatim. Wrote research brief v1 and explained it to the user in Arabic. |
| 2026-12-12 | User asked for a permanent memory system that is checked on every question. Created `CLAUDE.md` with the protocol and turned this file into the master memory. |
| 2026-12-12 | User asked to store everything, saying the title will come and is related to cardiac function. Saved the L1 transcript verbatim. |
| 2026-12-12 | User pasted lecture L1. Created the structured notes. |
