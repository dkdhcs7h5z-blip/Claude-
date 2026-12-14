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
