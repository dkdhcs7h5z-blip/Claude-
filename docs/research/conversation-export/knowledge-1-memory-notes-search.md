# KNOWLEDGE BUNDLE 1: memory, plan, notes, search and extraction

Combined on 2026-12-15 from the repository `docs/research/` for upload to a Claude Project. Each section is one original file, unchanged.



========================================
# FILE: MEMORY.md
========================================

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



========================================
# FILE: 00-title-and-abstract.md
========================================

# Research title and abstract (verbatim)

Received from the user on 2026-12-12. The user said: «هدا لي بعته لي fmb» ("this is what FMB sent me"). Who or what FMB is has not been confirmed yet.

---

عنوان 
Fetal Cardiac function in early  FGR 

FGR is an obstetric condition with multiple etiologies ,complicating up to 10% of all pregnancies and is a major contributor to perinatal morbidity and mortality. Early-onset FGR, diagnosed before 32 weeks of gestation, results from various etiologies, most commonly placental insufficiency, causing progressive fetal hemodynamic compromise and cardiac remodeling. In clinical practice, surveillance relies mainly on Doppler assessment, yet emerging data suggests cardiac dysfunction may precede Doppler deterioration. Modalities such as the Myocardial Performance Index and Speckle Tracking Echocardiography may detect subclinical myocardial impairment earlier. This review aims to evaluate current literature on fetal cardiac functional changes in early-onset FGR and their role in predicting adverse perinatal outcomes.
هدا لي بعته لي fmb



========================================
# FILE: 01-research-brief.md
========================================

# Research brief: Fetal cardiac function in early-onset FGR

Claude's explanation of what the research requires, written on 2026-12-12 from the title and abstract ([00-title-and-abstract.md](00-title-and-abstract.md)) and lecture L1. References are marked **(verify)** until each has been checked against the original paper. None is to be cited from memory.

---

## 1. What the research is, in one paragraph

This is a **literature review**, not a clinical study. You do not scan or recruit patients. You **search, read and summarise published studies** to answer one question:

> In fetuses with **early-onset FGR** (< 32 weeks), what **cardiac function changes** occur, do they appear **before Doppler deterioration**, and do they **predict adverse perinatal outcomes**?

## 2. The abstract, sentence by sentence

| Sentence in the abstract | What it means | What you must cover |
|---|---|---|
| FGR … up to 10 % of pregnancies … perinatal morbidity and mortality | Background: why it matters | Definition, incidence, outcomes |
| Early-onset FGR < 32 weeks … mostly placental insufficiency | Defines the population | Delphi consensus definition; early vs late FGR |
| … progressive hemodynamic compromise and **cardiac remodeling** | Pathophysiology | How placental insufficiency changes the heart |
| Surveillance relies mainly on **Doppler** | Current practice | UA, MCA, CPR, DV, CTG/STV; the TRUFFLE study |
| Cardiac dysfunction **may precede** Doppler deterioration | **The central hypothesis** | Evidence for and against |
| **MPI** and **speckle tracking** may detect subclinical impairment earlier | The techniques under review | Each technique: what it measures, findings in FGR, limitations |
| Evaluate literature … role in **predicting adverse perinatal outcomes** | The aim | Prediction data: sensitivity, specificity, AUC, OR |

## 3. Key concepts you need to understand

### 3.1 Definition of early-onset FGR: Delphi consensus (Gordijn et al., UOG 2016, **verify**)

GA < 32 weeks, no congenital anomalies, **and**:
- AC or EFW < 3rd centile, **or** UA absent end-diastolic flow (AEDF); **or**
- AC or EFW < 10th centile **plus** UtA PI > 95th centile and/or UA PI > 95th centile.

Late-onset FGR is ≥ 32 weeks. It is a different disease: milder placental disease, and mainly MCA/CPR changes rather than UA changes.

### 3.2 Why the heart changes (pathophysiology)

Placental insufficiency leads to three things:
1. **Increased afterload (pressure overload):** high placental resistance makes the heart pump against pressure.
2. **Chronic hypoxia:** this hits the subendocardial longitudinal fibres first (lecture L1).
3. **Volume and redistribution changes:** brain sparing.

The result is **cardiac remodeling**. The heart becomes more **globular/spherical**, with altered wall thickness. It first **adapts**, then shows **subclinical dysfunction** (diastolic first, longitudinal first), and finally **fails**. Remodeling can **persist after birth**: fetal programming of cardiovascular disease (Crispi et al., Circulation 2010, **verify**).

### 3.3 The usual Doppler sequence in early FGR (the comparator)

UA PI ↑ → MCA PI ↓ (brain sparing) / CPR ↓ → UA **AEDF → REDF** → DV PI ↑ → DV **a-wave absent/reversed** → CTG short-term variability ↓ → death.
The **TRUFFLE** trial (Lees et al., Lancet 2015, **verify**) timed delivery using DV and CTG STV.

**Research question:** do cardiac parameters become abnormal **earlier** than this sequence, and do they add predictive value?

### 3.4 Cardiac function techniques to review (links to lecture L1)

| Technique | Parameters | Function measured | Expected in early FGR |
|---|---|---|---|
| Conventional Doppler | **MPI (mod-MPI)**, ICT, IRT, ET | Global | MPI ↑, mainly through prolonged IRT (impaired relaxation) |
| Conventional Doppler | E/A ratio | Diastolic | Altered; hard to interpret |
| Conventional Doppler | DV PI, a-wave | Diastolic | Late |
| M-mode | **MAPSE / TAPSE** | Longitudinal systolic | ↓ early |
| M-mode | SF / EF | Radial systolic | Usually preserved until late |
| Conventional Doppler | Cardiac output | Systolic | Late; variable |
| Tissue Doppler (TDI) | s′, e′, a′, E/e′ | Longitudinal | ↓ velocities early |
| **2D speckle tracking (STE)** | Global longitudinal strain (GLS), strain rate | Longitudinal deformation | Strain changes; studies disagree, software-dependent |
| Morphometry | **Sphericity index**, cardiothoracic ratio, wall thickness | Remodeling | More globular heart |
| Biomarkers (cord blood) | BNP / NT-proBNP, troponin | Cell damage and stress | ↑ with severity |
| 4D STIC | Volumes, SV, EF | Volumetric | Less studied |

**Outstanding:** the rest of lecture L1 (TDI, speckle tracking, 4D STIC) is still needed.

### 3.5 Adverse perinatal outcomes (what "predicting" means)

Stillbirth, neonatal death, preterm delivery, cesarean for fetal distress, low Apgar, cord pH acidosis, NICU admission, respiratory distress / BPD, IVH, NEC, sepsis, and **composite adverse outcome**.
Prediction metrics to extract: **sensitivity, specificity, PPV, NPV, AUC, OR / RR**, and the time interval between the abnormal parameter and the event or delivery.

## 4. What information to collect from each paper (data-extraction sheet)

| Field | Example |
|---|---|
| Author, year, country, journal | |
| Design | prospective cohort / case-control / cross-sectional / longitudinal |
| Sample size | FGR n, controls n |
| FGR definition used | Delphi? EFW < 10th? Early only, or mixed early and late? |
| GA at scan, GA at delivery | |
| Technique and machine/software | mod-MPI, TDI, STE (vendor software), etc. |
| Parameters and values | e.g. LV MPI 0.52 vs 0.45 |
| Timing relative to Doppler | Did it become abnormal before UA/DV changes? |
| Outcomes reported | |
| Prediction results | AUC, sensitivity, specificity, OR |
| Main conclusion | |
| Limitations / risk of bias | small n, no blinding, mixed population, heterogeneous definitions |

## 5. How to do the review (steps)

1. **Confirm the review type** with FMB. A **narrative review** is a structured summary. A **systematic review** needs PRISMA, a written protocol, possibly PROSPERO registration, two reviewers and a risk-of-bias tool (e.g. Newcastle–Ottawa or QUADAS-2).
2. **Search:** PubMed/MEDLINE, Embase, Scopus, Web of Science, Cochrane.
   Example string: `("fetal growth restriction" OR "intrauterine growth restriction" OR FGR OR IUGR) AND ("early-onset" OR preterm) AND ("cardiac function" OR "myocardial performance index" OR "Tei index" OR "speckle tracking" OR strain OR "tissue Doppler" OR MAPSE OR TAPSE OR "sphericity" OR "fetal echocardiography")`
3. **Screen** titles and abstracts, then full texts, against inclusion criteria: human singletons, early-onset FGR, cardiac function measured, perinatal outcome or Doppler comparison reported.
4. **Extract** data into the sheet in §4.
5. **Synthesise** by technique, by stage of severity, and by outcome prediction.
6. **Write** the review.

## 6. Suggested outline of the written review

1. Introduction: FGR burden, early vs late, aim
2. Methods: search, criteria, selection (PRISMA flow if systematic)
3. Pathophysiology of cardiac remodeling in early FGR
4. Current Doppler-based surveillance and its limits
5. Cardiac function assessment, by technique: MPI → E/A, DV → MAPSE/TAPSE, TDI → speckle tracking → morphometry → biomarkers
6. Does cardiac dysfunction precede Doppler deterioration?
7. Prediction of adverse perinatal outcomes
8. Long-term cardiovascular consequences (brief)
9. Limitations of the evidence, clinical implications, future research
10. Conclusion

## 7. Starting references (all **verify** before use)

- Gordijn SJ et al. Consensus definition of fetal growth restriction: a Delphi procedure. *Ultrasound Obstet Gynecol* 2016.
- Lees CC et al. ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction. *Ultrasound Obstet Gynecol* 2020.
- Lees CC et al. (TRUFFLE). 2-year neurodevelopmental and intermediate perinatal outcomes in infants with very preterm fetal growth restriction. *Lancet* 2015.
- Crispi F et al. Cardiac dysfunction and cell damage across clinical stages of severity in growth-restricted fetuses. *Am J Obstet Gynecol* 2008.
- Crispi F et al. Fetal growth restriction results in remodeled and less efficient hearts in children. *Circulation* 2010.
- Comas M et al. Usefulness of myocardial tissue Doppler vs conventional echocardiography in the evaluation of cardiac dysfunction in early-onset intrauterine growth restriction. *Am J Obstet Gynecol* 2010.
- Hernandez-Andrade E et al. A modified myocardial performance (Tei) index based on the use of valve clicks improves reproducibility of fetal left cardiac function assessment. *Ultrasound Obstet Gynecol* 2005.
- Systematic reviews and meta-analyses of MPI and of speckle tracking in FGR: to be found in the search.

## 8. Questions to ask FMB / to confirm

1. Who or what FMB is: supervisor, programme, course?
2. Narrative or systematic review? Is a meta-analysis expected?
3. Word limit, format, citation style, target journal or assignment?
4. Deadline.
5. Date range and language limits for the search.
6. Include late-onset FGR for comparison, or early-onset only?



========================================
# FILE: 02-course-requirements.md
========================================

# Final research project: official requirements

Source: *Academic Guide – Postgraduate Course in Maternal-Fetal Medicine, INDIA 2026–2027*, Fetal Medicine Barcelona / Fetal i+D Education Barcelona, with Institut de Formació Contínua IL3, Universitat de Barcelona. The user uploaded it on 2026-12-12. The requirements are on pp. 21–24 of the 26-page PDF. Wording below is copied from the guide where it is in quotes or tables. The PDF itself is not stored in the repository.

**FMB = Fetal Medicine Barcelona.** Directors: Eduard Gratacós and Francesc Figueras. Direction India: Anita Kaul.

---

## 1. Key dates

| Item | Date |
|---|---|
| Course start (Zoom introduction) | 26 March 2026 |
| Module V: Fetal Echocardiography | 22 Oct – 12 Dec 2026 (practicum deadline 10 Jan 2027) |
| Module VI: Advanced Fetal Pathology | 13 Dec 2026 – 7 Feb 2027 (practicum deadline 21 Feb 2027) |
| **Module VII: Research Project deadline** | **17 March 2027** |
| **Corrections / resubmission** | **26 March 2027** |
| Presentation | "during the last online meeting" (final submission date "to be confirmed") |

Times follow Spanish time (GMT+1).

## 2. Type of work (p. 21)

"The training … includes the completion of a final research project that will be supervised and evaluated by a committee of experts. There are two possible types of work:
1. Literature review on a current topic covered in the postgraduate course in Maternal-Fetal Medicine.
2. Original research in your own field."

- The student proposes the topic. Proposals go to the Scientific Coordinator, and the **Scientific Committee** decides the final topic and **assigns a tutor**.
- **The user's project is type 1: a literature review.**
- **Plagiarism:** "The final work will be subjected to plagiarism checks. Evidence of plagiarism will result in expulsion from the postgraduate program without a refund of the paid fees."

## 3. Submission and lateness (p. 21)

- Submit **digitally to the academic registry of Gynecology Barcelona**. Once the Committee has evaluated it, upload it **as a PDF to the virtual campus**.
- Extension: **once only, for force majeure with valid justification, for at most 30 days**. **2 points (out of 100) are deducted per day of delay.** Not submitting within the period means failing the course.

## 4. Format (p. 21)

| Item | Rule |
|---|---|
| Text | **1.5 line spacing, Arial, size 12** |
| Margins | **Top 2 cm, Bottom 2 cm, Left 4 cm, Right 2 cm** |
| Page numbers | From the **introduction** onwards, **upper right corner** |
| Graphs and tables | Clear, numbered sequentially in **Arabic numerals**, each with a title that expresses the content. No duplicated information. If taken from a source, the source goes in the title with its citation |
| Figures | Numbered sequentially in Arabic numerals, short title. If previously published, the source goes in the title with its citation |
| Cover | "Must contain the information shown in **Annex 2**". **Annex 2 is not in the PDF the user has: ask the tutor or coordinator** |

## 5. Required structure (pp. 21–22)

| # | Section | Rules from the guide |
|---|---|---|
| — | Cover | As in Annex 2 |
| 1 | **Table of contents** | Lists the contents "to ensure quick location of the information" |
| 2 | **Abstract** | **≤ 350 words**, structured as **Introduction** (problem and purpose), **Materials and Methods** (how it was conducted), **Results** (main findings), **Conclusions** (main findings and clinical implications) |
| 3 | **Theoretical framework / introduction** | **Maximum 10 pages.** Sets out the problem, current knowledge and the reasons for the study. Summarises previous research and says **how this work differs** from what is published. Supported by **recent literature, preferably within the last 10 years** |
| 4 | **Hypothesis and objectives** | **Hypothesis:** "a short and affirmative statement that will be tested experimentally or clinically". **General objective:** starts with an infinitive verb (Determine, Analyze, Understand) and indicates the steps to test the hypothesis. **Specific objectives:** **numbered** by stage of the work, written as sequential actions to accept or reject the hypothesis |
| 5 | **Materials and methods** | **Past tense.** Type of study; **sample** (how it was obtained, origin, characteristics, number); **procedures** (methods documented, instruments as annexes, other authors' methods briefly described and referenced, how each specific objective was achieved; statistical analysis and software if applicable) |
| 6 | **Results** | Clear and objective, **in the order of the specific objectives**, in tables, graphs and figures, each with explanatory text. **No interpretation** here. When citing other authors' data, give the source. If statistics are used, show the statistical differences |
| 7 | **Discussion** | Significance in the context of existing knowledge. Is the **hypothesis confirmed or rejected**? New findings, comparison with published work, **limitations**, future research, clinical relevance |
| 8 | **Conclusions** | **List of short sentences** based directly on the results. No speculation from other works |
| 9 | **References** | **Vancouver format** |
| 10 | **Annexes and appendices** | Relevant documents, cited in the text and numbered |

## 6. Grading rubric (p. 24), out of 10

| Criterion | Score |
|---|---|
| Relevance of the proposal | 0.5 |
| Originality of the proposal | 0.5 |
| **Writing: style, spelling, scientific language** | **2.0** |
| Objectives clearly defined | 0.5 |
| **Hypothesis clearly established** | **1.0** |
| **Methods appropriate** | **1.5** |
| **Results presented clearly** | **1.5** |
| **Discussion: critical analysis, comparison with literature** | **1.5** |
| Conclusions based on evidence | 0.75 |
| References correct, relevant, up to date | 0.25 |
| **Total** | **10** |

"Those works that do not meet the passing criteria but, following the tutor's instructions, are reviewed and modified in a timely manner, may qualify for a PASS."

Grades: 0–6.9 fail, 7–7.9 pass, 8–8.9 very good, 9–10 excellent. Students with the 2 highest grades above 9.0 graduate with honours. **The research project counts as an extra module in the final grade.**

## 7. Course lectures relevant to this topic (from the syllabus)

| Module | Lecture | Lecturer |
|---|---|---|
| 5 | 3. **Techniques for Measuring Cardiac Function** (= lecture L1 the user pasted) | Fátima Crispi |
| 5 | 4. Study of Fetal Cardiac Function: Indications and Considerations | Fátima Crispi |
| 5 | Basic and Advanced Views. Cardiac Doppler and M Mode | Josep M. Martínez |
| 2 | 1. Assessment of fetal growth | Eva Meler |
| 2 | 3. Basic vessels: Umbilical artery and uterine arteries | Jezid Miranda |
| 2 | 4. Cerebral circulation: MCA and aortic isthmus | Eva Meler |
| 2 | 5. Venous vessels: Ductus venosus and umbilical vein | Eduard Gratacós |
| 2 | 7. Introduction to Monitoring and Management of FGR According to an Integrated Protocol | Eduard Gratacós |
| 2 | 9. **Management of Early-Onset FGR: Rationale and Considerations for Clinical Practice** | Eduard Gratacós |
| Meet-the-professor | Fetal cardiology including fetal cardiac function; Placental insufficiency (FGR); Basics on biostatistics and research methods | — |

## 8. What this means for a literature review (Claude's interpretation, to confirm with the tutor)

The required structure (hypothesis → methods → results → discussion) is the structure of a **study**. So the review should be written as a **structured or systematic-style review**:
- **Materials and methods:** type of study (systematic or structured literature review); databases, search terms and dates; inclusion and exclusion criteria; how studies were selected (a PRISMA flow diagram is recommended); the data extracted; quality assessment.
- **"Sample"** = the included studies: how many were found, screened and included.
- **Results:** the findings of the included studies in tables, ordered by specific objective, **without interpretation**.
- **Discussion:** interpretation, and confirm or reject the hypothesis.
- The current abstract from FMB is a **proposal abstract**. The final abstract must be rewritten as Introduction / Materials and Methods / Results / Conclusions, ≤ 350 words.



========================================
# FILE: 03-learning-plan-and-glossary.md
========================================

# Learning plan and glossary (step by step)

The user's request (2026-12-13, their words): «ما تشتتنيش، خلينا نمشي نقطة نقطة. في الأول خليني نفهم الحاجات اللي أنا مش فهمتها في البحث… ندقق فيها لعند نفهم هي شن هي بالضبط وشن تدير. بعدين حنمشي للبحث… اليوم المفروض نكمل أنا شنو المطلوب مني في البحث والكلمات اللي هي أنا مش مسيطرة عليها، زي الMPI وزي الستيك…»

**Rule:** one point at a time. Explain simply, check the user understood, then move to the next point. No side topics.

## Order of points

| # | Point | Status |
|---|---|---|
| 0 | What is required of you in this research (big picture) | Explained 2026-12-13 |
| 1 | FGR and early-onset FGR | Explained 2026-12-13. Waiting for the user to confirm they understood |
| 2 | The cardiac cycle: systole, diastole, valves, isovolumetric times | — |
| 3 | Doppler basics: UA, MCA, CPR, DV, and why they are the current standard | — |
| 4 | MPI (Tei index) | — |
| 5 | M-mode: MAPSE / TAPSE, SF | — |
| 6 | Tissue Doppler (TDI) | — |
| 7 | Speckle tracking: strain | — |
| 8 | STIC ("الستيك") | — |
| 9 | Cardiac remodeling, sphericity index | — |
| 10 | Adverse perinatal outcomes and prediction statistics (sensitivity, specificity, AUC) | — |

## Explanations given

### 0. What is required (summary given)
A literature review: read the published studies on heart function in early FGR, collect their results in tables, and write a report in the FMB structure by 17 March 2027. No patients.

### 1. FGR and early-onset FGR
- FGR means the fetus does not reach its growth potential, usually because the **placenta** is not delivering enough oxygen and nutrients. SGA is a small but healthy fetus. FGR is a small fetus because of a problem.
- **Early-onset:** diagnosed **< 32 weeks**. Severe placental disease; UA Doppler abnormal; often associated with preeclampsia; high risk of preterm delivery and death. **Late-onset:** ≥ 32 weeks; milder; UA often normal, MCA/CPR change.
- **Delphi definition (early):** < 32 weeks, no anomalies, and either AC/EFW < 3rd centile or UA AEDF, or AC/EFW < 10th plus UtA PI > 95th and/or UA PI > 95th.
- **Why it matters for the heart:** the placenta has high resistance, so the heart pumps against pressure, with less oxygen. The heart changes (remodeling) before obvious failure. The research asks whether we can detect that early.

## Lecture L1, point by point (task 1A, started 2026-12-13)

### L1-a. What the heart does: diastole and systole
- The heart exists to **eject blood and keep the organs perfused**.
- Two jobs, in this order: **1) relax and fill = diastole**, **2) contract and eject = systole**.
- Filling comes first, because a heart that contracts strongly but cannot fill ejects nothing.
- Classic cardiology focused on systole, but **diastole is just as important**. In the fetus it is the **first to be affected** (point b).
- Analogy used: a syringe. Pulling the plunger = filling (diastole). Pushing it = ejecting (systole).

### L1-b. How the fetal heart gets tired: insult → adaptation → failure
- **Insult:** infection, **hypoxia**, **pressure overload**, volume overload. In early FGR: placental resistance (pressure) plus hypoxia.
- **Stages:** 1) adaptation; 2) chronic adaptation; 3) **subclinical dysfunction**, where the heart works differently with no symptoms and the fetus "looks fine"; 4) **clinical failure**, with symptoms: hydrops, death.
- **Order:** **diastole (compliance/relaxation) fails first**, systole later.
- Why it matters for the research: the goal is to detect stage 3, before stage 4. Analogy: a car engine making a noise before it breaks down.

### L1-c. The 3 movements of the heart
- **Longitudinal:** base to apex. The ventricle is **longer in diastole and shorter in systole**. Done by the **longitudinal, subendocardial** fibres. Measured by MAPSE/TAPSE, TDI and longitudinal strain.
- **Radial / circumferential:** the wall thickens and the cavity narrows in systole. Measured by SF/EF (M-mode).
- **Rotation (twist):** measurable in adults, **no reliable technique in the fetus**.
- **Rule:** **longitudinal fails first**, radial later. The subendocardial fibres are farthest from the coronary arteries, so they get the least oxygen and tolerate pressure worst.
- Analogy: squeezing a toothpaste tube. Squeezing it from the end makes it shorter (longitudinal). Squeezing it from the sides makes it narrower (radial).

### L1-d. The techniques
- **Conventional (available on every machine):**
  - **M-mode:** a single line through the heart, shown over time. Measures distances: EF/SF, MAPSE/TAPSE.
  - **Pulsed-wave Doppler:** **blood** velocity at one point. Gives cardiac output, DV, E/A, MPI.
- **Advanced:**
  - **Tissue Doppler (TDI):** Doppler of the **muscle**. Filters out fast blood and keeps the slow muscle velocities: s′, e′, a′.
  - **2D speckle tracking:** software tracks the "speckles" (grain pattern) of the muscle frame by frame and calculates **strain** (deformation). Done offline.
  - **4D STIC (spatio-temporal image correlation):** captures a **3D volume of the heart over one cardiac cycle**, which can be re-sliced. Gives volumes, and an ideal plane for MAPSE.
- Grouping: what each looks at (blood vs muscle). Blood: Doppler (CO, DV, E/A, MPI). Muscle: M-mode for MAPSE/TAPSE, TDI, speckle tracking.

### L1-e. Ejection fraction / shortening fraction (M-mode)
- **EF** = the % of the blood in the full ventricle that is ejected per beat. Normal about 70–80 %; < 50 % = failure. Never 100 %.
- **How:** a perfect transverse four-chamber view; the M-mode line crosses lung → LV wall → LV cavity → septum → RV cavity → RV wall → lung. Measure the cavity at end-diastole (widest, EDD) and end-systole (narrowest, ESD).
- **SF = (EDD − ESD) / EDD × 100**: a different scale from EF (normal about 28–40 %).
- Measures **radial systolic** function.
- **Limitations:** **late** (abnormal only when the fetus is hydropic and near death); **angle-dependent** (needs a perfect transverse section). Little clinical use.
- Worked example: EDD 10 mm, ESD 7 mm → SF 30 %.
- Research link: EF/SF is usually **normal** in early FGR until very late, so a normal EF does not mean a normal heart.

### L1-f. Cardiac output
- EF is a **percentage**. CO is a **quantity**: mL of blood per minute.
- **CO = stroke volume (SV, mL per beat) × heart rate (beats/min)**.
- **Doppler:** sample in the aortic (or pulmonary) outflow tract at a correct angle; trace the single systolic wave; the area under the curve is the **VTI**. **SV = VTI × π × (d/2)²**, where d is the valve diameter. Compare with normal curves (often per kg of EFW).
- **STIC:** measure the ventricular volume at end-diastole and end-systole: SV = EDV − ESV.
- Measures **systolic** function. **Late**, like EF. **Very variable**: 3 measurements are multiplied, and the diameter is squared, so a 10 % error in the diameter gives about a 21 % error in the output.
- Worked example: SV 3 mL × FHR 140 = 420 mL/min.

### L1-g. Ductus venosus (DV)
- The DV is a fetal **vein** (umbilical vein → IVC → right atrium) that is **very close to the heart**, so its flow is pulsatile and reflects the cardiac cycle.
- Waveform: **S** (ventricular systole, atria filling) → notch → **D** (early diastole, passive filling) → **a** (atrial contraction: flow slows).
- **Stiff ventricle (poor compliance):** less passive filling, so the atrium contracts harder and the **a-wave deepens → absent → reversed**.
- So the DV measures **diastolic** function. It is also used for CHD/aneuploidy screening in the first trimester and for FGR management.
- **Late**: a reversed a-wave in FGR means about 3 days to death (lecture).
- **Physiology (part 3):** in the first trimester the heart is stiffer, so a reversed a-wave **can be normal**; in the third trimester it is not.
- Analogy: a pipe leading into a water tank. When the tank is hard to fill, water pushes back into the pipe.
- Research link: the DV is part of the **standard Doppler surveillance** (TRUFFLE uses DV and STV), so it is the comparator the cardiac parameters must beat.

### L1-h. E/A ratio
- Pulsed Doppler **just below the AV valve** (mitral or tricuspid) in a four-chamber view. Ventricular filling is **biphasic**: **E** = early passive filling (ventricle relaxing), **A** = active filling (atrial contraction).
- In the fetus A > E normally (the ventricle is stiffer); E/A rises towards 1 with GA.
- Compliance worsens → the atrium works harder → A ↑ → **E/A ↓**.
- **But pseudonormalisation:** with high filling pressure, E can increase, so E/A looks normal or even high.
- So a low, normal or high E/A can each be pathological or not: **hard to interpret**. Also variable with fetal breathing and movement. **Abandoned** as a stand-alone measure.
- Measures **diastolic** function.
- Analogy: two buckets filling a tank. Normally the first bucket (E) is the passive one; when the tank is stiff, the second bucket (A) does more work.
- Research link: papers may report E/A, but it is weak on its own. Note the pseudonormalisation when interpreting results.

### L1-i. MPI (myocardial performance index, Tei index)
- Measures **times**, not velocities or volumes.
- **Technique:** four-chamber view; pulsed Doppler near the mitral valve but close to the septum and the aortic outflow, with a slightly **larger sample volume**. One trace shows mitral inflow (E/A, positive) and aortic outflow (negative). The valve clicks mark the timings (modified MPI, Hernández-Andrade).
- **The cycle:** mitral opens → E + A → mitral closes → **ICT** (all valves closed, the ventricle contracts, no volume change) → aortic opens → **ET** (ejection) → aortic closes → **IRT** (all valves closed, the ventricle relaxes) → mitral opens.
- **MPI = (ICT + IRT) / ET.** Higher = worse. The time spent "wasted" with valves closed, relative to the time doing useful work.
- **Global** (systolic and diastolic). **Sensitive**: abnormal **earlier** than the rest of the blood-based parameters.
- **Limitations:** it cannot tell systolic from diastolic; variable, and affected by ultrasound settings.
- Worked example: ICT 30 ms + IRT 40 ms = 70; ET 170 → MPI ≈ 0.41. If IRT rises to 60 → (30 + 60) / 170 ≈ 0.53.
- In early FGR the change is mainly a **prolonged IRT** (impaired relaxation, diastole first), from the literature. **It is named in the research abstract.**
- Analogy: a car at traffic lights. ET is the time driving; ICT and IRT are the time stopped at the lights. More time stopped for the same driving = a worse journey.

#### L1-i (extra). What does "modified" MPI mean? (user asked 2026-12-14)
- **Original Tei index** (adults, 1995): the times were taken from the **edges of the blood-flow waves** (the end of the A wave → the start of the next E wave = "a"; the aortic flow duration = "b"), often from **two separate recordings**. MPI = (a − b) / b, which equals (ICT + IRT) / ET.
- In the fetus the wave edges are **blurred** (small heart, fast rate, noise), so the measurements were variable.
- **Modified MPI** (Hernández-Andrade et al. 2005, verify): the **same formula**, but:
  1. **one recording** that shows inflow and outflow together (sample over mitral inflow and aortic outflow);
  2. **valve clicks** used as landmarks: the short bright vertical lines produced by the valves opening and closing. Calipers go at the **start** of each click;
  3. settings chosen to make the clicks visible: low wall filter (about 300 Hz), fast sweep, angle < 30°.
- Result: **better reproducibility** (less inter- and intra-observer variability). It is the standard in fetal studies, and the Barcelona group uses it.
- Research use: in the data-extraction table, record **whether each study used the modified or the original technique**. The difference explains some of the heterogeneity between studies.

### L1-j. Myocardial motility: looking at the muscle instead of the blood
- All the earlier parameters (EF, CO, DV, E/A, MPI) look at **blood**. About 15–20 years ago the idea became: **look at the muscle directly**.
- Take **one point** of the myocardium, usually at the **AV ring (annulus)**, in an apical or basal four-chamber view. In diastole it sits in one place; in systole it moves towards the apex. Measure **how far** it moved (mm) or **how fast** (cm/s).
- Three families: **motion** = displacement in mm (M-mode: MAPSE/TAPSE, point k); **velocity** = cm/s (tissue Doppler: s′ e′ a′, point l); **deformation** = 2 points, strain % (TDI or speckle tracking, point m).
- It measures **longitudinal** function, the first to fail (point c). So muscle parameters are among the **earliest** to change (part 2b order: muscle → times → volume).
- Analogy: instead of judging a rower by how much water the boat moves (blood), watch the rower's arm (muscle): how far it moves and how fast.

#### L1-j (extra). Does it need special software? (user asked 2026-12-14)
| Technique | Special software? | Detail |
|---|---|---|
| **MAPSE/TAPSE (M-mode)** | **No** | Any machine with M-mode, measured online on the scan. Optional via STIC, which needs a 4D probe and offline 4D software |
| **Spectral (pulsed) TDI**: s′ e′ a′ | **No offline software**, but the machine needs the **TDI option/preset** (usually in cardiac presets; on some obstetric machines it is an add-on) | Measured online |
| **Color TDI** | **Yes**: offline analysis on the vendor workstation | Needs a high frame rate and stored cine loops |
| **2D speckle tracking (strain)** | **Yes**: **offline** dedicated software, vendor-specific (e.g. GE EchoPAC) or vendor-independent (e.g. TomTec); fetal-specific tools exist (e.g. fetalHQ on GE Voluson). All vendor names to verify | Needs a high frame rate, stored loops, and manual cycle timing because there is no fetal ECG. Steep learning curve (lecture) |
- Research link: in the extraction table, record the **machine/vendor and software** for TDI and STE. **Strain values differ between vendors and software**, a source of heterogeneity for the Discussion.

### L1-k. MAPSE / TAPSE
- **MAPSE** = mitral annular plane systolic excursion; **TAPSE** = tricuspid. The distance (mm) the AV annulus moves towards the apex in systole. **Longitudinal systolic** function.
- **Technique:** apical (or basal) four-chamber view; M-mode cursor through the **lateral** annulus (also septal for MAPSE), as **parallel** as possible to the wall's motion (angle < 30°). Measure from the end-diastolic trough to the end-systolic peak. Average about 3 beats. STIC can help align a perfect longitudinal plane (lecture).
- **Normal values:** they **increase with GA**; TAPSE > MAPSE; use GA-specific z-scores (no fixed cut-off). Real image example: TAPSE 10 mm (Rocha 2019 fig. 4).
- **In early FGR:** **reduced MAPSE/TAPSE** (Barcelona group, e.g. Cruz-Lemini et al. 2013–2014, UOG/AJOG, **verify**). It reflects the longitudinal (subendocardial) fibres failing first.
- **Strengths:** any machine, online, simple, quick, reproducible, little training.
- **Limitations:** angle-dependent; one point only (regional, not the whole ventricle); GA- and size-dependent (needs z-scores); load-dependent; a fetus in an unfavourable position.
- Analogy: a ruler next to a lift. How many floors (mm) it climbs each beat.

### L1-l. Tissue Doppler imaging (TDI)
- **Principle:** the same Doppler, but tuned to the **muscle**. Blood is fast with a weak signal; muscle is **slow (about 10 cm/s or less) with a strong signal**. TDI filters out the high velocities and amplifies the low ones (lecture).
- **Spectral (pulsed) TDI:** gate on the lateral mitral, septal or tricuspid annulus in a four-chamber view. Online; peak velocities. **Colour TDI:** offline, several segments, needs a high frame rate.
- **Waves:** **s′ (Sa)** systole, towards the apex, above the baseline; **e′ (Ea)** early diastolic relaxation; **a′ (Aa)** atrial contraction, both below. Fetus: **a′ > e′**.
- **Derived:** **E/e′** (blood E ÷ muscle e′) ≈ filling pressure; **MPI′** (tissue-Doppler MPI) from the same beat.
- **In early FGR:** **reduced annular velocities**, which TDI detects more sensitively than conventional echo (Comas et al., AJOG 2010, Barcelona, **verify**).
- **Limitations:** angle-dependent; one point; **velocity is affected by whole-heart translation and tethering** (a point can move because its neighbour pulls it), which is why **strain** (2 points) was developed (point m); the machine needs the TDI option; frame rate.
- Analogy: a car's speedometer (velocity), compared with the odometer (MAPSE = distance).

### L1-m. Strain, strain rate and 2D speckle tracking (deformation)
- **Velocity (TDI) = 1 point; deformation = 2 points** (lecture). Strain = % change in length between 2 points: (L − L0)/L0 × 100. In systole the segment shortens, so longitudinal strain is **negative** (more negative = better). **Strain rate** = speed of the deformation (s⁻¹).
- **Why it exists:** velocity is contaminated by whole-heart translation and tethering; strain measures what the muscle itself does → **regional** function.
- **How:** (1) TDI-derived strain (angle-dependent); (2) **2D speckle tracking**: software tracks the natural grey-scale speckles frame by frame on a B-mode clip, gives global and segmental strain (colour curves per segment, as in the lecture slide).
- **In the lecture:** among the **earliest** parameters to change ("first are muscle changes"), BUT offline only, high technical requirements, long learning curve, not obtainable in all fetuses, special software, limited clinical applicability.
- **Fetal difficulties (evidence):** see [06](06-evidence-why-speckle-tracking-is-difficult.md): ≥80 fps / ≥40 frames per cycle, no ECG, small heart and fast FHR, vendor/software variability, conflicting FGR results.
- **For the review:** strain is part of the hypothesis ("speckle tracking may detect subclinical impairment earlier"). Extraction fields: software/vendor, fps, ROI, feasibility %, ICC, GLS values in FGR vs controls.
- Analogy: a rubber band. TDI says how fast one end moves; strain says how much the rubber band itself shortened.

### L1-n. Limitations of applying adult techniques to the fetus (lecture part 3)
All the parameters come from adult cardiology. The fetal limitations, in the lecture's order:
1. **Fetal position**: the fetus lies however it wants, so the angle and views may be poor.
2. **Fetal movement** (plus maternal breathing).
3. **Small heart**: a few mm per wall, so small errors matter (worst for TDI gate and ROI).
4. **High FHR (120–160 bpm)** → **high frame rate** needed; zoom and narrow sector.
5. **No ECG**: adult algorithms time the cycle from the ECG; in the fetus the phase is estimated from the images (valve clicks, M-mode, Doppler).
6. **Need for pathophysiological understanding**.
7. **Processing and algorithm differences** between vendors and software.
8. **Myocardium matures and geometry changes with GA**, so GA-specific reference ranges (z-scores/centiles) are needed.
- **However:** strict criteria plus trained operators → **reliable and reproducible**.
- **Physiology example:** first trimester, stiff heart → a reversed DV a-wave can be normal; third trimester → abnormal.
- "Use them wisely, not every parameter in every fetus" (next lesson, M5 L4).
- **For the review:** these limitations go into the **Discussion** (limitations of the evidence) and into the extraction fields (GA at scan, operator training, reproducibility/ICC, feasibility, use of GA-adjusted z-scores).



========================================
# FILE: 05-mpi-consultant-summary.md
========================================

# The Myocardial Performance Index (MPI): a consultant-level summary

Written on 2026-12-14 at the user's request, in English, at the level a senior fetal medicine consultant would teach. It is **not** written by, or attributed to, any named clinician. Sources: lecture L1 (Crispi, FMB Module 5) and the general literature. References marked **(verify)** must be checked against the original paper before they are cited in the research.

---

## 1. Definition

The myocardial performance index (MPI), or **Tei index**, is a Doppler-derived index of **global ventricular function**. It relates the time the ventricle spends in **isovolumetric** activity, when it generates or dissipates pressure without moving blood, to the time it spends **ejecting**:

> **MPI = (ICT + IRT) / ET**

| Interval | Definition | Physiology |
|---|---|---|
| **ICT**: isovolumetric contraction time | Atrioventricular valve closure → semilunar valve opening | Systolic: time to build enough pressure to open the outflow valve |
| **ET**: ejection time | Semilunar valve opening → closure | Systolic: duration of ejection |
| **IRT**: isovolumetric relaxation time | Semilunar valve closure → AV valve opening | Diastolic: active, energy-dependent relaxation |

Because it combines systolic (ICT, ET) and diastolic (IRT) intervals, the MPI is a **global** index. A **higher value means worse function**: more time is spent in non-ejecting work for each unit of ejection.

## 2. Why it works

- **Independent of geometry:** it is a ratio of times, so it needs no volume assumptions. This is an advantage in the small, spherical and changing fetal ventricle.
- **Largely independent of heart rate** within the physiological fetal range, since the intervals scale together. Measurements should still be taken at a stable FHR.
- **Sensitive to early dysfunction:** impaired relaxation prolongs the IRT, and impaired contractility prolongs the ICT and shortens the ET. These changes appear before ejection fraction or cardiac output fall.

## 3. Acquisition: the modified MPI (left ventricle)

The fetal literature uses the **modified MPI (Mod-MPI)** described by Hernández-Andrade et al. (2005, **verify**). It uses the **valve clicks** as landmarks, which markedly improves reproducibility.

**Standardised technique (left ventricle):**
1. **View:** apical or transverse four-chamber view, or a five-chamber view, with the interventricular septum roughly parallel to the beam.
2. **Sample volume:** pulsed-wave Doppler on the **lateral wall of the ascending aorta, just below the aortic valve, close to the mitral valve**, so that **mitral inflow (E/A, above the baseline) and aortic outflow (below it)** are recorded in **one** spectral trace. Use a sample volume of about 3–4 mm.
3. **Insonation angle:** < 30°.
4. **Machine settings:** fast sweep speed (about 15 cm/s) to spread the cycle; low wall-motion filter (about 300 Hz) so the valve clicks are visible; E/A and aortic waves clearly separated; minimal gain.
5. **Conditions:** fetal rest, **no fetal breathing or movement**, stable heart rate.
6. **Caliper placement**, at the **beginning of each click**:
   - **ICT:** start of the mitral closing click → start of the aortic opening click
   - **ET:** start of the aortic opening click → start of the aortic closing click
   - **IRT:** start of the aortic closing click → start of the mitral opening click
7. **Average 3 cardiac cycles.** Report each interval in ms as well as the index.

**Right ventricle (RV-MPI):** tricuspid inflow and pulmonary outflow are anatomically separated, so they are traditionally recorded in two acquisitions with matched heart rates. Single-image and **tissue Doppler MPI′** (annular, from s′, e′ and a′ timings) variants exist. The right ventricle is particularly relevant in **twin-to-twin transfusion** and in **late gestation**.

## 4. Interpretation

- **Reference ranges are gestation-dependent** and differ between studies, mainly because of technique. Use ranges built with the **same standardised technique** (e.g. Cruz-Martínez et al., Fetal Diagn Ther 2012, 11–41 weeks, **verify**), expressed as centiles or z-scores. A single fixed cut-off is not recommended.
- **Read the components, not just the ratio.** Two fetuses with the same MPI can have different physiology:
  - **↑ IRT:** impaired relaxation (diastolic). This is **typically the earliest change in placental insufficiency**.
  - **↑ ICT:** impaired contractility (systolic).
  - **↓ ET:** reduced stroke volume, or increased afterload/heart rate.
- **Global, not specific:** an abnormal MPI says **that** the ventricle is dysfunctional, not **why**. It should be integrated with other parameters (E/A, DV, annular displacement and velocities, cardiac morphometry) and the clinical context.

## 5. Clinical applications

| Condition | Typical finding | Relevance |
|---|---|---|
| **Early-onset FGR** | ↑ LV and RV Mod-MPI, mainly from **prolonged IRT**; rises with severity stage (Crispi 2008, **verify**) | Detects **subclinical dysfunction**. It may be abnormal **before DV deterioration**, and is associated with **perinatal death** (Barcelona group, **verify**). It is the core of this research |
| Late-onset FGR / SGA | ↑ MPI even with a normal UA PI (Cruz-Martínez 2011, **verify**) | Cardiac involvement in apparently "mild" disease |
| TTTS recipient | ↑ **RV** MPI, RV hypertrophy, tricuspid regurgitation | Used in staging and pre/post-laser assessment |
| Maternal diabetes | ↑ MPI, septal hypertrophy | Diastolic dysfunction |
| Fetal anaemia, tachyarrhythmia, congenital heart block, infection | ↑ MPI | Monitoring |
| Preeclampsia, ART pregnancies | Subtle changes | Research / cardiovascular programming |

## 6. Strengths and limitations

| Strengths | Limitations |
|---|---|
| Available on **any machine**, with no special software | **Operator- and setting-dependent**: sweep speed, wall filter, gain, sample size |
| **Sensitive**: abnormal earlier than EF, cardiac output and DV | **Non-specific**: global; it cannot separate systolic from diastolic without the components |
| Geometry-independent; reproducible with the **click-based technique** | **Reference ranges are heterogeneous** across studies |
| Can be measured serially | Needs fetal rest; difficult with movement or breathing, a high BMI, or an unfavourable position |
| Prognostic value in early FGR | Not yet integrated into **management protocols**: delivery is still timed by DV and cCTG/STV (TRUFFLE, **verify**) |

## 7. Take-home messages

1. **MPI = (ICT + IRT) / ET**: a **time-based, global** index; **higher is worse**.
2. Use the **modified MPI**: one Doppler trace, **valve clicks**, standardised settings, the average of 3 cycles.
3. Always **report the components**. In placental insufficiency the **IRT** is usually the first to lengthen, reflecting **diastolic dysfunction first**.
4. It is a **sensitive, early** marker of subclinical cardiac dysfunction in **early-onset FGR**, which may precede venous Doppler deterioration. Its role in **timing delivery** has **not** been established.
5. Interpret it **against gestation-specific, technique-matched reference ranges**, and **integrate** it with other functional and Doppler parameters.

## 8. How this feeds the research

- **Theoretical framework:** sections 1–4 (definition, physiology, technique).
- **Results tables:** for each included study, record whether it used the modified technique, LV or RV, the reference range used, the components reported, the timing relative to UA/DV changes, and the outcome prediction (AUC, OR).
- **Discussion:** the strengths and limitations in section 6, especially the heterogeneity of techniques and reference ranges and the lack of a management role.



========================================
# FILE: 06-evidence-why-speckle-tracking-is-difficult.md
========================================

# Evidence: why fetal speckle tracking (2D-STE) is difficult

User's request (2026-12-14): «أبحت في الإنترنت و علي واقع fetal. Editing و evidence — لماذا spackle صعب». Gathered by web search on 2026-12-14. The figures come from search-result summaries of the papers; **read the full text before citing**.

## The lecture's statement (L1, Crispi)
"Early altered, but difficult to obtain. Always measured **offline**, a lot of **technical requirements**, **high learning curve**, cannot be taken in all fetuses, **special software** needed, clinical applicability not easy."

## Evidence, reason by reason

| # | Reason | Evidence | Source |
|---|---|---|---|
| 1 | **Frame rate**: the fetal heart beats about 140/min, so the software needs enough frames per cycle | Feasibility threshold **≥ 80 frames/s and ≥ 40 frames per cardiac cycle**. Published loops vary widely in frame rate | PLOS One 2024 pilot at 16 weeks (PMC11023584); 2D wall-motion-tracking study (PMC5301653 / Thieme 10.1055/s-0042-124501) |
| 2 | **Not angle-independent in the fetus**, contrary to its main advertised advantage in adults | Angle of insonation and frame rate both affect fetal GLS. "STE **cannot be considered an angle-independent modality during fetal life**" | J Am Soc Echocardiogr 2020, "Fetal Speckle-Tracking: Impact of Angle of Insonation and Frame Rate on GLS" (PubMed 32423727) |
| 3 | **Feasibility**: small heart, high rate, fetal movement, position | Success only **36% at 12–14 weeks** in one study. The FetalHQ pilot found feasibility "**currently limited**" | PLOS One 2024 (PMC11023584); FetalHQ pilot (PMC12072203) |
| 4 | **Different vendors and software give different numbers** | Systems used: **VVI (Siemens), TomTec, EchoPAC (GE), WMT (Toshiba)**, plus FetalHQ (GE): "limits the comparability of results". "Little evidence" comparing software. A dedicated 2-software reproducibility study exists | J Clin Med 2025 FetalHQ (PMC12112619; mdpi.com/2077-0383/14/10/3301); Fetal Diagn Ther 2024 (10.1159/000541007); PubMed 39159614 |
| 5 | **Settings change the result** | The **ROI width** significantly changes fetal strain values, so it needs standardising | Int J Cardiovasc Imaging 2021 (10.1007/s10554-021-02455-1) |
| 6 | **Reproducibility varies by parameter** | FetalHQ: **good** (ICC 0.75–0.9) for some LV segmental strain indices, **poor (ICC < 0.5)** for others. "Prone to **operator-dependent** errors at various stages" | J Clin Med 2025 (PMC12112619) |
| 7 | **Published data are inconsistent** | "Very inconsistent with partially massively differing strain and strain-rate data" | Wall-motion-tracking study (PMC5301653) |
| 8 | **No fetal ECG; offline; learning curve** | Cycle timing must be set manually from valve events or images. Step-by-step training papers exist. **No study quantifying the learning curve was found** | J Ultrasound Med 2016, "2D Speckle Tracking of the Fetal Heart: A Practical Step-by-Step Approach" (PubMed 27353066) |

## Directly relevant to the research (FGR)
- **Systematic review:** "Two-dimensional speckle tracking echocardiography in fetal growth restriction: a systematic review." *Eur J Obstet Gynecol Reprod Biol* 2020;254:87–94. **Key paper for the research: read it.**
- **Conflicting result:** the FetalHQ pilot found **no significant strain difference** between normal pregnancies and pregnancies with FGR or diabetes (PMC12072203). Report this in the **Discussion** as conflicting evidence plus a feasibility limitation.
- Possible solution under study: **4D / e-STIC** acquisition to improve reproducibility (Bologna 2022 review; cris.unibo.it). Not yet conclusive.

## Use in the written review
- **Discussion → limitations of the evidence:** heterogeneity in vendor and software, frame rate, ROI and definitions; variable reproducibility; feasibility; conflicting FGR results.
- **Extraction table fields to add:** vendor and software, frame rate (fps), ROI settings, GA at scan, feasibility (% analysable), reproducibility (ICC).

## Adult vs fetal speckle tracking (user asked 2026-12-14: «هل specie tacking for adult»)
- **Yes: STE was developed and validated in adult cardiology** (mid-2000s) and is in **routine clinical use** there. Lecture L1: "all these parameters were described in adult cardiology and are being tried to be applied in fetal cardiology".
- **Adult clinical uses** (general knowledge, verify before citing): GLS as an early marker of LV dysfunction with preserved EF; **cardio-oncology** (a relative GLS fall of more than about 15% from baseline suggests cardiotoxicity, ASE/EACVI consensus); cardiomyopathies (HCM, **amyloidosis "apical sparing"**); valve disease; heart failure with preserved EF; ischaemia.
- **Adult normal GLS** is about **−18% to −20%** or more negative (more negative = better). It is vendor-dependent; the EACVI/ASE/industry task force worked on standardisation.
- **Why it works in adults but is hard in fetuses:**

| | Adult | Fetus |
|---|---|---|
| ECG for timing | ✅ Yes | ❌ No |
| Heart size | Large | Very small (mm) |
| Heart rate | 60–80 | 120–160, so a higher frame rate is needed |
| Position / movement | The patient lies still and holds their breath | The fetus moves and breathes; position is not controllable |
| Standardisation | Task force, consensus normal values | Not standardised; inconsistent data |
| Clinical use | Routine | Mostly research |



========================================
# FILE: 07-innovation-idea-early-cardiac-marker.md
========================================

# Innovation idea: an earlier marker of cardiac compromise in early FGR

User's question (2026-12-14): «لو كنت fetal medicine consultant و مخترع و خبير سونار، ونبي نطلع طريقة جديدة لقياس والتنبؤ بحالات تأخر القلب في IUGR قبل أي parameter أخرى، ماذا ستكون».

**Status: a hypothesis by Claude. It has NOT been validated.** Use it in the review only as a "future research" proposal in the Discussion, which also supports the rubric's "originality" (0.5).

## The idea in one line
**An automated, afterload-adjusted, personal-trajectory index of longitudinal function**, measured from a routine four-chamber clip and timed with a non-invasive fetal ECG:

> **"Load-adjusted longitudinal function trajectory" (working name: LALF-T)**

## The 4 building blocks, and why each one
1. **Measure what fails first: longitudinal, diastolic.** Lateral annular displacement (MAPSE/TAPSE) and the **tissue Doppler IRT′** (isovolumetric relaxation time from the annulus). L1: muscle → times → volume; longitudinal before radial; diastole before systole.
2. **Adjust for the load the heart is facing.** Divide the cardiac value by a placental afterload measure (e.g. **MAPSE z-score / UA PI MoM**). The same MAPSE means different things under a normal vs a very high placental resistance. This is a "ventricular–placental coupling" idea: dysfunction **relative to the load** may show up before the absolute value leaves the normal range.
3. **Follow each fetus against itself (trajectory), not only a population cut-off.** Serial scans every 1–2 weeks. The **slope of decline** from the fetus's own baseline is the signal. Cross-sectional cut-offs miss early change in a fetus that started high-normal.
4. **Fix the technical bottlenecks:**
   - **Non-invasive abdominal fetal ECG** to time the cardiac cycle (the main missing piece in fetal TDI/STE).
   - **AI automation:** tracking the annulus from a standard four-chamber cine loop (like the automated MPI tools), which removes caliper subjectivity and makes it feasible in routine care. No offline speckle software needed.

## How it would be tested (study design)
- **Design:** prospective longitudinal cohort; early-onset FGR (Delphi, < 32 w) plus GA-matched controls.
- **Protocol:** serial scans every 1–2 weeks to delivery: LALF-T, mod-MPI, MAPSE/TAPSE, TDI, UA/MCA/CPR, DV, cCTG STV.
- **Primary endpoint:** **time lead**, meaning how many days before DV a-wave absence/reversal (or STV abnormality) LALF-T becomes abnormal.
- **Secondary:** prediction of adverse perinatal outcome (stillbirth, neonatal death, severe morbidity), AUC compared with MPI and DV, reproducibility (ICC), feasibility (%), and post-natal cardiac remodeling at follow-up.
- **Validation:** derivation and external validation cohorts. The index must be validated before any management change.

## Honest limitations
- Untested; the AI and fetal-ECG components need engineering and validation.
- Afterload adjustment by UA PI is a simplification (placental resistance is not the only load).
- Serial design means more visits and cost.
- Any new marker must show it **changes management and outcome**, not only that it is earlier.

## Where it fits in the user's review
**Discussion → "Future directions":** the evidence shows that longitudinal and diastolic parameters change early but suffer from technical heterogeneity (STE) and non-specificity (MPI). A proposal: automated, ECG-timed, load-adjusted, serial longitudinal indices.



========================================
# FILE: 08-research-methods-expert-analysis.md
========================================

# Research Methods lectures: expert analysis, applied to this project

Analysis of [L2, study design](lecture-02-research-methods-study-design-transcript.md) and [L3, draft and present the proposal](lecture-03-research-methods-draft-and-present-proposal-transcript.md), written by Claude on 2026-12-14. These are **notes, not a replacement** for the verbatim transcripts. The user has deferred the point-by-point explanation.

## A. L2, study design: what matters for this review

1. **Chain:** observation → hypothesis → objective → design. Our project: hypothesis = "cardiac dysfunction may precede Doppler deterioration in early FGR"; objective = synthesise the evidence.
2. **The primary studies we will include are almost all observational.** Most are **cohort** (exposure = FGR, outcome = cardiac parameters; this is the lecturer's own example, "IUGR fetuses develop cardiac changes"); some are case–control or cross-sectional (FGR vs AGA at one scan). **No RCT is possible** (FGR can't be randomised). So the review can claim **association, not causality**. Say this in the Discussion.
3. **Confounding and selection bias** (the coffee and smoking example) in our field: gestational age at scan, FGR severity or Doppler stage, preeclampsia, steroids, fetal heart rate, operator. Extract **GA matching of controls** and **adjustment**.
4. Expected extraction field: **study design** for each paper (prospective or retrospective; cohort, case–control or cross-sectional; longitudinal or single scan). Risk of bias: e.g. the **Newcastle–Ottawa Scale** (confirm with the tutor).
5. **"Do a good literature review first, and add something new"**: our added value is to focus on **early-onset** FGR only, on the **temporal sequence** of cardiac vs DV/Doppler changes, and on a **feasibility/reproducibility table** for MPI vs speckle tracking.
6. Terminology note: the lecturer calls case–control "usually cross-sectional". In epidemiology, a cross-sectional study is its own design. Use standard terms in the thesis.
7. A gap in the transcript (between parts 2 and 3) is noted in the file.

## B. L3, proposal: mapping onto the FMB final work

| Proposal element (lecture) | In our literature review (FMB structure) |
|---|---|
| Background ("2–3 pages" for a proposal) | **Theoretical framework, ≤ 10 pages** (FMB rule wins). Use headings: why it matters / what we know / what is unknown / aim |
| Hypotheses: main + specific | Main hypothesis + 2–3 specific (e.g. MPI is abnormal before DV; speckle-tracking strain is altered in early FGR; cardiac parameters predict adverse outcome) |
| Objectives: main + secondary | Same structure, each one answered in the Results |
| Methodology: design, period, setting, selection criteria, sample size, ethics, outcome definitions, procedures | Design = systematic-style review (PRISMA); period = search dates (last ~10 years); "setting" = databases (PubMed, Embase, Cochrane…); selection = inclusion/exclusion (early FGR < 32 w, Delphi definition, singletons, human, echo parameter reported); "sample size" = number of studies (PRISMA flow); ethics = not needed for a review (state it; confirm); **outcome definitions** = exact definition and formula of each parameter (MPI, modified MPI, TAPSE, s′, GLS…); procedures = search strings, screening, extraction, quality appraisal |
| Statistical analysis plan | Narrative synthesis ± meta-analysis if enough homogeneous studies (SMD, I²). Confirm with the tutor |
| Gantt / time schedule | Below |
| Budget | Not relevant (just Zotero/Mendeley, which are free) |
| Title and abstract **last** | Abstract ≤ 350 words, structured, written last. Title already given by FMB; keywords: fetal growth restriction, early-onset, cardiac function, MPI, speckle tracking |

**Writing order (lecture):** methods first → hypotheses/objectives → background → analysis → title and abstract last.
**Common mistakes (lecture) → our rules:** copying sentences (= **plagiarism = expulsion** under FMB); no fixed scheme; **inconsistency between sections** (each objective needs a result and a conclusion); poor English → proofread.
**Reference manager:** Zotero or Mendeley with the **Vancouver** style.

## C. Draft Gantt (deadline 17 March 2027), to be confirmed with the user

| Weeks | Work |
|---|---|
| Dec 2026 (to ~3 Jan) | Finish the lectures and basics; final hypothesis and objectives; protocol (PICO, search strings) |
| Jan wk 1–3 | Database search, de-duplication, title/abstract and full-text screening (PRISMA) |
| Jan wk 4 – Feb wk 2 | Data extraction and quality assessment; tables |
| Feb wk 3 – Mar wk 1 | Write M&M → Results → framework → Discussion → Conclusions |
| Mar wk 1–2 | Abstract, title, formatting (Arial 12, margins, Vancouver), plagiarism self-check; **submit by 17 Mar** |

## D. Presentation (end of L3)
Concise background, aim, methods, results; **40% empty space**; standard fonts; **1 minute per slide**; don't read the slides; practise with a timer. **Open question:** does FMB require an oral defence or a poster of the final project?

## E. L4, critical literature review: applied to our project (added 2026-12-14)

**Critical appraisal = validity + results + relevance** for every paper we include.

1. **Research question (PICO/PECO), not too broad and not too narrow (draft):**
   - **P:** singleton fetuses with **early-onset FGR** (diagnosed < 32 weeks; Delphi criteria where possible)
   - **E/I:** fetal echocardiographic assessment of cardiac function (MPI/modified MPI, E/A, DV, MAPSE/TAPSE, TDI, strain/speckle tracking, CO)
   - **C:** gestational-age-matched AGA fetuses (and/or late FGR)
   - **O:** differences in the cardiac parameters; temporal relation to Doppler/DV deterioration; prediction of adverse perinatal outcome
   - Draft question: *"In fetuses with early-onset FGR, which cardiac-function parameters are altered, when relative to Doppler deterioration, and do they predict adverse perinatal outcome?"*
2. **Databases:** PubMed/MEDLINE + Embase (+ Cochrane, Scopus/WOS if available).
3. **Draft PubMed string (to be tested and refined):**
   `("fetal growth retardation"[MeSH] OR "fetal growth restriction" OR FGR OR IUGR OR "intrauterine growth restriction") AND (heart OR cardiac OR "myocardial performance index" OR "Tei index" OR "speckle tracking" OR strain OR "tissue Doppler" OR TAPSE OR MAPSE OR echocardiograph*) AND (fetus OR fetal OR prenatal)`
   Limiters: humans, English, last ~10 years (2016–2026; confirm with the tutor).
4. **Selection:** title/abstract first → full text (as the lecture says). Record the numbers for the **PRISMA flow diagram**.
5. **Reading order (lecture):** abstract → methods → results → introduction/discussion.
6. **Literature table (Excel), adapting the lecture's columns:** No. (= PDF file number) | title | journal (+ IF) | year | first author / group / country | article type (O/R/L) | design (prospective/retrospective; cohort/case-control/cross-sectional) | P: FGR definition, GA at diagnosis and at scan, n FGR / n controls | parameters and technique (MPI original/modified, vendor/software, fps, ROI) | main results | association with Doppler/DV and timing | perinatal outcome | feasibility / ICC | strengths | weaknesses | **mark** (quality score, e.g. NOS) | notes (**bold** key terms).
7. **Checklists:** PRISMA 2020 (our reporting), NOS or similar (quality of the included studies).



========================================
# FILE: 09-research-roadmap-from-lectures.md
========================================

# Our research roadmap (the method we follow), built from the FMB Research Methods lectures

**User's decision (2026-12-14):** «خزن المحاضرة و أستفيد منها و تعامل معها بكل دقة لانه ح نمشوا بيها في البحت و كيف تساعدنا». We follow these lectures **exactly** when doing the research. The main guide is [L4, critical literature review](lecture-04-research-methods-critical-literature-review-transcript.md), supported by [L2, study design](lecture-02-research-methods-study-design-transcript.md) and [L3, proposal](lecture-03-research-methods-draft-and-present-proposal-transcript.md). FMB's own rules ([02](02-course-requirements.md)) take priority where they differ. Analysis: [08](08-research-methods-expert-analysis.md).

Every step quotes the lecture's own words, then says what we do and what it produces in the final work.

| Step | Lecture says (source) | What we do | Output in the final work | Status |
|---|---|---|---|---|
| 0 | "critical appraisal… validity, results, and relevance" (L4) | Judge every paper on these 3 | Quality/"mark" column, Discussion | Rule |
| 1 | "define our research question… not too broad… not too specific" (L4); observation → hypothesis → objective (L2) | Final PICO question, main + specific hypotheses, main + secondary objectives (L3) | Hypothesis and objectives section | Draft in 08 §E. **Task 6** |
| 2 | "choose an appropriate database… Embase or Medline… PubMed" (L4) | PubMed + Embase (+ Cochrane/Scopus if accessible) | M&M: information sources | To do. **Task 7** |
| 3 | "keywords… parentheses… OR, AND… subject headings, and limiters… language… date… article type" (L4) | Build and test the search string; limiters: humans, English, ~last 10 years (FMB) | M&M: search strategy (full string in an annex) | Draft string in 08 §E. **Task 7** |
| 4 | Start "more ambitious", then restrict; "not too many" filters (L4) | Run a broad search, record the numbers, then apply the inclusion/exclusion criteria | PRISMA flow diagram (identified → screened → included) | To do |
| 5 | Credibility: "impact of the journal, the year… the type of study, the group"; peer review (L4) | Record the journal and IF, year, group, design | Literature-table columns; a credibility factor in the Discussion | To do |
| 6 | "read at the beginning all the abstract… to see if an article is relevant" (L4) | Title/abstract screening, then full text | PRISMA numbers, reasons for exclusion | To do |
| 7 | Reading order: abstract → methods → results → introduction/discussion (L4); in methods check "sample size, research design, data collection, statistical analysis, and any potential bias" (L4) | Read every included paper in this order, taking notes | Extraction data | To do |
| 8 | Design hierarchy; observational = **association, not causality**; selection bias (L2) | Record each study's design; note confounders (GA, severity, PE, steroids) | Results table, Discussion (strength of evidence) | Rule |
| 9 | "create a table… synthesize and integrate all the findings… Excel… number = PDF in our folder… PICO… few words… bold" (L4) | Excel literature table with the columns in 08 §E. PDFs named by number in one folder | Results tables, Annex | To do. **Task 7** |
| 10 | "free available checklists… and diagrams" (L4) | PRISMA 2020 checklist and flow diagram; NOS for quality | M&M, Results, Annex | To do |
| 11 | Writing order: methods first → hypothesis/objectives → background → analysis → **title and abstract last** (L3) | Write in that order | All sections | **Task 9** |
| 12 | Background: why it matters, what we know, what is unknown, aim; headings; Zotero/Mendeley (L3) | Theoretical framework (≤ 10 pages, FMB); Zotero + Vancouver | Theoretical framework, references | **Task 9** |
| 13 | Statistical analysis plan, Gantt, "be realistic" (L3) | Narrative synthesis ± meta-analysis (tutor); Gantt in 08 §C | M&M: synthesis; our schedule | Confirm |
| 14 | Common mistakes: copying, no scheme, inconsistency, poor English (L3) | Own words (plagiarism = expulsion); every objective → result → conclusion; proofread | Whole document | Rule |
| 15 | "add something" new (L2) | Focus: early-onset FGR, timing vs Doppler/DV, a feasibility/reproducibility comparison (MPI vs strain), future directions | Relevance/originality (rubric 0.5 + 0.5) | Rule |
| 16 | Presenting: concise, 40% white space, 1 min/slide, practise (L3) | Only if FMB asks for a defence or poster | Presentation | Ask |



========================================
# FILE: search/search-log.md
========================================

# Search log (roadmap steps 1–4)

Started 2026-12-14 at the user's request («أبدا بحت»). Follows [09-research-roadmap-from-lectures.md](../09-research-roadmap-from-lectures.md) (L4: question → database → keywords → limiters → credibility → abstracts).

## Step 1. Working research question (draft PICO, from 08 §E)
- **P:** fetuses with FGR, focus **early-onset** (< 32 weeks)
- **E:** fetal echocardiographic cardiac-function assessment (MPI, E/A, CO, MAPSE/TAPSE, TDI, strain/speckle tracking…)
- **C:** gestational-age-matched AGA fetuses
- **O:** differences in the parameters; timing relative to Doppler/DV deterioration; prediction of adverse perinatal outcome

## Step 2. Database
- **Europe PMC REST API, restricted to MEDLINE records (`SRC:MED`)**, i.e. the same records as PubMed. This was used because PubMed itself is not reachable from this environment (scripts get reCAPTCHA).
- **Still to do:** run the same search **in PubMed itself and in Embase**, from the user's browser or the university library (Embase needs an institutional login). Record the counts in the table below.

## Step 3. Search string (run 2026-12-14)
File: [query-europepmc-2026-12-14.txt](query-europepmc-2026-12-14.txt)
- Block 1, FGR: "fetal growth restriction" OR "fetal growth retardation" OR "intrauterine growth restriction" OR "intrauterine growth retardation" OR FGR OR IUGR OR "small for gestational age"
- AND block 2, cardiac: "cardiac function" OR "myocardial performance index" OR "Tei index" OR "speckle tracking" OR strain OR "tissue Doppler" OR TAPSE OR MAPSE OR "annular plane systolic excursion" OR echocardiograph* OR "cardiac remodeling/remodelling" OR "cardiac output" OR "ventricular function" OR "diastolic function" OR "systolic function"
- AND block 3, fetal: fetal OR fetus OR fetuses OR prenatal OR "in utero"
- All in title/abstract.

## Step 4. Numbers (PRISMA "identification")

| Stage | Records |
|---|---|
| All years, all sources (Europe PMC) | 561 |
| + 2016–2026 (FMB: last ~10 years) | 368 |
| + English | 347 |
| + MEDLINE only | **343** ← screening set |

Of the 343: 48 reviews, 11 systematic reviews, 7 meta-analyses, 9 case reports; ~55 mention animals (to exclude); 4 without abstract. Year range: 14 (2016) to 57 (2026).
Records with abstracts: [records-2026-12-14.csv](records-2026-12-14.csv) (column `No` = future PDF number, as in L4).

## ⚠️ Key finding: existing systematic reviews (L2: "know what has been done… add something")

| Year | Review | Scope | Gap left for us |
|---|---|---|---|
| 2020 | van Oostrum, EJOGRB 254:87 (PMID 32950891) | 2D speckle tracking in FGR: only 4 studies, heterogeneous, GA 30–38 w | Very little early-FGR STE data; mostly late |
| 2024 | Czapska & Kosińska-Kaczyńska, J Clin Med (PMID 39518608) | MPI + Doppler, **FMB FGR definition**, 6 studies; MPI may become abnormal before DV/aortic isthmus | MPI only |
| 2025 | Deng et al., BMC Pregnancy Childbirth (PMID 41219875) | MPI in **SGA**, 35 studies; raised MPI → OR 3.71 for adverse outcome | SGA, not early FGR; MPI only |
| 2026 | D'Amico, D'Antonio et al., Prenat Diagn (PMID 42026684) | Cardiac function in FGR (Delphi), 15 studies: SI, TAPSE/MAPSE, CO, E/A, MPI | **Not split early vs late**, no strain, no timing, no outcome prediction |
| 2026 | Sirico et al., UOG (PMID 42113889) | Left and right MPI, 15 studies; subgroup early vs late (early: non-significant trend to worse) | MPI only |
| 2026 | Kempener et al., AOGS (PMID 41474107) | **Maternal** haemodynamics | Not fetal heart |

**Implication (Claude's proposal; to confirm with the user and the tutor):** our originality = **only early-onset FGR**, **all modalities** (conventional + MPI + TDI + MAPSE/TAPSE + strain/STE), with emphasis on (1) the **temporal sequence** of cardiac changes relative to Doppler/DV deterioration, (2) **prediction of adverse perinatal outcome**, and (3) a **feasibility/reproducibility** appraisal of each technique. The six reviews above must be cited and discussed. They also help us find primary studies (check their reference lists, i.e. "snowballing").

## Next step (5–6): title/abstract screening
Apply the inclusion/exclusion criteria to the 343 records and record the reason for each exclusion (for PRISMA).



========================================
# FILE: search/screening-title-abstract.md
========================================

# Title/abstract screening (roadmap steps 5–6)

Done 2026-12-14 at the user's request («أبدا في الفرز»). Screened by Claude on title and abstract, following L4 ("read at the beginning all the abstract… to see if an article is relevant"). Each record's decision is in the `Screen_TA` column of [records-2026-12-14.csv](records-2026-12-14.csv).

⚠️ **Single-reviewer screening by Claude.** Good practice (PRISMA) is a second reviewer: the user should check a sample, at least all the ✅ records and the 'late-onset' list, and say if anything is wrong. Borderline records were **kept** for full-text reading (when unsure, include).

## Criteria used (working version)
**Include for full text:** original human study; fetuses with FGR/SGA from placental insufficiency; **prenatal** cardiac function or structure measured by ultrasound/echo; compared with controls, across severity, or against outcome; early-onset, mixed or unclear onset.

**Exclude:** animal or lab; maternal heart or haemodynamics; postnatal-only assessment; twins (TTTS/sFGR); CHD or other diseases; not fetal cardiac function; normal-fetus reference studies (kept for methods); case reports, editorials, letters, retracted; **late-onset/term only** (kept as a comparator list for the Discussion); reviews and SR/MA (kept for background, discussion and reference-list searching).

## PRISMA numbers
| Stage | n |
|---|---|
| Records identified (MEDLINE via Europe PMC, 2016–2026, English) | 343 |
| Duplicates removed | 0 (one database so far) |
| Records screened | 343 |
| Records excluded | 297 |
| **Reports sought for full text** | **46** |

### Exclusion reasons
| Reason | n |
|---|---|
| maternal heart/haemodynamics or not fetal heart | 69 |
| animal | 53 |
| narrative review (keep for background) | 47 |
| not FGR or not fetal cardiac function | 32 |
| postnatal only | 30 |
| late-onset/term only (keep as comparator list) | 22 |
| SR/MA (keep for discussion & snowballing) | 12 |
| case report | 10 |
| twins | 10 |
| normal fetuses / reference ranges (keep for methods) | 5 |
| editorial/letter/erratum | 5 |
| retracted | 2 |

## ✅ candidate → full text (43)
| No | Year | First author | Journal | Title | Note |
|---|---|---|---|---|---|
| 5 | 2026 | Ozturk Agaoglu M | Int J Gynaecol Obstet | Association of fetal epicardial fat thickness with adverse perinatal outcomes and assessment of fetal cardiac function in fetal growth restriction. |  |
| 8 | 2026 | Roy MK | Fetal Diagn Ther | The Relationship between Cardiac Size and Shape Measurements and Cardiac Contractility in Intrauterine Growth-Restricted Fetuses. |  |
| 9 | 2026 | Rarbach J | J Perinat Med | Fetal growth restriction is associated with increased mechanical dyssynchrony and right-ventricular remodeling: a 2D speckle-tracking analysis. |  |
| 12 | 2026 | Ates C | BMC Pregnancy Childbirth | Assessment of fetal cardiac function using the modified myocardial performance index in fetuses with growth restriction: a prospective observational study. |  |
| 23 | 2026 | Xu T | Echocardiography | Divergent Right Ventricular Adaptation in Fetal Growth Restriction Subtypes Revealed by Quantitative Cardiac Profiling. |  |
| 24 | 2026 | Taksøe-Vester CA | Ultrasound Obstet Gynecol | Fetal cardiac remodeling in second trimester in pregnancies with pre-eclampsia and/or fetal growth restriction: deep-learning-based approach using population-wide data. |  |
| 34 | 2026 | Peng Y | Quant Imaging Med Surg | Diagnostic value of the myocardial performance index and doppler parameters in detecting fetal growth restriction in pregnancies complicated by hypertensive disorders. |  |
| 61 | 2026 | Tano S | Pediatr Res | Estimated fetal weight or gestational age: which is crucial for fetal cardiac evaluation? |  |
| 25 | 2025 | Zhu C | BMC Med | Machine learning-enhanced prediction of fetal growth restriction using fetal cardiac remodeling parameters. |  |
| 33 | 2025 | Arslanoğlu T | BMC Pregnancy Childbirth | The role of the Mod-MPI in identifying cardiac dysfunction in FGR fetuses stratified by umbilical artery flow abnormalities. |  |
| 48 | 2025 | DeVore GR | J Ultrasound Med | Assessment of Atrial Size, Shape, and Contractility in Growth-Restricted and Small-for-Gestational-Age Fetuses. |  |
| 52 | 2025 | Xiao L | Quant Imaging Med Surg | Assessment of fetal cardiac morphology and function in fetal growth restriction: insights from fetal heart quantification technology. |  |
| 59 | 2025 | Swami V | J Obstet Gynaecol India | Pulmonary Vein PI, Cardiac Function and Remodeling in SGA Fetuses`. |  |
| 41 | 2024 | Demircan T | J Clin Ultrasound | Ductus arteriosus diameters in fetuses with early- and late-onset fetal growth restriction. | ⭐ early-onset in abstract |
| 43 | 2024 | Domínguez-Gallardo C | Diagnostics (Basel) | Fetal Left Ventricle Function Evaluated by Two-Dimensional Speckle-Tracking Echocardiography across Clinical Stages of Severity in Growth-Restricted Fetuses. | ⭐ early-onset in abstract |
| 44 | 2024 | Zhang W | Quant Imaging Med Surg | Value of two-dimensional speckle-tracking echocardiography in evaluation of cardiac function in small fetuses. |  |
| 71 | 2024 | Putra M | J Ultrasound Med | Umbilical Vein Flows and Cardiac Size, Shape, and Ventricular Contractility in Fetuses With Estimated Weight Less-Than 10th Centile. |  |
| 72 | 2024 | Chen Y | BMC Pregnancy Childbirth | Evaluation of fetal heart size, morphology and function with fetal growth restriction using fetal HQ. |  |
| 81 | 2024 | Chen X | Int J Gen Med | Factors Predicting Fetal Growth Restriction and Fetal Cardiac Remodeling. |  |
| 58 | 2023 | Domínguez-Gallardo C | Diagnostics (Basel) | Longitudinal Behavior of Left-Ventricular Strain in Fetal Growth Restriction. |  |
| 62 | 2023 | Oluklu D | Int J Gynaecol Obstet | Assessment of fetal cardiac morphology and functional changes in early-onset and late-onset fetal growth restriction. | ⭐ early-onset in abstract |
| 73 | 2023 | Şimşek A | Anatol J Cardiol | Modified Myocardial Performance Index in Fetal Growth Disturbances as Diagnostic and Prognostic Adjunct. |  |
| 74 | 2023 | Wang W | J Obstet Gynaecol Res | Evaluation of fetal cardiac function in fetal growth restriction via fetal HQ analysis based on two-dimensional STI. |  |
| 106 | 2022 | Ziyu T. | Echocardiography | Assessment of left ventricular function by spatio-temporal image correlation in fetuses with fetal growth restriction. |  |
| 154 | 2022 | Lv M | Evid Based Complement Alternat Med | Ultrasound Multiparametric Assessment of the Impact of Hypertensive Disorders of Pregnancy on Fetal Cardiac Function and Growth and Development. |  |
| 198 | 2022 | Yakut K | J Matern Fetal Neonatal Med | Fetal epicardial fat thickness in fetal growth restriction; effects on fetal heart function and relationship with the severity of disease. |  |
| 79 | 2021 | Herling L | Ultrasound Obstet Gynecol | Automated quantitative evaluation of fetal atrioventricular annular plane systolic excursion. |  |
| 101 | 2021 | Palalioglu RM | Ginekol Pol | Investigation of fetal cardiac function using tissue doppler imaging in fetuses compromised by growth restriction. |  |
| 187 | 2021 | Vadivelu P | J Matern Fetal Neonatal Med | Improvement of cardiac function in fetuses with growth restriction following antenatal betamethasone administration: fact or artifact? |  |
| 165 | 2020 | Youssef L | Am J Obstet Gynecol | Fetal cardiac remodeling and dysfunction is associated with both preeclampsia and fetal growth restriction. |  |
| 191 | 2020 | van Oostrum NHM | Prenat Diagn | Right ventricular dysfunction identified by abnormal strain values precedes evident growth restriction in small for gestational age fetuses. |  |
| 206 | 2020 | Alici Davutoglu E | J Matern Fetal Neonatal Med | Modified myocardial performance index and its prognostic significance for adverse perinatal outcome in early and late onset fetal growth restriction. | ⭐ early-onset in abstract |
| 158 | 2019 | Zhang L | Echocardiography | Assessment of fetal modified myocardial performance index in early-onset and late-onset fetal growth restriction. | ⭐ early-onset in abstract |
| 161 | 2019 | Öcal DF | Echocardiography | Utility of the modified myocardial performance index in growth-restricted fetuses. |  |
| 199 | 2019 | Sharma B | J Obstet Gynaecol India | Assessment of the Cardiac Function in Intrauterine Growth-Restricted Fetuses and Appropriate for Gestational Age Fetuses. |  |
| 227 | 2019 | Bravo-Valenzuela NJM | Fetal Diagn Ther | Pulmonary Vein Flow Impedance: An Early Predictor of Cardiac Dysfunction in Intrauterine Growth Restriction. |  |
| 239 | 2018 | Henry A | Ultrasound Obstet Gynecol | Fetal myocardial performance index in assessment and management of small-for-gestational-age fetus: a cohort and nested case-control study. |  |
| 267 | 2018 | Nader ÂRL | Obstet Gynecol Int | Behaviour of the Foramen Ovale Flow in Fetuses with Intrauterine Growth Restriction. |  |
| 179 | 2017 | Krause K | J Perinat Med | Quantification of mechanical dyssynchrony in growth restricted fetuses and normal controls using speckle tracking echocardiography (STE). |  |
| 263 | 2017 | Rodríguez-López M | Ultrasound Obstet Gynecol | Descriptive analysis of different phenotypes of cardiac remodeling in fetal growth restriction. |  |
| 286 | 2017 | Bhorat IE | Eur J Obstet Gynecol Reprod Biol | Assessment of fetal myocardial performance in severe early onset pre-eclampsia (EO-PET) with and without intrauterine growth restriction across deteriorating stages of placental vascular resistance and links to adverse outcomes. | ⭐ early-onset in abstract |
| 201 | 2016 | Pedersen LH | Ultrasound Obstet Gynecol | Effect of corticosteroids on cardiac function in growth-restricted fetuses. |  |
| 268 | 2016 | Bui YK | J Matern Fetal Neonatal Med | Prominent coronary artery flow with normal coronary artery anatomy is a rare but ominous harbinger of poor outcome in the fetus. |  |

## ✅ related: cardiac function BEFORE FGR diagnosis (prediction) → full text (3)
| No | Year | First author | Journal | Title | Note |
|---|---|---|---|---|---|
| 6 | 2026 | Bütün Z | BMC Pregnancy Childbirth | Fetal ventricular contractility and birth outcomes: a prospective cohort study. |  |
| 7 | 2026 | Kılıç Ş | J Clin Ultrasound | Evaluation of the Fetal Myocardial Performance Index at Mid-Gestation for Prediction of Fetal Growth Restriction. |  |
| 288 | 2017 | Lee JY | Obstet Gynecol Sci | Prediction of pregnancy complication occurrence using fetal cardiac output assessments made by ultrasonography at 20 to 24 weeks of gestation. |  |

## late-onset/term only (keep as comparator list) (22)
| No | Year | First author | Title |
|---|---|---|---|
| 16 | 2026 | Reyhan Toptas G | Prospective Evaluation of Automated Right and Left Ventricular Myocardial Performance Index in Late-Onset Fetal Growth Restriction. |
| 19 | 2026 | Kaya Y | Intrapartum Fetal Compromise in Late-Onset Fetal Growth Restriction Using the Modified Myocardial Performance Index: A Prospective Cohort Study. |
| 22 | 2026 | Yavuz A | Noninvasive assessment of Doppler-derived estimated fetal interatrial pressure-gradient indices using ductus venosus and pulmonary vein velocities in late-onset fetal growth restriction: a prospective case-control study. |
| 32 | 2026 | Dur R | Renal artery pulsatility index and myocardial performance index are not related with adverse perinatal outcome in late onset fetal growth restriction. |
| 13 | 2025 | Lobmaier SM | Fetal cardiovascular function in a late-onset SGA and FGR cohort: CURIOSA study. |
| 18 | 2025 | Coutinho CM | Cardiovascular Adaptation in Fetal Growth Restriction: A Longitudinal Study From Fetuses at Term to the First Year of Life. |
| 66 | 2025 | Wanyonyi SZ | Fetal Myocardial Performance Index in the Late Third Trimester for the Prediction of Intrapartum Cardiotocographic Abnormalities. |
| 67 | 2024 | Dal Y | Fetal epicardial fat thickness and modified myocardial performance index in late-onset fetal growth restriction. |
| 134 | 2024 | Scholz AS | Association between Doppler assessment and secondary cesarean delivery for intrapartum fetal compromise in small-for-gestational-age fetuses. |
| 70 | 2023 | Devi G G | Role of global sphericity index in evaluation of fetal cardiac remodeling in late onset fetal growth restriction and small for gestational age fetuses. |
| 57 | 2022 | Turgut E | Comparison of cardiac morphology and function in small for gestational age fetuses and fetuses with late-onset fetal growth retardation. |
| 60 | 2022 | Turkyilmaz G | Fetal cardiac alterations in the late-onset growth-restricted fetuses: A prospective case-control study. |
| 89 | 2022 | Graupner O | Myocardial deformation analysis in late-onset small-for-gestational-age and growth-restricted fetuses using two-dimensional speckle tracking echocardiography: a prospective cohort study. |
| 136 | 2021 | Nguyen TTN | Assessment of myocardial performance index in late-onset fetal growth restriction. |
| 140 | 2021 | Semmler J | Influence of birth weight on fetal cardiac indices at 35-37 weeks' gestation. |
| 150 | 2021 | Marasciulo F | Preeclampsia and late fetal growth restriction. |
| 117 | 2019 | Kaya B | Comparison of fetal cardiac functions between small-for-gestational age fetuses and late-onset growth-restricted fetuses. |
| 155 | 2019 | Patey O | Perinatal changes in cardiac geometry and function in growth-restricted fetuses at term. |
| 157 | 2019 | Rizzo G | Hemodynamic factors associated with fetal cardiac remodeling in late fetal growth restriction: a prospective study. |
| 144 | 2018 | Perez-Cruz M | Cord Blood Biomarkers of Cardiac Dysfunction and Damage in Term Growth-Restricted Fetuses Classified by Severity Criteria. |
| 274 | 2017 | Valenzuela-Alcaraz B | Differential effect of assisted reproductive technology and small-for-gestational age on fetal cardiac remodeling. |
| 228 | 2016 | Cruz-Lemini M | Fetal cardiovascular remodeling persists at 6 months in infants with intrauterine growth restriction. |

## SR/MA (keep for discussion & snowballing) (12)
| No | Year | First author | Title |
|---|---|---|---|
| 1 | 2026 | D'Amico A | Cardiac Function in Fetal Growth Restriction: A Systematic Review and Meta-Analysis. |
| 30 | 2026 | Sirico A | Left and right myocardial performance indices in growth-restricted fetuses: systematic review and meta-analysis. |
| 84 | 2026 | Kempener BMJG | Hemodynamic changes in pregnancies with impaired fetal growth: A systematic review and meta-analysis. |
| 50 | 2025 | Deng B | Myocardial performance index in fetuses with small-for-gestational age in pregnancy: a systematic review and meta-analysis. |
| 76 | 2025 | Meireson E | Speckle Tracking Echocardiography in Twin Pregnancies and the Role of Global Longitudinal Strain and Peak Systolic Strain: A Systematic Review and Meta-Analysis. |
| 35 | 2024 | Czapska AH | The Significance of the Myocardial Performance Index and Fetal Doppler Abnormalities in Growth-Restricted Fetuses: A Systematic Review of the Literature. |
| 103 | 2024 | van de Meent M | Understanding changes in echocardiographic parameters at different ages following fetal growth restriction: a systematic review and meta-analysis. |
| 137 | 2024 | Noll ATR | Cardiac adaptation and malformation in twin-twin transfusion syndrome and selective fetal growth restriction: A systematic review. |
| 256 | 2023 | McDonnell P | Baseline heart rate in infants with prenatal alcohol exposure: A systematic review and independent analysis. |
| 289 | 2023 | Ma R | Pregnancy feasibility in women with mild pulmonary arterial hypertension: a systematic review and meta-analysis. |
| 128 | 2020 | van Oostrum NHM | Two-dimensional Speckle tracking echocardiography in Fetal Growth Restriction: a systematic review. |
| 297 | 2019 | Mottola MF | Is supine exercise associated with adverse maternal and fetal outcomes? A systematic review. |

## Next step (roadmap 7): full-text reading
Get the full texts of the ✅ records (open access where possible; others via the university library), number each PDF by its `No`, read in the L4 order (abstract → methods → results → intro/discussion), and decide final inclusion: **early-onset (< 32 w) data available?** Then fill the extraction table.



========================================
# FILE: extraction/README.md
========================================

# Full-text reading and data extraction (roadmap steps 7–9)

- One note per paper: `NNN-firstauthor-year.md` (NNN = the `No` in [../search/records-2026-12-14.csv](../search/records-2026-12-14.csv) = the PDF/XML number, as in L4).
- Summary table (opens in Excel): [extraction-table.csv](extraction-table.csv).
- Reading order (L4): abstract → methods → results → introduction/discussion. Appraise validity, results and relevance.

## Full-text availability of the 46 records (checked 2026-12-14)
- **Free in Europe PMC (17), downloaded to `../fulltext/`:** 6, 12, 24, 25, 33, 34, 43, 44, 52, 58, 72, 73, 81, 154, 158, 267, 288
- **Need the university library or the publisher (29):** 5, 7, 8, 9 (CC BY at the publisher), 23, 41, 48, 59 (in PMC but no full-text XML), 61, 62 ⭐, 71, 74, 79 (CC BY at the publisher), 101, 106, 161, 165, 179, 187, 191, 198, 199 (in PMC but no full-text XML), 201, 206 ⭐, 227, 239, 263, 268, 286 ⭐

## Progress
| No | Paper | Status |
|---|---|---|
| 043 | Domínguez-Gallardo 2024, LV strain across FGR stages | ✅ read → INCLUDE |



========================================
# FILE: extraction/043-dominguez-gallardo-2024.md
========================================

# No. 043: Domínguez-Gallardo C, et al. Diagnostics (Basel) 2024;14(5):548

**Fetal Left Ventricle Function Evaluated by Two-Dimensional Speckle-Tracking Echocardiography across Clinical Stages of Severity in Growth-Restricted Fetuses.** doi:10.3390/diagnostics14050548 · PMID 38473020 · PMC10931078 · CC BY 4.0 · full text: [../fulltext/043-PMC10931078.xml](../fulltext/043-PMC10931078.xml)
Read 2026-12-14 in the L4 order (abstract → methods → results → introduction/discussion).

## Credibility (L4)
- Journal: *Diagnostics* (MDPI), mid-impact, peer-reviewed. **Group:** Sant Pau, Barcelona (Llurba, Cruz-Lemini). Funding: public (ISCIII); Philips provided the software.

## Methods
- **Design:** prospective **longitudinal cohort**, single centre (Hospital Sant Pau, Barcelona), June 2018 – Dec 2021. Ethics approved.
- **Population:** singletons with EFW < 10th centile, classified by the Barcelona staging (Figueras & Gratacós 2014): SGA (3rd–10th, normal Doppler), FGR stage I (EFW < 3rd, or abnormal CPR/MCA/UtA), stage II (UA AEDF), III (UA REDF / DV PI > 95th / absent DV a), IV (reversed DV a). Excluded: twins, anomalies, maternal age < 18; birth weight ≥ 10th excluded after delivery.
- **n:** 44 enrolled → 40 analysed: **5 SGA, 30 FGR I, 5 FGR ≥ II**; 107 scans (average 2.5 per fetus).
- **GA:** mean 28.2 w at inclusion; first scan 31.2 / 30.9 / **28.7 w** (SGA / I / ≥ II). **Not split into early vs late onset**; the severe group delivered at 29.7 ± 3.1 w, so they are in practice early-onset.
- **Controls:** **no AGA group**; values compared with published GA-adjusted reference ranges (Z-scores).
- **Technique:** **2D-STE**, Philips Affiniti 70G / EPIQ 7W, C9-2 probe, 4-chamber view, **frame rate > 80 Hz (mean 104 ± 19 fps)**, 3–4 cycles, **offline**, aCMQ-QLab v4.7, manual cycle timing, LV only. Parameters: **LV GLS**, 6 segmental strains, EF. Experienced operators.
- **Statistics:** ANOVA + Bonferroni; linear mixed model for repeated measures (Tukey).

## Results
- **Feasibility: 100%** of acquisitions.
- **LV GLS Z-score at first scan:** SGA −1.85 ± 1.44; FGR I −2.54 ± 2.06; **FGR ≥ II −5.27 ± 2.43** (p < 0.05 vs SGA and vs I).
- **Longitudinal:** GLS significantly lower in FGR ≥ II across gestation (vs SGA p = 0.003; vs I p = 0.029); SGA vs I not different. SGA trended towards normal by birth.
- **Segments:** apical segments most affected (AAL significant); free-wall basal and mid segments slightly higher (compensation?).
- **EF:** worsened progressively only in FGR ≥ II.
- **Outcomes (descriptive only):** perinatal mortality 0% / 3.3% / 40%; NICU 20% / 22% / 100%. **No prediction analysis.**

## Introduction / discussion (authors)
- Subclinical cardiac dysfunction is **present from diagnosis**, even in mild FGR, and worsens with Doppler severity.
- Limitations they state: vendor-specific software, LV only, longitudinal strain only, small severe subgroup.

## Our appraisal
- **Validity:** prospective, well-phenotyped, high fps, Z-scores, single vendor (consistent). **Weaknesses:** very small severe group (n = 5); no concurrent AGA controls; onset not reported separately; no adjustment; single centre; sponsor-provided software.
- **Results:** a severity gradient in LV GLS that parallels the Doppler stage. It does **not** show that strain changes **precede** Doppler changes (cross-stage, not time-to-event).
- **Relevance to our question:** supports "subclinical dysfunction detectable by STE in FGR" and **severity dependence**; the severe (≥ II) subgroup approximates **early-onset**. Useful for the speckle-tracking feasibility table (100%, 104 fps, QLab).
- **Decision:** ✅ **INCLUDE** (mixed onset; record as "onset not separated, severe subgroup early"). **Quality (draft NOS): moderate.**



========================================
# FILE: extraction/extraction-table.csv
========================================

No,First author,Year,Journal,Country/group,Design,Onset reported,FGR definition,n FGR (by group),n controls,GA at scan (w),Parameters,Technique / vendor / software,fps,Feasibility,Key result,Relation to Doppler/timing,Outcome prediction,Strengths,Weaknesses,Quality (draft),Decision
043,Domínguez-Gallardo C,2024,Diagnostics (Basel),Spain – Sant Pau Barcelona,Prospective longitudinal cohort (single centre),Not separated; severe group delivered 29.7 w (≈early),Barcelona staging (Figueras-Gratacós 2014),40 (5 SGA / 30 stage I / 5 stage ≥II); 107 scans,None (reference Z-scores),28.2 mean at inclusion (first scan 31.2 / 30.9 / 28.7),LV GLS + 6 segmental strains + EF,2D-STE; Philips Affiniti/EPIQ; aCMQ-QLab 4.7; offline; LV only,104 ± 19,100%,LV GLS Z: SGA −1.85 / I −2.54 / ≥II −5.27 (p<0.05); apical segments most affected; EF ↓ only in ≥II,Gradient parallels Doppler stage; dysfunction present at diagnosis even stage I; does not show precedence,Descriptive only (perinatal death 0/3.3/40%),Prospective; longitudinal; well classified; high fps; Z-scores,n=5 severe; no AGA controls; onset not split; single vendor; no adjustment,Moderate,INCLUDE
