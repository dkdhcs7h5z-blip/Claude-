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
