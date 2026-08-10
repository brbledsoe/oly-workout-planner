# Validation Package A: quadriceps muscle-growth science

## Scope and decision summary

This note answers Wayfinder issue [#3](https://github.com/brbledsoe/oly-workout-planner/issues/3) for synthetic, non-elite adult recreational trainees who already perform the Olympic lifts, do not require clinical programming, and receive a five-week combined Prescription.

The defensible Sprint One model is:

1. Define the Goal as an increase in quadriceps femoris morphology, not as an increase in squat strength, thigh circumference, a transient pump, or a guaranteed percentage gain.
2. Represent whole-quadriceps, vasti, and rectus-femoris morphology separately. Quadriceps growth is non-uniform across heads and regions; a single exercise or a single ultrasound site cannot establish uniform growth ([Ema et al., 2013](https://doi.org/10.1007/s00421-013-2700-1); [Ema et al., 2016](https://doi.org/10.1111/cpf.12318)).
3. Require repeated resistance-training exposure of sufficient volume **and** sufficient effort. Treat load/repetition range as a conditional substitution, not as one mandatory “hypertrophy range.” Broad loading ranges can produce hypertrophy when sets are performed with high effort, but very light and very heavy work differ in practicality and fatigue cost ([Morton et al., 2016](https://doi.org/10.1152/japplphysiol.00154.2016); [Lopez et al., 2021](https://doi.org/10.1249/MSS.0000000000002585)).
4. Preserve exercise-specific anatomical coverage. Squat/press patterns can provide productive vasti exposure, while isolated knee extension supplies stronger evidence of rectus-femoris exposure; these are partially substitutable, not universally interchangeable ([Kubo et al., 2019](https://doi.org/10.1007/s00421-019-04181-y); [Scarpelli et al., 2026](https://pubmed.ncbi.nlm.nih.gov/41630124/)).
5. Use weekly hard-set exposure, set effort, exercise/region coverage, session distribution, and progression/tolerance as **different native quantities**. Do not collapse them into one hypertrophy percentage or `sets × reps × load` score.
6. Use recent tolerated training as the starting anchor. Over five weeks, progressing repetitions or load are both defensible, but automatically adding sets every week, requiring failure, requiring a deload, or claiming an exact five-week growth magnitude is not ([Plotkin et al., 2022](https://doi.org/10.7717/peerj.14142); [Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)).
7. Evaluate Sprint One primarily on the scientific defensibility and traceability of the Prescription. A five-week morphological change may be real, but the average research signal is more consistently detectable after longer interventions and early imaging can be affected by swelling ([Seynnes et al., 2007](https://doi.org/10.1152/japplphysiol.00789.2006); [Damas et al., 2016](https://doi.org/10.1113/JP272472); [Soares et al., 2024](https://doi.org/10.1016/j.jbmt.2024.02.007)).

The evidence supports an evidence-compatible region, not a physiological optimum. Individual response, prior volume, nutrition, energy availability, sleep, adherence, other training, and measurement error remain material uncertainty.

## Claim-status convention

- **Evidence**: directly supported by the cited source in a population reasonably adjacent to the Reference Population.
- **Inference**: a transparent application of evidence to the bounded package, not a directly tested rule.
- **Policy recommendation**: a conservative Sprint One modeling choice made where evidence does not identify one unique rule.
- **Unknown**: consequential information the engine must not silently convert to neutral or zero.

## Goal and Development Targets

### Goal definition

`goal.quadriceps_muscle_size.increase.v1`

> Increase the Training Subject's anatomical quadriceps femoris muscle size relative to their starting state over a longer-term training process, while treating the five-week Validation Package as an initial training horizon rather than a guaranteed outcome deadline.

This Goal deliberately excludes:

- knee-extension or squat strength as a substitute for muscle size;
- thigh circumference or DXA leg lean mass as proof of quadriceps-specific growth;
- acute post-exercise swelling as chronic hypertrophy;
- an aesthetic promise about shape or symmetry unless the Goal Request explicitly contains one; and
- a guaranteed magnitude or rate of growth.

**Evidence.** Direct imaging is necessary for localized muscle growth; strength and circumference can change for reasons other than local muscle size ([Young et al., 1983](https://doi.org/10.1111/j.1365-2362.1983.tb00122.x)). MRI-derived quadriceps volume or cross-sectional area and properly standardized ultrasound can detect training-related change, but a single-site ultrasound change does not necessarily track whole-muscle volume ([Stokes et al., 2021](https://doi.org/10.14814/phy2.14683); [Franchi et al., 2018](https://doi.org/10.1111/sms.12961)).

### Development Targets

| Id | Development Target | Target Kind | Contribution to Goal | Why separate |
|---|---|---|---|---|
| `target.quadriceps.total_anatomical_size.v1` | Increase anatomical size of the quadriceps femoris as a muscle group | `chronic_adaptation` | Primary, direct | This is the closest target-level representation of the Goal. |
| `target.quadriceps.vasti_size.v1` | Increase size of vastus lateralis, medialis, and intermedius, with regional uncertainty retained | `chronic_adaptation` | Primary component contribution | Multi-joint knee-dominant training has direct evidence of vasti growth, but regional responses are not uniform. |
| `target.quadriceps.rectus_femoris_size.v1` | Increase rectus femoris size, with regional uncertainty retained | `chronic_adaptation` | Qualified component contribution | Rectus femoris is biarticular and can respond differently from the vasti; squat/press work alone may under-serve it. |

**Policy recommendation.** Do not create “mechanical tension,” “muscle damage,” “metabolic stress,” motor-unit recruitment, or muscle-protein synthesis as Development Targets for Sprint One. They may be mechanistic evidence or estimated exposures, but they are neither the requested chronic adaptation nor safely measurable targets in the planner.

**Policy recommendation.** The whole-quadriceps target should not require equal hypertrophy of every head. It should, however, preserve head/region coverage so a Candidate Program cannot claim comprehensive fulfillment from evidence that only establishes one site or muscle.

## Qualified Contributions

| Source | Target | Relationship | Applicability and confidence |
|---|---|---|---|
| Repeated, high-effort dynamic resistance exposure involving knee extension | Total quadriceps size | `contributes_to` | **High** direction confidence in healthy adults; exact dose-response and individual magnitude uncertain. The 2026 ACSM position stand found resistance training reliably improves hypertrophy and higher weekly volume generally enhances it ([Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)). |
| Squat/leg-press pattern performed through an evidence-compatible range and dose | Vasti size; total quadriceps size | `contributes_to` | **Moderate.** Direct trials show vasti and total quadriceps growth, but rectus-femoris growth is less reliable and results vary by exercise and sample ([Kubo et al., 2019](https://doi.org/10.1007/s00421-019-04181-y); [Scarpelli et al., 2026](https://pubmed.ncbi.nlm.nih.gov/41630124/)). |
| Isolated knee extension performed through an evidence-compatible range and dose | Rectus femoris, vasti, and total quadriceps size | `contributes_to` | **Moderate.** Knee-extension trials show muscle- and region-specific growth. Hip angle can change rectus-femoris response, but the direct angle comparison was in untrained men ([Larsen et al., 2025](https://doi.org/10.1080/02640414.2024.2444713)). |
| Strength gain | Quadriceps size | `correlates_with`, never `measures` or `fulfills` | **Low for individual inference.** Neural, skill, and architectural adaptations make strength an invalid substitute for direct morphology. |
| Olympic-lift, pull, or cycling work | Quadriceps size | `unknown` until another package supplies a qualified mapping | Exercise participation or knee motion alone is insufficient to count the work as hypertrophy-effective exposure. Do not duplicate the performed dose across Goals without an evidence-backed contribution record. |

The last rule is intentionally strict: a front squat used by the weightlifting package may qualify as Shared Coverage once its actual sets, load/repetition context, effort, range, and applicability are mapped. A snatch, clean, pull, or cycling session must not automatically become a “quadriceps hypertrophy set.”

## Training Requirements and Requirement Evaluators

### R1 — Repeated qualifying resistance exposure

`requirement.quadriceps.qualifying_set_exposure.v1`

The Prescription must provide repeated sets in which the quadriceps are an evidence-supported prime contributor and the set is performed with enough effort to constitute a plausible hypertrophic exposure.

**Evidence.** Higher weekly volume generally produces more hypertrophy than lower volume, including selected thigh sites in resistance-trained men, but the response is not proven linear without limit ([Schoenfeld et al., 2019](https://doi.org/10.1249/MSS.0000000000001764)). In young trained men, a review found no clear quadriceps advantage for its `>20`-set category over `12–20` weekly sets, illustrating diminishing certainty at high volumes rather than a universal optimum ([Baz-Valle et al., 2022](https://doi.org/10.2478/hukin-2022-0017)). ACSM's current evidence synthesis identifies approximately ten weekly sets per muscle group as a broad optimization anchor, not an individual minimum or ceiling ([Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)).

**Native quantities.** Per exercise and week:

- prescribed sets and repetitions;
- load expressed as the best available exercise-specific quantity (`%1RM`, repetition maximum zone, absolute load plus current estimated capacity, or `unknown`);
- intended proximity to task failure (`RIR`, velocity-loss policy, or `unknown`);
- range-of-motion/position parameters when known;
- supported quadriceps muscles/regions and contribution confidence; and
- relationship to the Training Subject's recent tolerated exposure.

`evaluator.quadriceps.qualifying_set_exposure.v1` must emit the native dose plus an ordinal evidence state such as `below_productive_anchor`, `within_productive_anchor`, `above_studied_anchor_uncertain`, or `unknown`. Those labels are versioned evidence regions, not predicted hypertrophy percentages.

### R2 — Sufficient set effort

`requirement.quadriceps.sufficient_set_effort.v1`

Qualifying exposure requires high effort, but it does not require momentary muscular failure.

**Evidence.** In resistance-trained adults, leg press and leg extension stopped at approximately one to two repetitions in reserve produced similar eight-week quadriceps thickness changes to momentary failure, while failure caused more acute fatigue ([Refalo et al., 2024](https://doi.org/10.1080/02640414.2024.2321021)). A five-week trained-adult trial found no clear vastus-lateralis hypertrophy difference between `0–1 RIR` and `4–6 RIR`, but the sample was small and the result does not establish that effort is irrelevant ([Ruple et al., 2023](https://doi.org/10.14814/phy2.15679)). The broader evidence does not show that failure is uniquely superior ([Refalo et al., 2023](https://doi.org/10.1007/s40279-022-01784-y); [Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)).

**Relationship.** This is jointly necessary with R1: many low-effort sets must not compensate for unknown or insufficient effort by simple addition. Conversely, failure status must not replace volume and coverage.

`evaluator.quadriceps.set_effort.v1` should preserve the prescribed effort target and evidence method. It may classify a set as `evidence_compatible`, `possibly_compatible`, `not_compatible`, or `unknown`; it must not invent RIR from a repetition prescription.

### R3 — Load/repetition-zone eligibility

`requirement.quadriceps.load_repetition_eligibility.v1`

The load and repetition prescription must allow a high-effort dynamic resistance set without forcing one narrow repetition range.

**Evidence.** In previously trained men, whole-body protocols using lighter loads for higher repetitions to failure and heavier loads for fewer repetitions produced similar quadriceps fiber and lean-mass hypertrophy, although heavier loading better served maximal strength ([Morton et al., 2016](https://doi.org/10.1152/japplphysiol.00154.2016)). Network evidence likewise supports hypertrophy across a broad load range ([Lopez et al., 2021](https://doi.org/10.1249/MSS.0000000000002585)).

**Relationship.** Load and repetitions are conditional substitutes when R2 is met. They are not freely substitutable for fatigue cost, session duration, strength specificity, or Olympic-lifting quality. Extremely low-load prescriptions and very high-repetition work are less directly supported for this Reference Population and may be impractical in a combined program.

`evaluator.quadriceps.load_repetition_eligibility.v1` should output the actual load representation and repetition target, plus `supported`, `extrapolated`, or `unknown`. It should never convert volume load (`sets × reps × load`) into a biological response score.

### R4 — Muscle-head and regional coverage

`requirement.quadriceps.anatomical_coverage.v1`

The Prescription must make its supported quadriceps coverage explicit and avoid treating all quadriceps exercises as identical.

**Evidence.** Ten weeks of squat training increased knee-extensor volume but not rectus-femoris volume in a small male sample ([Kubo et al., 2019](https://doi.org/10.1007/s00421-019-04181-y)). A 2026 unilateral MRI trial found similar vasti growth from leg press and knee extension but markedly greater rectus-femoris growth from knee extension; that trial used untrained adults, so transfer to trained weightlifters is an inference ([Scarpelli et al., 2026](https://pubmed.ncbi.nlm.nih.gov/41630124/)). Knee-extension hip position also changed rectus-femoris growth without changing vastus-lateralis growth in untrained men ([Larsen et al., 2025](https://doi.org/10.1080/02640414.2024.2444713)).

**Relationship.** Squat/press and knee-extension exposures are partially substitutable for whole-quadriceps exposure and potentially complementary for head coverage. Strong vasti coverage must not silently compensate for absent rectus-femoris coverage if the package defines comprehensive quadriceps development as meaningful. If the Goal is operationalized only as total quadriceps volume, regional gaps remain explanatory warnings rather than automatic infeasibility.

`evaluator.quadriceps.anatomical_coverage.v1` should return a set of supported `(muscle, region, confidence)` assertions and unresolved gaps. It should not calculate a coverage percentage.

### R5 — Recoverable distribution

`requirement.quadriceps.recoverable_distribution.v1`

The weekly exposure must be distributed so the Training Subject can perform the qualifying work without violating schedule, session-time, recovery, or other Goal requirements.

**Evidence.** When weekly volume is equated, two versus four weekly sessions produced similar vastus-lateralis growth in trained adults ([Hamarsland et al., 2022](https://pubmed.ncbi.nlm.nih.gov/35069251/)); a trained-men unilateral trial also found no clear quadriceps CSA difference between one and three weekly exposures ([Neves et al., 2022](https://doi.org/10.1371/journal.pone.0276154)). Longer interset rest produced greater hypertrophy than one-minute rest in one small trial of trained men, plausibly by preserving subsequent training performance, while the current ACSM synthesis considers evidence on rest intervals insufficient for a unique hypertrophy rule ([Schoenfeld et al., 2016](https://doi.org/10.1519/JSC.0000000000001272); [Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)).

**Relationship.** Frequency and rest are supporting conditions, not independent hypertrophy doses. They may substitute as scheduling strategies only while qualifying exposure, effort, performance quality, and recovery remain protected.

`evaluator.quadriceps.distribution.v1` should preserve sessions per week, per-session qualifying sets, rest policy, adjacent lower-body exposures, and feasibility flags. No universal per-session set ceiling is scientifically justified here.

### R6 — Progressive or sustained effective exposure

`requirement.quadriceps.progressive_exposure.v1`

Across the five-week horizon, the Prescription must either progress a relevant training variable or deliberately sustain an already productive exposure. “Progressive overload” does not mean weight must increase every week.

**Evidence.** In resistance-trained adults, increasing repetitions at a stable load and increasing load within a stable repetition range produced broadly similar eight-week hypertrophy ([Plotkin et al., 2022](https://doi.org/10.7717/peerj.14142)). Progressively adding sets every two weeks did not establish a clear hypertrophy advantage over constant volume in trained men ([Enes et al., 2024](https://doi.org/10.1249/MSS.0000000000003317)). Complex periodization does not consistently improve hypertrophy when volume is equated ([Moesgaard et al., 2022](https://doi.org/10.1007/s40279-021-01636-1); [Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)).

`evaluator.quadriceps.progression.v1` should compare week-to-week planned sets, repetitions, load, RIR policy, range, and exercise identity. It should report `load_progression`, `repetition_progression`, `volume_progression`, `sustained_productive_exposure`, `regression`, or `unknown`, allowing combinations. It must not require monotonic progression when the combined plan contains an evidence-backed taper or fatigue-management decision from another Goal.

## Requirement Relationship semantics

The package should encode the following relationships explicitly:

| Requirements/components | Relationship | Consequence |
|---|---|---|
| R1 exposure + R2 effort + R3 eligible load/repetitions | `joint_necessity` | None of the three can be replaced by a high score on another. |
| Moderate-load/fewer-repetition sets vs lighter-load/more-repetition sets | `conditional_substitution` | Substitution is valid only with compatible effort and exercise coverage; time and fatigue costs remain distinct. |
| Squat/press pattern vs isolated knee extension | `partial_substitution` and sometimes `complement` | Either can serve vasti/total exposure; knee extension has stronger rectus-femoris coverage evidence. |
| Frequency and rest vs weekly qualifying exposure | `supporting_condition` | Distribution helps deliver work; it is not added as a second dose. |
| Load progression vs repetition progression | `substitution` | Both are viable within evidence-supported parameters. |
| High volume beyond a productive anchor vs missing anatomical coverage | `no_compensation` | More vasti-biased sets do not prove rectus-femoris coverage. |
| Weightlifting-program squat exposure vs hypertrophy-program squat exposure | `shared_coverage` when the same scheduled work satisfies both packages | Record the Prescription dose once and attach multiple qualified contributions. |

These relationships preserve a critical Bottleneck: a Candidate Program can have ample total lower-body work while still having unknown set effort or an under-served rectus-femoris component.

## Dose-response regions without fake precision

The evaluator should use evidence regions rather than a fitted growth curve:

1. **No qualifying resistance exposure** — known to be inferior to regular resistance training for hypertrophy in healthy adults.
2. **Low but non-zero qualifying exposure** — potentially productive, especially relative to no exposure, but probably less efficacious on average than a higher recoverable multiset dose. The boundary depends on recent training and the actual exercises/effort.
3. **Evidence-anchored productive exposure** — a recoverable multiset weekly dose with high effort. Approximately ten weekly sets per muscle group is a broad population anchor in the current ACSM synthesis, not a hard minimum, target for every subject, or guarantee ([Currier et al., 2026](https://doi.org/10.1249/MSS.0000000000003897)).
4. **Higher studied exposure with diminishing certainty** — may improve growth for some trained people, but direct trials are small and do not establish a universal benefit beyond moderate volumes. The package should compare this region against prior tolerated volume, time, fatigue, and other Goals rather than rank it automatically above region 3.
5. **Above-applicability or unrecoverable exposure** — unknown or infeasible, not “maximal.” The engine must reject it when it violates a hard constraint or scientific guardrail.

Set counts from studies are anchors only when set definition, muscle contribution, effort, intervention duration, and population are comparable. A technique-focused Olympic-lift set, a cycling interval, and a near-failure knee-extension set are not fungible “quadriceps sets.”

## Viable Prescription Components

### `component.quadriceps.squat_pattern.v1`

Parameterized knee-dominant multi-joint work: front squat, back squat, hack-squat-like machine, or another version only where its contribution mapping exists.

Required parameters include exercise identity, stance/setup, external load, repetitions, sets, RIR/effort method, range/depth, rest, weekly placement, and provenance. It provides qualified vasti/total-quadriceps coverage; rectus-femoris coverage is `uncertain` or `limited` unless direct evidence for the exact variant supports more.

**ROM uncertainty.** Full and half squat produced similar knee-extensor volume gains in a small untrained-male trial while deeper squatting changed gluteal/adductor outcomes ([Kubo et al., 2019](https://doi.org/10.1007/s00421-019-04181-y)). In trained adults, individualized deep and approximately 100-degree leg-press ROMs produced similar short-term multi-site quadriceps thickness changes ([Larsen et al., 2025](https://doi.org/10.1080/02640414.2025.2481534)). Therefore Sprint One should preserve range as a parameter and avoid a universal “deeper equals more quadriceps growth” multiplier.

### `component.quadriceps.leg_press_pattern.v1`

Parameterized multi-joint press work with the same required dose/effort/range fields. This can provide vasti and whole-quadriceps coverage, with machine/setup applicability recorded. It is a useful alternative where a squat component conflicts with weightlifting skill quality or systemic fatigue, but the package cannot assert universal superiority on recovery cost without a model.

### `component.quadriceps.knee_extension.v1`

Parameterized isolated knee-extension work. It has the strongest direct component-level evidence for rectus-femoris coverage and can complement squat/press work. Required parameters include machine/cable setup, hip angle, knee ROM, load, repetitions, sets, effort, rest, and weekly placement. The 2025 hip-angle result is promising but comes from untrained men; use it as a qualified mapping, not a mandatory setup ([Larsen et al., 2025](https://doi.org/10.1080/02640414.2024.2444713)).

### Components not justified as Sprint One defaults

- Blood-flow restriction requires equipment, pressure, screening, and safety semantics that this package does not need.
- Eccentric-only/flywheel methods can produce hypertrophy but add equipment and dose semantics without resolving the core harmonization question.
- Drop sets, forced repetitions, and other advanced methods have insufficient evidence of unique benefit for this bounded package.
- Cycling and Olympic-lift exposures remain available for Shared Coverage only after their own packages supply a contextual contribution record.

## Five-week progression knowledge

### What the package can prescribe

1. **Anchor week 1 to recent tolerated exposure.** If recent quadriceps-specific dose is known, avoid treating the subject as untrained. If it is unknown, surface uncertainty and choose a conservative evidence-compatible exposure rather than assuming zero.
2. **Keep component identity sufficiently stable to interpret progression.** Exercise variation may be useful for constraints or coverage, but is not proven necessary for hypertrophy.
3. **Choose an explicit planned progression strategy from Starting Context.** The generated five-week Prescription may progress repetitions within the component's supported range or progress load while returning repetitions toward the lower portion of that range; both strategies have direct evidence in trained adults ([Plotkin et al., 2022](https://doi.org/10.7717/peerj.14142)). Sprint One must not consume Execution and dynamically rewrite later weeks; evidence-triggered reassessment belongs to Validation Package B.
4. **Allow stable productive volume.** Do not force weekly set increases. Add sets only when the Planning Policy has evidence of recoverability and a reason that outweighs time/fatigue costs.
5. **Do not require failure.** A close-to-failure target may preserve hypertrophic exposure with less acute fatigue than failure ([Refalo et al., 2024](https://doi.org/10.1080/02640414.2024.2321021)).
6. **Permit a week-5 taper or lower-fatigue arrangement only when another active Goal or constraint justifies it.** There is no evidence-based universal five-week hypertrophy deload rule.

### What five weeks cannot establish

A 35-day, three-times-weekly flywheel knee-extension study in seven young untrained adults detected quadriceps CSA changes after roughly three weeks and further changes by day 35 ([Seynnes et al., 2007](https://doi.org/10.1152/japplphysiol.00789.2006)). However, a 2024 synthesis found statistically reliable average ultrasound thickness effects only in interventions of at least eight weeks ([Soares et al., 2024](https://doi.org/10.1016/j.jbmt.2024.02.007)). Early training also includes muscle damage, remodeling, and swelling; in a ten-week study, fiber hypertrophy was detected at week 10 rather than week 3 even though early myofibrillar protein synthesis was elevated ([Damas et al., 2016](https://doi.org/10.1113/JP272472)).

**Inference.** The five-week Prescription can be physiologically plausible and may produce measurable change, but the engine cannot promise that a trained Olympic-lifting trainee will show a change exceeding measurement error. Sprint One should test whether the plan supplies defensible exposure and trade-offs, not whether every synthetic profile “grows” by a fabricated amount.

## Measures

| Measure | Role | Evidence status and policy |
|---|---|---|
| Whole-quadriceps MRI volume | Preferred Goal/primary-target outcome Measure | Best available anatomical outcome; expensive but direct and region-comprehensive. MRI volume and CSA methods can be highly reliable when acquisition and segmentation are standardized ([Torğutalp et al., 2021](https://doi.org/10.3906/sag-2101-49)). |
| Multi-slice MRI CSA by head/region | Head/region target Measure | Strong for explaining non-uniform response; preserve exact slice positions and segmentation protocol. |
| Standardized panoramic ultrasound CSA | Practical alternative | Valid for monitoring quadriceps size change in controlled protocols; keep device, operator, site, posture, probe pressure, and time-since-exercise metadata ([Scott et al., 2017](https://pubmed.ncbi.nlm.nih.gov/28052593/); [Stokes et al., 2021](https://doi.org/10.14814/phy2.14683)). |
| Standardized multi-site ultrasound thickness | Secondary/practical alternative | Useful but site-specific; cannot silently become whole-muscle volume. Measurements soon after training can be inflated by swelling. |
| DXA regional lean mass | Context Measure | Not quadriceps-specific; unsuitable as the sole evidence of this Goal. |
| Thigh circumference | Low-specificity context Measure | Confounded by other muscles, fat, fluid, and technique; never primary fulfillment evidence. |
| Squat or knee-extension 1RM | Performance Measure | May support strength Goals and progression decisions; never a muscle-size Measure. |
| Body mass, energy intake, protein intake, sleep, adherence | Applicability/context Measures | Affect interpretation and expected response, but are not themselves quadriceps size. Unknown values widen uncertainty rather than reduce fulfillment. |

For any pre/post morphology Measure, the package should require matched conditions where possible: measurement site, equipment, operator/protocol, limb, posture, hydration/feeding context, and sufficient separation from the last strenuous quadriceps session. The engine should compare change against the method's reliability/minimal detectable change rather than declare every positive delta a biological response.

## Consequential Scientific Knowledge Package records

The package should contain versioned records with stable Domain Identities, not hard-coded planner branches:

1. **Goal definition record** — canonical Goal, Reference Population, horizon interpretation, outcome semantics, and excluded proxies.
2. **Development Target records** — total quadriceps, vasti, and rectus-femoris anatomical size, each with Target Kind `chronic_adaptation`.
3. **Contribution records** — target-to-Goal and component-to-requirement mappings with direction, applicability, confidence, Knowledge State, and citations.
4. **Training Requirement records** — R1 through R6, their Pursuit Mode behavior, native evaluator id/version, and required input fields.
5. **Requirement Relationship records** — joint necessity, substitution, partial substitution, complement, supporting condition, no-compensation, and Shared Coverage semantics listed above.
6. **Requirement Evaluator records** — deterministic algorithm/version, native input/output units, evidence-region boundaries, unknown behavior, and provenance.
7. **Prescription Component records** — construction parameters, supported muscles/regions, compatible load/effort/range semantics, constraints, and cost dimensions. A component is not a finished workout.
8. **Measure records** — measured construct, method, units, protocol metadata, reliability/uncertainty, and target linkage.
9. **Evidence records** — full citation, study population, intervention, comparator, outcome method, duration, limitations, and claim ids supported.
10. **Applicability records** — training experience, sex/age bounds, health status, prior exposure, equipment/setup, and whether a rule is direct evidence or extrapolation.
11. **Uncertainty records** — uncertainty type (`measurement`, `applicability`, `dose_response`, `individual_response`, `interaction`, or `missing_input`) and consequence for selection.

Every derived Requirement Fulfillment assertion should carry source Prescription ids, source stage (`planned` for Sprint One), evaluator version, evidence ids, applicability result, and confidence. “Unknown prior tolerated quadriceps volume” is a positive data state, not `0 sets`.

## Applicability, uncertainty, and non-training modifiers

### Reference-Population fit

The direction that high-effort resistance training grows quadriceps is strong. Confidence falls for exact dose, precise exercise ranking, head-specific optimization, and five-week magnitude because many direct studies are small, short, male-only, and/or use untrained participants. Some important trials do include resistance-trained men and women, but there is almost no direct research on concurrent three-Goal programming in recreational Olympic lifters.

Relative hypertrophy responses appear broadly similar between adult men and women in current synthesis, although absolute changes and evidence density differ ([Refalo et al., 2025](https://doi.org/10.7717/peerj.19042)). Sprint One should not create sex-specific hypertrophy rules from the available evidence.

### Individual response

Resistance-training response varies substantially between people, and a group-average dose-response does not predict an individual's exact gain ([Hubal et al., 2005](https://pubmed.ncbi.nlm.nih.gov/15947721/)). No Sprint One evaluator should output “expected quadriceps growth = X%” from planned sets.

### Nutrition, energy, sleep, and adherence

These factors do not belong inside the quadriceps training dose, but they condition the Goal's achievable response. Protein supplementation can augment resistance-training gains when baseline intake is insufficient ([Morton et al., 2018](https://doi.org/10.1136/bjsports-2017-097608)), and prolonged energy deficiency impairs lean-mass gains even when strength can improve ([Murphy & Koehler, 2022](https://doi.org/10.1111/sms.14075)). Severe short-term sleep restriction lowers myofibrillar protein synthesis in young men ([Saner et al., 2020](https://doi.org/10.1113/JP278828)).

**Policy recommendation.** Sprint One may accept these as Starting Context fields or explicit assumptions, but should not add a nutrition or sleep prescription subsystem. Missing data lowers outcome confidence; it does not invalidate an otherwise evidence-backed training Prescription or become neutral.

## Questions that should graduate into later Wayfinder tickets

1. **Cross-Goal Shared Coverage:** Which exact front-squat, back-squat, pull, clean, snatch, and cycling exposures from the other two Goal packages qualify for partial quadriceps R1–R4 fulfillment, using what set-credit semantics?
2. **Cross-Goal Interaction:** How should quadriceps fatigue from hypertrophy work affect weightlifting skill/power quality and cycling quality directionally, and how should session order and separation alter that interaction?
3. **Volume accounting:** What evidence-backed rule converts a set from a multi-joint Prescription Component into `direct`, `fractional`, or `unknown` quadriceps exposure without pretending all exercises or subjects are equivalent?
4. **Prior-volume adaptation:** How should the engine use recent tolerated exposure to classify a proposed dose when complete execution history is unavailable?
5. **Anatomical Goal semantics:** Does the product's default “increase quadriceps size” Goal require meaningful rectus-femoris coverage, or is whole-quadriceps volume primary with head-specific coverage only explanatory? This is a product/science contract decision, not settled by one trial.
6. **Measurement policy for Package B:** Which standardized morphology protocol, repeat timing, and minimal-detectable-change rule should trigger reassessment rather than treating one noisy five-week Measure as adaptation evidence?
7. **Concurrent-training applicability:** Does the final three-Goal evidence justify any hypertrophy penalty for the bounded cycling Prescription, or should the interaction remain uncertain unless component dose/timing crosses a supported condition?
8. **Cost model:** How should local quadriceps fatigue, systemic fatigue, soreness risk, session time, and technical-quality cost remain separate while comparing squat/press and knee-extension components?
9. **Five-week evaluation:** Which scenario assertions test scientific planning quality without using realized hypertrophy as a required acceptance criterion?

## Source register

### Authoritative synthesis and evidence maps

- Currier BS, et al. American College of Sports Medicine Position Stand: resistance training prescription for muscle function, hypertrophy, and physical performance in healthy adults. *Medicine & Science in Sports & Exercise*. 2026. [doi:10.1249/MSS.0000000000003897](https://doi.org/10.1249/MSS.0000000000003897).
- Lopez P, et al. Resistance training load effects on muscle hypertrophy and strength gain: systematic review and network meta-analysis. *Medicine & Science in Sports & Exercise*. 2021. [doi:10.1249/MSS.0000000000002585](https://doi.org/10.1249/MSS.0000000000002585).
- Refalo MC, et al. Influence of resistance training proximity-to-failure on skeletal muscle hypertrophy: systematic review with meta-analysis. *Sports Medicine*. 2023. [doi:10.1007/s40279-022-01784-y](https://doi.org/10.1007/s40279-022-01784-y).
- Baz-Valle E, et al. A systematic review of the effects of different resistance training volumes on muscle hypertrophy. *Journal of Human Kinetics*. 2022. [doi:10.2478/hukin-2022-0017](https://doi.org/10.2478/hukin-2022-0017).
- Soares ALC, et al. Effect of resistance training on quadriceps femoris muscle thickness obtained by ultrasound: systematic review with meta-analysis. *Journal of Bodywork and Movement Therapies*. 2024. [doi:10.1016/j.jbmt.2024.02.007](https://doi.org/10.1016/j.jbmt.2024.02.007).

### Consequential direct studies and method validation

- Schoenfeld BJ, et al. Resistance training volume enhances muscle hypertrophy but not strength in trained men. *Medicine & Science in Sports & Exercise*. 2019. [doi:10.1249/MSS.0000000000001764](https://doi.org/10.1249/MSS.0000000000001764).
- Morton RW, et al. Neither load nor systemic hormones determine resistance training-mediated hypertrophy or strength gains in resistance-trained young men. *Journal of Applied Physiology*. 2016. [doi:10.1152/japplphysiol.00154.2016](https://doi.org/10.1152/japplphysiol.00154.2016).
- Refalo MC, et al. Similar muscle hypertrophy following eight weeks of resistance training to momentary muscular failure or with repetitions-in-reserve in resistance-trained individuals. *Journal of Sports Sciences*. 2024. [doi:10.1080/02640414.2024.2321021](https://doi.org/10.1080/02640414.2024.2321021).
- Plotkin DL, et al. Progressive overload without progressing load? The effects of load or repetition progression on muscular adaptations. *PeerJ*. 2022. [doi:10.7717/peerj.14142](https://doi.org/10.7717/peerj.14142).
- Kubo K, et al. Effects of squat training with different depths on lower limb muscle volumes. *European Journal of Applied Physiology*. 2019. [doi:10.1007/s00421-019-04181-y](https://doi.org/10.1007/s00421-019-04181-y).
- Larsen S, et al. The effects of hip flexion angle on quadriceps femoris muscle hypertrophy in the leg extension exercise. *Journal of Sports Sciences*. 2025. [doi:10.1080/02640414.2024.2444713](https://doi.org/10.1080/02640414.2024.2444713).
- Scarpelli MC, et al. Hypertrophic effects of single- versus multi-joint exercise: a direct comparison between knee extension and leg press. *Medicine & Science in Sports & Exercise*. 2026. [doi:10.1249/MSS.0000000000003957](https://doi.org/10.1249/MSS.0000000000003957).
- Seynnes OR, et al. Early skeletal muscle hypertrophy and architectural changes in response to high-intensity resistance training. *Journal of Applied Physiology*. 2007. [doi:10.1152/japplphysiol.00789.2006](https://doi.org/10.1152/japplphysiol.00789.2006).
- Damas F, et al. Resistance training-induced changes in integrated myofibrillar protein synthesis are related to hypertrophy only after attenuation of muscle damage. *The Journal of Physiology*. 2016. [doi:10.1113/JP272472](https://doi.org/10.1113/JP272472).
- Stokes T, et al. Methodological considerations for and validation of ultrasonographic determination of human skeletal muscle hypertrophy and atrophy. *Physiological Reports*. 2021. [doi:10.14814/phy2.14683](https://doi.org/10.14814/phy2.14683).

## Bottom line for later tickets

The quadriceps package can support deterministic planning without pretending to predict tissue growth. It should select evidence-compatible, recoverable, high-effort resistance exposure; preserve total, vasti, and rectus-femoris coverage; permit load/repetition and progression substitutions under explicit conditions; expose volume and anatomical Bottlenecks; and keep the five-week outcome uncertain. Its evaluators should return traceable native quantities and categorical evidence states, never a universal hypertrophy score.
