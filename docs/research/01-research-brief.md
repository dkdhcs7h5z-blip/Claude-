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
