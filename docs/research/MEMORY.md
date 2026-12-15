# RESEARCH MEMORY: fetal cardiac function

**The single source of truth for the user's research.** This file must be read **in full before every answer about the research**, and updated **in the same turn** whenever the user gives new information. The protocol is in [/CLAUDE.md](../../CLAUDE.md).

Last updated: 2026-12-13

---

## 0. UNFINISHED TASKS: remind the user at the start or end of EVERY conversation

Rule (user, 2026-12-13): «ما عادش ننتقلوا لمهمة إلا لما نكملوا المهمة الأولى… أي حاجة ما انتهيتش تسأليني في كل محادثة، ما زال عندك كذا وكذا ما أنهيتيهش، وأقعدي كري الطلب لعند لما نكتب إنهاء أو أنهيته.»
- Work on **one task at a time**. Do not start the next one until the current one is finished.
- In **every** reply, remind the user of the unfinished tasks.
- A task is closed **only** when the user writes **«إنهاء»** or **«أنهيته»** (or clearly says it is finished). Claude never closes a task alone.

| # | Task | Status |
|---|---|---|
| 1A | **(Paused 2026-12-14 at the user's request, after point n; only point o is left)** **Understand lecture L1, Cardiac function (Crispi), point by point.** The user chose this order on 2026-12-13: «نمشوا لمحاضرة cardiac function و بعد نحلوها ترجعوا ل Fgr». Sub-points: a) what the heart does (diastole/systole); b) insult → adaptation → failure, diastole first; c) the 3 movements, longitudinal first; d) techniques list; e) EF/SF by M-mode; f) cardiac output; g) DV; h) E/A; i) MPI; j) myocardial motility; k) MAPSE/TAPSE; l) tissue Doppler (s′ e′ a′); m) strain / strain rate and 2D speckle tracking; n) limitations of applying adult techniques to the fetus; o) conclusions (part 3). Point a done (the user moved on with «Point 2», 2026-12-13). Point b done (the user moved on with «C»). Point c done (the user moved on with «D»). Point d done (the user moved on with «E»). Point e done (the user moved on with «F»). Point f done (the user moved on with «G»). Point g done (the user moved on with «H»). Point h done (the user moved on with «I»). Point i done (MPI, plus modified MPI, animation, video, real images; the user moved on with «J», 2026-12-14). Point j done (the user moved on with «K»). Point k done (the user moved on with «L»). Point l done (the user moved on with «M»). Point m done (the user moved on with «N»). **Point n (adult techniques → fetal limitations) explained 2026-12-14, not yet confirmed.** Resume with point o (conclusions) | Paused |
| 1B | Learning plan, basics ([03](03-learning-plan-and-glossary.md)): point 1 (FGR) explained, **paused** at the user's request; resume after 1A. Not closed | Paused |
| 2 | FMB Research Methods lecture: receive it, transcribe it, save it verbatim, make notes. **Now CURRENT (user, 2026-12-14): «خلينا توا نسمعوا محاضرة طرق البحت و شن يبوا. سجليها و متابعتي و لا سوال لعند نكمل»: record it, follow along, no questions until the user finishes sending it**. Clarified: «إلا التدبيرات تقدري تبعتيهم» … «التذكيرات»: **the unfinished-tasks reminders are still sent** (only questions are stopped). Study-design lecture saved (L2); its explanation (a–h) deferred by the user. Three lectures saved and analysed (L2, L3, L4) and roadmap 09 made. Waiting in case there are more lectures; point-by-point explanation deferred | Waiting (not closed) |
| 3 | Annex 2 (cover template) from the tutor or virtual campus | Waiting for the user |
| 4 | Tutor's name, plus questions for the tutor (systematic-style review with PRISMA? meta-analysis? date range? early only?) | Waiting for the user |
| 5 | Lecture L1: **complete** (parts 1, 2, 2b, 3; 2026-12-12/13). The gap is filled. Still wanted: **Module 5 L4** (Crispi, "Study of Fetal Cardiac Function: Indications and Considerations", the "next lesson" L1 refers to), Module 2 L5, L7, L9 | Waiting for the user |
| 6 | Hypothesis and objectives (final) | Not started. After task 1 |
| ▶ 7 | Search strategy, finding and screening papers, data-extraction table. **Started 2026-12-14 (user: «أبدا بحت»)**. Steps 1–4 done: search run (Europe PMC/MEDLINE, 2016–2026, English) → **343 records**; found 6 existing systematic reviews (incl. D'Amico 2026, Sirico 2026). Log: [search/search-log.md](search/search-log.md). Title/abstract screening done 2026-12-14 (user: «أبدا في الفرز»): **343 screened → 297 excluded → 46 for full text** (6 mention early-onset explicitly; 22 late-only kept as comparators). File: [search/screening-title-abstract.md](search/screening-title-abstract.md). Full text: 19/46 free in Europe PMC (downloaded to `fulltext/`), 27 need the library (list in [extraction/README.md](extraction/README.md)). **Reading one by one (user: «نعم»): No. 043 read → INCLUDE.** Next: No. 158 (modified MPI, early vs late). PubMed/Embase re-run by the user still pending | **CURRENT** |
| 8 | Verify every reference before citing | Not started |
| 9 | Write the sections (structured abstract ≤ 350 words, framework, methods, results, discussion, conclusions) | Not started |

Closed tasks (user wrote إنهاء/أنهيته): _none yet_

---

## 1. Research identity

| Item | Value |
|---|---|
| Title | **Fetal Cardiac function in early FGR** (verbatim title and abstract: [00-title-and-abstract.md](00-title-and-abstract.md)) |
| Source | **FMB = Fetal Medicine Barcelona.** Final project of the *Postgraduate Course in Maternal-Fetal Medicine, India 2026–2027* (with IL3, Universitat de Barcelona). Directors: Gratacós and Figueras. Official rules: [02-course-requirements.md](02-course-requirements.md) |
| Topic area | Fetal cardiac function in early-onset fetal growth restriction |
| Type of study / design | **Literature review** (guide: type 1, "Literature review on a current topic covered in the course"). Because the required structure has hypothesis, methods and results, write it as a **structured / systematic-style review with PRISMA** (Claude's recommendation; confirm with the tutor) |
| Population | Fetuses with **early-onset FGR (< 32 weeks)**, mostly from placental insufficiency |
| Hypothesis | Cardiac dysfunction **may precede Doppler deterioration**. **MPI** and **speckle tracking** may detect subclinical impairment earlier |
| Aim / outcome | Evaluate fetal cardiac functional changes in early FGR and their role in **predicting adverse perinatal outcomes** |
| Explanation for the user | [01-research-brief.md](01-research-brief.md): requirements, concepts, data-extraction sheet, steps, outline, references to verify |
| **Deadline** | **17 March 2027.** Corrections/resubmission 26 March 2027. −2/100 points per day late. One extension (≤ 30 days) for force majeure only |
| Format | Arial 12, 1.5 spacing, margins T2 B2 **L4** R2 cm, page numbers top right from the introduction, **Vancouver** references, abstract **≤ 350 words** structured (Intro / M&M / Results / Conclusions), theoretical framework **≤ 10 pages**, literature preferably from the **last 10 years** |
| Required sections | Cover (Annex 2) → contents → abstract → theoretical framework → hypothesis and objectives → materials and methods → results → discussion → conclusions → references → annexes |
| Tutor | Assigned by the Scientific Committee. **Name unknown: ask** |
| Plagiarism | Checked. Plagiarism = expulsion. Write everything in the user's own words |

## 2. What the user wants from Claude (their words, 2026-12-12)

1. Store everything. **"Every word, don't forget it."** Lectures and material are saved verbatim.
2. When the title is given: **explain the research** and its **requirements**, the **observations/measurements** and the **information needed**, **simply**, so the user understands what the research requires.
3. **Help the user do the research** afterwards.
4. Keep **one proper system**: check this memory every time the user asks anything, so no information is missed.
5. **Step by step, no distractions (2026-12-13):** «ما تشتتنيش، خلينا نمشي نقطة نقطة». First make the user understand the basics and terms (MPI, STIC, etc.) in depth, **one point at a time**, then move on to the research work. Plan and progress: [03-learning-plan-and-glossary.md](03-learning-plan-and-glossary.md).
6. **Likes visual explanations** (asked for the MPI «بالفيديو», 2026-12-13). Animated HTML explainers live in `docs/research/visuals/`.
7. Language: the user writes in Libyan Arabic and English. Reply in the language the user used. Keep medical terms in English.

## 3. Material received (index)

| # | Date | File | What it is | Status |
|---|---|---|---|---|
| L1 | 2026-12-12 | [lecture-01-fetal-cardiac-function-transcript.md](lecture-01-fetal-cardiac-function-transcript.md) | Verbatim lecture: FMB Module 5, Lecture 3, "Techniques for Measuring Cardiac Function" (Fátima Crispi) | **Incomplete**: stops at "myocardial motility" |
| T | 2026-12-12 | [00-title-and-abstract.md](00-title-and-abstract.md) | Research title and abstract, verbatim (from FMB) | Complete |
| B | 2026-12-12 | [01-research-brief.md](01-research-brief.md) | Claude's explanation of the research requirements | Draft v1. References still to verify |
| G | 2026-12-12 | [02-course-requirements.md](02-course-requirements.md) | Official final-project requirements from the FMB academic guide (format, structure, rubric, dates, relevant lectures) | Complete. **Annex 2 (cover) is missing from the PDF** |
| P | 2026-12-13 | [03-learning-plan-and-glossary.md](03-learning-plan-and-glossary.md) | Step-by-step learning plan (points 0–10) and the explanations given | In progress: points 0–1 done |
| L1-p2 | 2026-12-13 | [lecture-01-part2-fetal-cardiac-function-transcript.md](lecture-01-part2-fetal-cardiac-function-transcript.md) | Verbatim part 2 of L1: overlaps from E/A onward, plus new myocardial motility, MAPSE/TAPSE, TDI, strain/speckle tracking. Corrections table at the end | **Incomplete**: ends mid-sentence |
| L1-p3 | 2026-12-13 | [lecture-01-part3-fetal-cardiac-function-transcript.md](lecture-01-part3-fetal-cardiac-function-transcript.md) | Verbatim end of L1: limitations in the fetus, physiology by trimester, conclusions | Complete (lecture ends) |
| L1-p2b | 2026-12-13 | [lecture-01-part2b-gap-fetal-cardiac-function-transcript.md](lecture-01-part2b-gap-fetal-cardiac-function-transcript.md) | Verbatim gap fill between parts 2 and 3: the order of dysfunction (muscle → times → volume) | Complete. **L1 is now complete** |
| V1 | 2026-12-13 | [visuals/mpi-animation.html](visuals/mpi-animation.html) | Animated MPI explainer: valves, LV volume, pressure and a live Doppler trace with ICT/ET/IRT; healthy vs FGR (longer IRT) | Done |
| R1 | 2026-12-13 | [04-resources-real-images-videos.md](04-resources-real-images-videos.md) | Trusted sources with real ultrasound images and videos (MPI focus): pictorial review, PMC reviews, Fetal Heart Society guidance, Barcelona papers, ISUOG lecture | Found by search. **Pages not opened by Claude** (network blocks them) |
| S1 | 2026-12-14 | [05-mpi-consultant-summary.md](05-mpi-consultant-summary.md) | Professional English MPI summary at consultant level: definition, physiology, Mod-MPI technique and settings, interpretation by component, clinical uses, strengths and limitations, take-home messages, research use | Done. References marked (verify) |
| V2 | 2026-12-14 | [visuals/mpi-original-vs-modified.mp4](visuals/mpi-original-vs-modified.mp4) + [interactive .html](visuals/mpi-original-vs-modified.html) | **Video (~1:44, Arabic captions)**: original vs modified MPI. 3 observers on the same fetus (blurred wave edges vs valve clicks), a settings lab (wall filter, sweep, gain, angle, fetal movement), and the 8 practical steps | Done. Schematic, not real ultrasound |
| V3 | 2026-12-14 | [visuals/mpi-real-images.html](visuals/mpi-real-images.html) + [real-images/](visuals/real-images/SOURCE.md) | **Real fetal ultrasound images** (Rocha 2019, *Ultrasonography*, CC BY-NC): MPI on spectral Doppler (fig. 8) and on tissue Doppler (fig. 9), with Arabic reading guide. Figs. 1–7 saved for later points (EF, CO, TAPSE, E/A) | Done |
| V4 | 2026-12-14 | [visuals/myocardial-motility.mp4](visuals/myocardial-motility.mp4) + [interactive .html](visuals/myocardial-motility.html) | **Video (~1:06, Arabic captions)** for point j: annulus motion in a four-chamber view with 3 synced traces (M-mode MAPSE, TDI s′ e′ a′, strain), healthy vs FGR | Done. Schematic |
| E1 | 2026-12-14 | [06-evidence-why-speckle-tracking-is-difficult.md](06-evidence-why-speckle-tracking-is-difficult.md) | Evidence table: why fetal STE is difficult (frame rate ≥ 80 fps, angle dependence, feasibility 36% at 12–14 w, vendor/software differences, ROI, ICC variability, inconsistent data). Key FGR systematic review (EJOGRB 2020) + conflicting FetalHQ result | From search summaries. Read full texts before citing |
| I1 | 2026-12-14 | [07-innovation-idea-early-cardiac-marker.md](07-innovation-idea-early-cardiac-marker.md) | Claude's innovation idea (unvalidated): LALF-T, a load-adjusted longitudinal function trajectory (MAPSE/IRT′ ÷ UA PI MoM, serial slope, fetal-ECG timing, AI automation) with a study design to test it | Idea only. For the 'future directions' section |
| V5 | 2026-12-14 | [visuals/tapse-real-image.html](visuals/tapse-real-image.html) | Real fetal TAPSE M-mode image (Rocha 2019 fig. 4) with an Arabic reading guide | Done |
| V6 | 2026-12-14 | [visuals/tdi-real-image.html](visuals/tdi-real-image.html) | Real fetal TDI image (Rocha 2019 fig. 9: Sa/Ea/Aa, MPI′) with an Arabic reading guide | Done |
| V7 | 2026-12-14 | [visuals/strain-animation.html](visuals/strain-animation.html) | Animation: strain (2 points) vs TDI velocity (1 point); a tethering demo where velocity ≠ 0 but strain = 0 | Done |
| L2 | 2026-12-14 | [lecture-02-research-methods-study-design-transcript.md](lecture-02-research-methods-study-design-transcript.md) | Research Methods lecture, **study design** (verbatim, in parts). Part 1: observation → hypothesis → objective; case report, case series, start of case–control. Part 2: case–control (retrospective), cohort (exposure → outcome, e.g. IUGR → cardiac changes), observational = association not causality (coffee/smoking bias), experimental research, RCT (randomisation). Part 3: CPR history example, summary (do a literature review first, add something new, adapt to your setting and sample size). **Lecture complete** (probable gap between parts 2 and 3) | Saved |
| L3 | 2026-12-14 | [lecture-03-research-methods-draft-and-present-proposal-transcript.md](lecture-03-research-methods-draft-and-present-proposal-transcript.md) | Research Methods, **draft and present the proposal** (verbatim, in parts). Part 1: proposal scheme (title, abstract, background, hypotheses and objectives, methodology, analysis, time schedule); writing order (methods first, title and abstract last); background 2–3 pages; Zotero/Mendeley; Gantt; budget; be realistic; common mistakes (copying, inconsistency, poor English); start of presenting. Part 2: presenting (concise background/aim/method/expected results; 40% negative space; standard fonts; 1 minute per slide; don't read slides; practise with timing). **Lecture complete** | Saved |
| L4 | 2026-12-14 | [lecture-04-research-methods-critical-literature-review-transcript.md](lecture-04-research-methods-critical-literature-review-transcript.md) | Research Methods, **critical literature review** (key for our project type; verbatim, in parts). Part 1: critical appraisal = validity, results, relevance; research question (not too broad or narrow); databases (Embase, Medline/PubMed); keywords, Boolean operators, subject headings, limiters (language, date, article type); credibility (impact factor, peer review). Part 2: peer-review process; reading order (abstract → methods → results → intro/discussion); literature summary table (Excel: No./PDF, title, journal, year, author/group, type, outcome, methods, n, results, strengths, mark); PICO; checklists. **Lecture complete.** Applied to our project in [08](08-research-methods-expert-analysis.md) §E (draft PICO, PubMed string, table columns) | Saved |
| RM | 2026-12-14 | [09-research-roadmap-from-lectures.md](09-research-roadmap-from-lectures.md) | **Our research roadmap**: steps 0–16 from L2, L3 and L4, each with the lecture's words → what we do → the output in the final work → status | Done; follow it |
| S2 | 2026-12-14 | [search/search-log.md](search/search-log.md), [search/records-2026-12-14.csv](search/records-2026-12-14.csv) | First literature search: string, PRISMA numbers (561 → 343), existing systematic reviews and our gap | In progress |
| S3 | 2026-12-14 | [search/screening-title-abstract.md](search/screening-title-abstract.md) | Title/abstract screening: criteria, PRISMA numbers, exclusion reasons, 46 records for full text, late-onset comparators, SR/MA list | Done (single reviewer, needs a user spot-check) |
| X1 | 2026-12-14 | [extraction/](extraction/) | Full-text reading notes (one per paper) + extraction-table.csv; full-text availability list | In progress (1/46) |
| PX | 2026-12-15 | [conversation-export/](conversation-export/) | Pack to move the work into a Claude Project: instructions, 2 knowledge bundles, full conversation export | Done |
| V8 | 2026-12-15 | [visuals/prisma-flow-current.html](visuals/prisma-flow-current.html) | PRISMA flow diagram with our current numbers (561 → 343 → 46 → 1) | Update as we go |
| EF | 2026-12-15 | [10-data-extraction-form.md](10-data-extraction-form.md) | **Final data-extraction form**: 22 fields in 8 blocks (A–H), each linked to an objective or section; extraction-table.csv columns aligned | Done |
| SH | 2026-12-15 | [11-START-HERE-what-is-required.md](11-START-HERE-what-is-required.md) | **Start here**: simple overview of exactly what is required (FMB guide + title + lectures), draft hypothesis and objectives, document sections with points, steps and status, what only the user can do | Done |
| A1 | 2026-12-14 | [08-research-methods-expert-analysis.md](08-research-methods-expert-analysis.md) | Expert analysis of L2 and L3 applied to the review: designs of the included studies, bias, proposal → FMB mapping, writing order, draft Gantt to 17 Mar 2027 | Done |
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

- **From L1 part 2:** all the blood-based parameters (EF, CO, DV, E/A, MPI) look at **blood**. The newer approach (15–20 years) looks at the **muscle directly**:
  - **Motion:** M-mode displacement of the AV ring in mm. **MAPSE** = mitral, **TAPSE** = tricuspid. Measures **longitudinal** function. Can also be done with STIC.
  - **Velocity:** **tissue Doppler** filters out high blood velocities and keeps the low muscle velocities (about 10 cm/s or less), giving the waves **s′** (systole), **e′** and **a′** (diastole). "Very clear in the deterioration of the fetus."
  - **Deformation:** two points instead of one. **Strain** (shortening between them) and **strain rate**, by TDI or **2D speckle tracking**. Gives **regional** function. **Altered early**, but offline, technically demanding, steep learning curve, needs special software, not feasible in every fetus, limited clinical use.
  - In the scheme, **muscle changes (motility, deformation) are among the first** to be altered in cardiac dysfunction.
- **From L1 part 2b, the order of dysfunction (key for the hypothesis):** **1) muscle changes first** (motility: MAPSE/TAPSE, TDI; deformation: strain/speckle tracking) → **2) then the times** (MPI) → **3) finally the volume ejected** (EF, CO).
- **From L1 part 3 (end):** these are **adult** techniques applied to the fetus, so they have **limitations**: fetal position and movement, small heart, **high heart rate** (needs a high frame rate and zoom), **no ECG** (the cycle phase must be identified from the image), different software and algorithms, and a myocardium and geometry that **mature with gestational age**. Physiology matters: in the **first trimester** the heart is stiffer, so a **reversed DV a-wave can be normal**; in the **third trimester** it is not. Still, **with strict criteria and trained operators, the measurements are reliable and reproducible**. Don't measure everything in every fetus. **Conclusion:** fetal cardiac function is a **promising tool for fetal monitoring and for predicting postnatal cardiovascular health** after an insult. (Useful for the research's discussion and limitations sections.)
- **Research link:** early FGR causes afterload and hypoxia, which leads to remodeling (globular heart) and diastolic/longitudinal dysfunction first. That makes MPI (IRT), MAPSE/TAPSE, TDI and longitudinal strain the candidate "early" markers ahead of DV and UA changes. Early FGR definition: Delphi consensus (Gordijn 2016, verify).
- Transcript corrections: N mode = **M-mode**; S-stick/4D stick = **STIC**; Tay = **Tei**; "millimeters" of blood = **mL**. **SF ≠ EF** (different scales).

## 5. Decisions made

| Date | Decision |
|---|---|
| 2026-12-12 | Research memory lives in `docs/research/` in the repository (branch `claude/fetal-cardiac-function-techniques-1ip9k4`). `CLAUDE.md` makes every session read it. |
| 2026-12-12 | Lectures are saved verbatim, with a separate corrected-notes file. |
| 2026-12-12 | The app feature (fetal cardiac-function record) is **on hold**. It is not to be built unless the user asks. |
| 2026-12-14 | **The FMB Research Methods lectures (L2, L3 and especially L4, critical literature review) are THE method we follow in the research**, precisely (user: «خزن المحاضرة و أستفيد منها و تعامل معها بكل دقة لانه ح نمشوا بيها في البحت و كيف تساعدنا»). Step-by-step roadmap: [09-research-roadmap-from-lectures.md](09-research-roadmap-from-lectures.md). FMB guide rules win where they differ. |

## 6. Open questions / waiting for the user

- [x] Research title: received 2026-12-12
- [x] FMB = Fetal Medicine Barcelona. Format, citation style and deadline are known (see §1)
- [ ] **Annex 2 (cover template)**: get it from the tutor or virtual campus
- [ ] Tutor's name. Does the tutor accept a systematic-style review with PRISMA? Is a meta-analysis expected? Date range (guide: preferably the last 10 years)? Early-only, or early vs late?
- [ ] **Coming next: FMB "Research Methods" lecture** (how to do research, from the FMB fetal medicine course). The user will send it as a **voice recording**. Save the transcript **verbatim** as `lecture-02-research-methods-transcript.md`, then make notes and apply its rules to this project (methods, hypothesis, objectives). Transcription: this container has ffmpeg but **no speech-to-text model** (huggingface.co is blocked). Options: the user sends the text transcript or captions, or allows huggingface.co so a local Whisper model can run.
- [ ] Does FMB require an oral defence or a poster of the final project? (L3 covers presenting)
- [ ] Draft Gantt in [08](08-research-methods-expert-analysis.md) §C: confirm with the user
- [ ] Our originality given the existing reviews (D'Amico 2026, Sirico 2026, Czapska 2024, Deng 2025, van Oostrum 2020): **early-onset only + all modalities + timing vs Doppler + outcome prediction + feasibility**. Confirm with the user and the tutor
- [ ] Re-run the search in PubMed and Embase (the user, via browser or library access) and record the counts
- [ ] Other relevant course lectures to save verbatim if available: Module 5 L4 (Crispi, cardiac function indications), Module 2 L5 (DV/UV), L7 (integrated FGR protocol), L9 (early-onset FGR management, Gratacós)
- [ ] Final abstract must be rewritten in the structured format (≤ 350 words). The FMB text is a proposal abstract
- [ ] Verify every reference in the brief §7 against the original papers before citing
- [ ] The rest of L1: myocardial motility, tissue Doppler, 2D speckle tracking, 4D STIC

## 7. Log (newest first)

| Date | What happened |
|---|---|
| 2026-12-15 | User asked to redo paper 043 mapped point by point to the L4 lecture (lecture point ↔ paper paragraph) in English → extraction/043-mapped-to-lecture-L4.md. This is the template for the next papers. |
| 2026-12-15 | User asked for a summary and the key points of the literature-review lecture (L4) → added 08 §F; answered in English. Paper 043 not yet confirmed as clear. |
| 2026-12-15 | User: «Come back to paper 1» → re-explained paper 043 in English, organised by the 3 questions (what / when / prediction) + techniques. |
| 2026-12-15 | User asked for the start-here explanation «بالإنجليزي» (in English). Replied in English. |
| 2026-12-15 | User: «اني تلخبطت. ممكن نعاودها من الأول و تشوفوا شن المطلوب مني بدقة بحسب المحاضرة و عنوان البحت متاعي» → wrote 11-START-HERE (overview, draft hypothesis and 4 specific objectives). Going step by step from here. |
| 2026-12-15 | User: «شن المفروض نطلع من كل ورقة» → wrote 10-data-extraction-form.md; extraction-table.csv now has 33 columns (043 re-entered). |
| 2026-12-15 | User asked «أيهن احسن نكمل البحت في كود و الي في project» → Claude recommended Code as the master (saving, search, extraction, writing) and the Project for quick questions; no decision recorded yet. User asked «شن معناها prisma» → explained (glossary in 03) + flow diagram V8. |
| 2026-12-15 | User: «أريد ان انقل هذه المحادثة بالكامل الي project». Built `conversation-export/` (project instructions, knowledge bundles, full conversation export with all user messages verbatim). |
| 2026-12-14 | User: «نعم» to retrieving free full texts and reading them one by one. 19 free texts downloaded. Read paper 043 (Domínguez-Gallardo 2024, STE across FGR stages) → INCLUDE; extraction table started. |
| 2026-12-14 | User: «أبدا في الفرز». Screened 343 records on title/abstract: 297 excluded (reasons recorded), 46 sent to full text. User did not explicitly answer the originality question; screening used the proposed focus (early-onset, all modalities) as working criteria, keeping mixed/unclear onset for full text. |
| 2026-12-14 | User: «أبدا بحت». Started task 7: ran the first search (343 records in MEDLINE, 2016–2026, English), saved the CSV, found 6 existing systematic reviews and defined the gap. |
| 2026-12-14 | User: follow the lecture precisely in the research. Created 09 (roadmap) and added a decision in §5. |
| 2026-12-14 | Literature-review lecture part 2 (end) saved verbatim, with a correction table. L4 complete. Added 08 §E: draft PICO, draft PubMed search string, literature-table columns (drafts, to confirm). |
| 2026-12-14 | Research Methods lecture "critical literature review", part 1 received and saved verbatim (L4). |
| 2026-12-14 | User asked whether the lectures were saved, understood and analysed as an expert → wrote 08 (analysis). User: «توا ح مبعت المحاضره لي بعدها و خزنها ختي هيا» → receiving the next lecture. |
| 2026-12-14 | Proposal lecture part 2 (end) received and saved verbatim, with a correction table. L3 complete; explanation not yet given. |
| 2026-12-14 | Research Methods lecture "draft and present your proposal", part 1 received and saved verbatim (L3). |
| 2026-12-14 | User: «لا. توا المحاضرة لي بعدها». No explanation of the study-design lecture now (points a–h deferred). Next: the following Research Methods lecture, recorded with the same rule (verbatim, no questions, reminders yes). |
| 2026-12-14 | Research Methods lecture, part 3 (end) received and saved verbatim, with a correction table. Probable gap noted (end of the "why not always RCT" section). Lecture explanation not yet given. |
| 2026-12-14 | Research Methods lecture, part 2 received and saved verbatim (ends at "First, because it's very costly."). |
| 2026-12-14 | Research Methods lecture (study design), part 1 received and saved verbatim (ends mid-sentence at "association between smoking"). |
| 2026-12-14 | User: «إلا التدبيرات تقدري تبعتيهم», then «التذكيرات». During the Research Methods lecture: no questions, but keep sending the reminders. |
| 2026-12-14 | User switched to task 2 (Research Methods lecture): «خلينا توا نسمعوا محاضرة طرق البحت و شن يبوا. سجليها و متابعتي و لا سوال لعند نكمل». Task 1A paused after point n (point o left). Rule for this task: save each part verbatim, no questions until the user says the lecture is finished. |
| 2026-12-14 | User wrote «N»: point m counted as understood. Explained point n (limitations of adult techniques in the fetus). |
| 2026-12-14 | User wrote «M»: point l counted as understood. Explained point m (strain, strain rate, 2D speckle tracking) with animation V7. |
| 2026-12-14 | User wrote «L»: point k counted as understood. Explained point l (tissue Doppler) with a real image. |
| 2026-12-14 | User wrote «K»: point j counted as understood. Explained point k (MAPSE/TAPSE) with a real image. |
| 2026-12-14 | User asked what new method Claude would invent to predict cardiac compromise in IUGR earlier than any parameter. Proposed LALF-T (07), clearly labelled as an unvalidated hypothesis. |
| 2026-12-14 | User asked if speckle tracking is for adults. Explained: developed in adult cardiology, routine there (GLS, cardio-oncology, HCM/amyloid, HFpEF), with an adult-vs-fetal comparison table. Added to 06. |
| 2026-12-14 | User asked for internet evidence on why speckle tracking is difficult in the fetus. Searched and saved the evidence table (06). Added extraction fields: vendor/software, fps, ROI, feasibility, ICC. Flagged the EJOGRB 2020 STE-in-FGR systematic review as a key paper. |
| 2026-12-14 | User asked whether myocardial motility needs special software. Answered per technique (M-mode no; spectral TDI needs the machine option; colour TDI and speckle tracking need offline software). The extraction table must record vendor/software. |
| 2026-12-14 | User asked for a video for point j. Made myocardial-motility.html and recorded the MP4 (V4). |
| 2026-12-14 | User wrote «J»: point i (MPI) counted as understood. Explained point j (myocardial motility: from blood to muscle; motion vs velocity vs deformation). |
| 2026-12-14 | Got real images: Europe PMC API gave the article XML (with the user's one-time permission), and the publisher site e-ultrasonography.org gave the figures. Built mpi-real-images.html. Saved all 9 figures with SOURCE.md. The environment now allows PMC, Europe PMC and e-ultrasonography (persists). |
| 2026-12-14 | User asked for real ultrasound images from the web. The user approved adding pmc/cdn/www.ncbi, europepmc.org, www.ebi.ac.uk and e-ultrasonography.org to the environment. PMC returns a reCAPTCHA to scripts. The Europe PMC API fetch was blocked pending the user's approval. Gave direct figure links (04 §D). |
| 2026-12-14 | User asked for a video showing the original vs modified MPI difference precisely and practically. Built an interactive page and recorded it as an MP4 with Arabic captions (V2). |
| 2026-12-14 | User asked what the "modified" MPI is. Explained original vs modified (valve clicks, one recording, settings). Added to 03. Extraction table must record the MPI technique (modified vs original). |
| 2026-12-14 | User asked for a professional English MPI summary at the level of a senior fetal medicine consultant (they named Gratacós and Crispi as the level). Wrote 05-mpi-consultant-summary.md, not attributed to any named clinician. |
| 2026-12-13 | User asked for real ultrasound images and trusted educational videos. Searched the web and saved the sources (04). The pages could not be opened from this session. No good free society MPI video was found. |
| 2026-12-13 | User asked for the MPI explained with video. Built the animated explainer visuals/mpi-animation.html and sent it. |
| 2026-12-13 | User wrote «I»: point h counted as understood. Explained point i (MPI). |
| 2026-12-13 | User wrote «H»: point g counted as understood. Explained point h (E/A ratio). |
| 2026-12-13 | User wrote «G»: point f counted as understood. Explained point g (ductus venosus). |
| 2026-12-13 | User wrote «F»: point e counted as understood. Explained point f (cardiac output). |
| 2026-12-13 | User wrote «E»: point d counted as understood. Explained point e (EF/SF by M-mode). |
| 2026-12-13 | User wrote «D»: point c counted as understood. Explained point d (the techniques: M-mode, conventional Doppler, TDI, 2D speckle tracking, STIC). |
| 2026-12-13 | User wrote «C»: point b counted as understood. Explained point c (the 3 movements; longitudinal first). |
| 2026-12-13 | User wrote «Point 2»: point a counted as understood. Explained point b (insult → adaptation → failure; diastole first). |
| 2026-12-13 | User pasted the missing piece between L1 parts 2 and 3. Saved verbatim as part 2b. L1 is complete. Key point: the order of dysfunction is muscle → times → volume. |
| 2026-12-13 | User pasted L1 part 3 (end of the lecture: limitations, conclusions). Saved verbatim. L1 is now complete apart from a possible small gap. Added sub-points n–o to task 1A. |
| 2026-12-13 | User pasted L1 part 2 (motility, MAPSE/TAPSE, TDI, strain/speckle tracking). Saved verbatim with a corrections table. Added sub-points k–m to task 1A. The lecture still ends mid-sentence. |
| 2026-12-13 | User asked to do the cardiac-function lecture first, then return to FGR. FGR is paused (not closed). Started 1A, point a. |
| 2026-12-13 | User set rules: one task at a time; remind them of unfinished tasks in every conversation; a task closes only when they write إنهاء/أنهيته. Added the §0 tracker and the rule to CLAUDE.md. |
| 2026-12-13 | User asked to go point by point and learn the basics first. Created the learning plan. Explained point 0 (what is required) and point 1 (FGR / early FGR). |
| 2026-12-13 | User announced the FMB Research Methods lecture, coming as a voice recording. Logged as awaited. Checked transcription ability: no local model available. |
| 2026-12-12 | User uploaded the FMB Academic Guide (PDF). Extracted the final-project requirements into 02-course-requirements.md. Identified FMB = Fetal Medicine Barcelona and L1 = Module 5 Lecture 3 (Crispi). |
| 2026-12-12 | User sent the research title and abstract (from FMB). Saved verbatim. Wrote research brief v1 and explained it to the user in Arabic. |
| 2026-12-12 | User asked for a permanent memory system that is checked on every question. Created `CLAUDE.md` with the protocol and turned this file into the master memory. |
| 2026-12-12 | User asked to store everything, saying the title will come and is related to cardiac function. Saved the L1 transcript verbatim. |
| 2026-12-12 | User pasted lecture L1. Created the structured notes. |
