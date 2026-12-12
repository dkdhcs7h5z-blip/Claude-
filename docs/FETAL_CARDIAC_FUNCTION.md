# Fetal cardiac function: assessment techniques (lecture notes)

Structured notes from a lecture on how fetal cardiac function is measured (verbatim transcript: [research/lecture-01-fetal-cardiac-function-transcript.md](research/lecture-01-fetal-cardiac-function-transcript.md); research context: [research/README.md](research/README.md)). They are background for the roadmap item **fetal echocardiography report** ([ROADMAP.md](ROADMAP.md)) and are **not yet implemented** in the app. Where the transcript had speech-to-text errors or simplified something, the correction is in a **Note**.

> The lecture stops at the start of *myocardial motility*, the move from measuring blood flow to measuring the muscle itself. Tissue Doppler, 2D speckle tracking and 4D STIC strain are named but not yet covered (§7).

---

## 1. What the heart is for

The heart exists to **eject blood and keep organs perfused**. It has two jobs:

| Phase | What happens | Why it matters |
|---|---|---|
| **Diastole** | The muscle relaxes and the ventricle fills | A heart that contracts well but cannot fill ejects nothing useful |
| **Systole** | The muscle contracts and ejects blood | Contractility gets most of the attention, but relaxation matters just as much |

Every function parameter is measured in **diastole**, in **systole**, or across both (global).

## 2. How a fetal heart responds to an insult

Insults: infection, hypoxia (e.g. FGR), pressure overload, volume overload (e.g. TTTS recipient, anaemia).

```
Insult → Adaptation → Chronic adaptation → Subclinical dysfunction → Clinical cardiac failure
                                            (heart works differently,  (hydrops, death)
                                             no symptoms, fetus looks well)
```

- The heart first **adapts**. If the insult persists, it reaches **subclinical dysfunction**: the heart works differently and the fetus looks well.
- When it can no longer adapt it **fails**: hydrops, and death.
- **Order of failure:** **diastolic** parameters (compliance, relaxation) are affected first. **Systolic** parameters are affected later.

## 3. Directions of cardiac motion

| Motion | What it looks like | Fibres | Assessable in the fetus? |
|---|---|---|---|
| **Longitudinal** | The ventricle shortens from base to apex in systole and lengthens in diastole | Longitudinal, **subendocardial** | Yes |
| **Radial / circumferential** | The wall thickens and the cavity narrows in systole | Circumferential, mid-wall | Yes |
| **Rotational (twist)** | Base and apex rotate in opposite directions | Oblique | No reliable fetal technique yet (adults only) |

**Rule:** in most diseases **longitudinal function fails first** and radial function fails later. The subendocardial longitudinal fibres are **farthest from the coronary arteries**, so they are the most sensitive to hypoxia and raised wall pressure.

> **Note:** the transcript says the ventricle "in systole is larger and in systole is shorter". It means **longer in diastole, shorter in systole**.

## 4. Techniques

| Group | Technique |
|---|---|
| Conventional | M-mode, conventional (pulsed-wave) Doppler, STIC |
| Advanced (myocardial) | Tissue Doppler imaging, 2D speckle tracking, 4D STIC-based analysis |

> **Note:** "N mode" in the transcript is **M-mode**, and "S-stick" / "4D stick" is **STIC** (spatio-temporal image correlation).

## 5. Parameters based on blood flow

### 5.1 Ejection fraction / shortening fraction (M-mode): systolic, radial

**Concept:** the fraction of the end-diastolic blood volume that is ejected with each beat. Some blood always stays in the ventricle.

**How to measure:**
1. Get a **perfectly transverse** four-chamber view.
2. Place the M-mode cursor across both ventricles, perpendicular to the septum. From top to bottom it crosses lung, LV wall, LV cavity, septum, RV cavity, RV wall and lung.
3. Measure the ventricular cavity diameter at **end-diastole** (largest) and **end-systole** (smallest).

**Formulas:**
- Shortening fraction: **SF = (EDD − ESD) / EDD × 100**
- Ejection fraction: **EF = (EDV − ESV) / EDV × 100**. In M-mode the volumes are estimated from the diameters, usually with Teichholz: V = 7·D³ / (2.4 + D).

| | Normal | Abnormal |
|---|---|---|
| EF | ~70–80 % (lecture) | < 50 % |
| SF | ~28–40 % (typical fetal/paediatric range) | below the reference for the gestational age |

> **Note:** the lecture says SF "represents the same" as EF. Both describe systolic emptying, but they use **different scales**. An SF of 30 % is normal, and an EF of 30 % is severe failure. Do not apply the 50 % EF cut-off to SF.

**Limitations:** it is a **late** marker, abnormal only when the fetus is hydropic and close to death. It also depends on the **insonation angle**: an oblique section gives wrong values. It is of little practical use.

### 5.2 Cardiac output (pulsed Doppler or STIC): systolic

**Concept:** the volume ejected per minute.

**CO = stroke volume × heart rate**

**How to measure (Doppler):**
1. Place pulsed Doppler in the **aortic (or pulmonary) outflow tract** at a correct angle.
2. Trace the single systolic waveform to get the **velocity-time integral (VTI)**, the area under the curve.
3. Measure the **valve diameter (d)** and the heart rate.
4. **SV = VTI × π (d/2)²** and **CO = SV × FHR**, in mL/min. Compare with gestational-age reference charts, often normalised to estimated fetal weight (mL/min/kg).

**With STIC:** acquire the volume, segment the ventricle at end-diastole and end-systole, then SV = EDV − ESV.

> **Note:** the transcript says "millimeters". It means **millilitres (mL)**.

**Limitations:** it is a **late** marker. It is also **highly variable**: three measured inputs are multiplied, and the diameter is squared, so a small error in the diameter becomes a large error in the output.

### 5.3 Ductus venosus (pulsed Doppler): diastolic

The DV is a vein close enough to the heart that its waveform shows the cardiac cycle:

| Wave | Event |
|---|---|
| **S** (systolic peak) | Ventricular systole, rapid atrial filling |
| Notch (v-descent) | End of systole |
| **D** (diastolic peak) | Passive early diastolic filling, atrium to ventricle |
| **a** (nadir) | **Atrial contraction**: forward flow slows briefly |

- A **stiff, non-compliant ventricle** fills less passively, so the atrium has to contract harder. The **a-wave deepens**, then becomes **absent or reversed**.
- So the **DV measures diastolic function**. It is also used in first-trimester screening for heart defects and aneuploidy, and in FGR management.
- **Limitation:** it is a **late** marker. In FGR, a **reversed a-wave** means imminent risk of death (the lecture quotes about 3 days).

### 5.4 Atrioventricular inflow: E/A ratio (pulsed Doppler): diastolic

**How to measure:** four-chamber view, with the sample volume **just below the AV valve** (mitral or tricuspid).

Ventricular filling has **two phases**:
- **E wave:** early, passive diastolic filling.
- **A wave:** active filling from atrial contraction. In the fetus A is normally larger than E. E/A rises towards 1 with gestational age as the ventricle relaxes more easily.

| Pattern | Meaning |
|---|---|
| E/A ↓ | Impaired relaxation: the atrium does more of the work |
| E/A "normal" or ↑ | It may be truly normal, or **pseudonormalised** in a stiff ventricle where high filling pressure increases E |

**Limitations:** it is **difficult to interpret**, because a low, normal or high value can all be pathological. It also varies with fetal breathing and movement. It has largely been **abandoned** as a stand-alone measure.

### 5.5 Myocardial performance index (Tei index): global (systolic and diastolic)

> **Note:** "Tay index" in the transcript is the **Tei index**, after C. Tei.

**How to measure (LV):**
1. Apical or basal four-chamber view.
2. Place the pulsed-Doppler sample at the junction of **mitral inflow and aortic outflow**, near the septum, with a slightly **enlarged sample volume**. One trace then shows the **E/A inflow** (above the baseline) and the **aortic outflow** (below it).
3. Use the valve clicks as time markers.

**One cardiac cycle:**

```
Mitral opens → E + A filling → Mitral closes
  → ICT  isovolumetric contraction time (all valves closed, pressure rises, no flow)
  → Aortic opens → ET ejection time → Aortic closes
  → IRT  isovolumetric relaxation time (all valves closed, pressure falls, no flow)
  → Mitral opens …
```

**MPI = (ICT + IRT) / ET**

| Strengths | Limitations |
|---|---|
| **Sensitive**: abnormal **earlier** than EF, CO or DV | Does **not say whether the problem is systolic or diastolic** |
| Global: covers systole and diastole | Variable, sensitive to machine settings (sweep speed, gain, wall filter, sample size) |
| Does not depend on ventricular geometry | Needs standardised technique, e.g. the **modified MPI** (Hernández-Andrade) using valve clicks |

A **higher** MPI means **worse** function. A prolonged IRT reflects impaired relaxation, a prolonged ICT impaired contraction, and a shorter ET reduced output.

## 6. Summary: where each parameter changes

| Parameter | Technique | Phase | When it becomes abnormal | Main limitation |
|---|---|---|---|---|
| EF / SF | M-mode | Systolic (radial) | **Late**: overt failure | Angle-dependent |
| Cardiac output | Doppler / STIC | Systolic | **Late**: overt failure | High variability |
| Ductus venosus | Doppler | Diastolic | Late (compliance lost) | Late |
| E/A ratio | Doppler | Diastolic | Earlier | Pseudonormalisation, variability |
| MPI (Tei) | Doppler | Global | **Earlier**: subclinical | Cannot tell systolic from diastolic, depends on settings |

All of these look at **blood flow**: how blood enters and leaves. About 10–20 years ago attention moved to measuring the **myocardium directly**: its motion and timing (**myocardial motility**).

## 7. Still to come in the lecture

- **Myocardial motility**: annular displacement, for example MAPSE/TAPSE in M-mode.
- **Tissue Doppler imaging**: annular velocities s′, e′, a′, E/e′, and tissue-Doppler MPI.
- **2D speckle tracking**: strain and strain rate (longitudinal, then radial).
- **4D STIC**-based volumetric function.

## 8. If this is built into the app (later)

A fetal echocardiography / cardiac-function record could reuse the existing Doppler scan header (`fetal_assessments`, one record per fetus) and **calculate**:
- SF (and EF by Teichholz) from EDD and ESD
- SV and CO from the VTI, valve diameter and FHR, with CO per kg from the latest EFW
- MPI from ICT, IRT and ET, for the left and right ventricles
- E/A ratio for the mitral and tricuspid valves

Gestational-age reference ranges would have to be chosen and cited by the fetal medicine lead before any alert thresholds are added, in line with the module's rule: decision support, not decision making.
