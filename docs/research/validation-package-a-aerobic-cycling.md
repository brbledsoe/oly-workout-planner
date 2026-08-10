# Validation Package A: aerobic-fitness and cycling science

Research resolution for [Wayfinder issue #4](https://github.com/brbledsoe/oly-workout-planner/issues/4).

## Scope and answer in brief

For Validation Package A, use one canonical Goal:

> **Improve aerobic fitness** — improve the Training Subject's integrated capacity to transport
> and use oxygen during sustained, large-muscle exercise, without treating cycling performance
> itself as the desired outcome.

Resolve that Goal through two qualified Development Targets, not through one universal “aerobic
score”:

1. **Maximal aerobic power** — a physiological capability representing the highest integrated
   oxidative metabolic rate the Training Subject can attain during an applicable exercise test.
2. **High sustainable aerobic power** — a physiological capability representing the upper rate of
   predominantly oxidative work that can be stabilized for a meaningful duration.

Cycling is a **Prescription modality constraint** for this Validation Package. It determines the
available components, external-dose quantities and most practical Measures. It must not rename the
Goal “become a better cyclist,” and cycling-specific economy, technique, sprint power or time-trial
performance must not silently become Goal requirements.

This is intentionally a small target set. Cardiorespiratory fitness is an integrated property of
oxygen transport and use, and direct cardiopulmonary exercise testing is the criterion approach for
assessing it ([Ross et al., 2016](https://doi.org/10.1161/CIR.0000000000000461)). Central delivery,
peripheral oxygen extraction, blood volume, mitochondrial measures and oxygen-uptake kinetics may
help explain change, but the current evidence does not justify making each mechanism a required,
independently optimized Development Target for a five-week general-fitness prescription. A 2025
analysis of a six-week cycling trial found larger maximal-oxygen-uptake changes after upper-heavy
and severe work, predominantly accompanied by central measures, while the measured peripheral
changes were not significant; it explicitly cautioned against dismissing peripheral contribution
([Inglis et al., 2025](https://doi.org/10.1249/MSS.0000000000003697)). Treating one measured
mechanism as the universal cause would therefore overstate the evidence.

The strongest implementation conclusion is:

> The Scientific Knowledge Package should evaluate explicit cycling exposures in their native
> quantities and intensity domains, preserve the provenance and uncertainty of the intensity
> anchor, and assess each Development Target separately. It should not convert minutes, watts,
> heart rate, perceived exertion and interval work into a universal fulfillment percentage.

## Applicability boundary

These findings apply to the current Reference Population: non-elite adult recreational trainees
who can already train normally and do not require clinical exercise programming. The most directly
applicable short-intervention evidence involves healthy young adults or recreationally trained
cyclists. It does **not** establish the same effect sizes, tolerability or risk for older adults,
clinical populations, elite endurance athletes, people new to cycling, or people with current
injury or cardiopulmonary symptoms.

The reference studies do not exactly reproduce a combined Olympic-weightlifting, quadriceps-growth
and aerobic program. Cross-Goal recovery cost, interference, ordering and redundancy must be
resolved by the dedicated Interaction research ticket; they are not inferred here.

## Canonical Goal and Development Targets

| Proposed Domain Identity | Term | Target Kind | Meaning in this package | Explicit non-meaning |
|---|---|---|---|---|
| `goal.aerobic-fitness.v1` | Improve aerobic fitness | Goal | Improve integrated cardiorespiratory capacity during sustained large-muscle exercise. | Win a cycling event; maximize one test result; accumulate generic “cardio.” |
| `target.maximal-aerobic-power.v1` | Maximal aerobic power | Physiological capability | Improve the highest integrated oxidative metabolic rate attainable in a valid modality-specific test. | The observed test value itself; a guaranteed change in `VO2max`; one isolated cardiac or muscular mechanism. |
| `target.high-sustainable-aerobic-power.v1` | High sustainable aerobic power | Physiological capability | Improve the upper work/metabolic rate at which oxidative supply can approach a stable state. | A universal lactate number; FTP; a fixed percentage of maximal heart rate; cycling race performance. |

The American Heart Association describes cardiorespiratory fitness as an integrated reflection of
the body's capacity to transport and use oxygen and treats directly measured peak/maximal oxygen
uptake as its principal assessment ([Ross et al., 2016](https://doi.org/10.1161/CIR.0000000000000461)).
Critical power separates cycling work rates at which key physiological responses can stabilize
from work rates at which they cannot; it is an estimated boundary with day-to-day and model error,
not a perfectly known point ([Poole et al., 2016](https://doi.org/10.1249/MSS.0000000000000939)).
Those facts support two related but non-identical targets.

### Contribution semantics

- Both target-to-Goal links are **qualified Contributions** for this Validation Package. Neither
  becomes a universal requirement for every future interpretation of “aerobic fitness.”
- The two targets are **non-compensatory by default**. A large modeled contribution to maximal
  aerobic power must not erase unknown or weak pursuit of high sustainable aerobic power, or vice
  versa.
- Their relationship is **jointly desirable, not universally jointly necessary**. A Validation
  Profile or resolved Goal Request may activate both, emphasize one, or leave one Target Status
  unknown. The package must record that choice.
- Cycling economy/efficiency, peak sprint power, `W'`, and time-trial performance are conditional
  candidates for other Goals or Measures. They are not default Development Targets here.

The final three bullets are domain-model inferences from the evidence, not claims made verbatim by
any source. They prevent a measure, mechanism or modality-specific performance outcome from
silently replacing the user's Goal.

## Cycling is a modality constraint

Cycling provides controllable external power, duration and cadence and has directly relevant
short-duration training evidence. It is therefore a defensible mode for this package. It does not
make all resulting adaptation general or all Measures mode-independent.

Mode specificity is consequential. In trained runners, triathletes and cyclists, maximal oxygen
uptake and other cardiopulmonary values differed between treadmill and cycle testing
([Basset and Boulay, 2000](https://doi.org/10.1007/s004210050033)). Six weeks of lower-body cycling
HIIT increased maximal oxygen uptake measured during both cycling and arm cranking, but peak power
increased only in the trained lower-body mode ([Marterer et al., 2020](https://doi.org/10.1055/a-1073-8016)).
Together these studies support **partial general transfer plus task-specific expression**, not
either complete generality or complete specificity.

Accordingly:

- store the Goal independently of modality;
- attach `cycling` to the Prescription Component and Measure protocol;
- describe a cycle-ergometer change as a cycle-ergometer Measure of the broader target;
- do not promise equivalent transfer to running, rowing, sport play or Olympic lifting work
  capacity;
- do not turn cycling cadence skill or time-trial tactics into implicit Goal fulfillment.

## Training Requirements and Requirement Relationships

The following is a bounded knowledge-package proposal. Each statement needs an evidence record and
applicability predicate; none should be hard-coded into generic planner branches.

| Proposed identity | Training Requirement | Relationship semantics | Evidence-bounded interpretation |
|---|---|---|---|
| `requirement.aerobic.repeated-exposure.v1` | Repeated aerobic exposure across the planning horizon | Jointly necessary with whichever target-specific exposure requirement is active | Development over five weeks cannot be inferred from one isolated session. Frequency, completed weeks and exposure count remain separate quantities. |
| `requirement.aerobic.maximal-power-stimulus.v1` | Repeated exposure capable of challenging maximal aerobic power | Alternative/partial-substitution relationship among evidence-supported heavy, severe and extreme cycling components | Upper-heavy continuous work, severe intervals and sprint-style work can contribute under studied conditions, but they are not equivalent in fatigue, time, mechanism or expected response. |
| `requirement.aerobic.sustainable-power-stimulus.v1` | Repeated exposure capable of challenging the high sustainable aerobic boundary | Partial substitution among upper-heavy continuous/interval work and some severe interval patterns | Heavy and severe-domain training improved submaximal threshold outcomes in a six-week trial; exact dose trade-offs remain uncertain. |
| `requirement.aerobic.feasible-entry-dose.v1` | The initial cycling dose is compatible with known recent tolerated exposure and cycling familiarity | Conditional prerequisite | Starting Context can justify a studied component, a conservative entry variant, or `unknown`; it cannot justify inventing tolerance. |

The most informative primary trial randomized 84 healthy young adults (42 women, 42 men) to
moderate, lower-heavy, upper-heavy, severe-interval, extreme-interval or control conditions for six
weeks, three sessions per week. All exercise groups except sprint intervals were work-matched.
Lower-heavy, upper-heavy, severe and extreme conditions increased maximal oxygen uptake relative to
control, and those groups also improved estimated lactate-threshold power; the upper-heavy and
severe conditions produced the largest maximal-oxygen-uptake changes in that protocol
([Inglis et al., 2024](https://doi.org/10.1249/MSS.0000000000003406)). This supports alternative
contributors, not equivalence or a universal ranking.

A separate four-week comparison in 21 recreational cyclists found improvements in maximal oxygen
uptake and lactate threshold after two different severe-domain interval protocols, with larger
changes in the protocol that elicited more time near maximal oxygen uptake
([Turnes et al., 2016](https://doi.org/10.1007/s00421-015-3263-0)). It was small, compared two
high-intensity protocols, and did not establish one best protocol for a mixed-goal athlete.

ACSM's position stand recommends regular cardiorespiratory training, individualized modification
for current activity, function, health, responses and goals, and gradual progression rather than
one universal program ([Garber et al., 2011](https://doi.org/10.1249/MSS.0b013e318213fefb)). Its
population-level weekly targets are useful guardrails for general health but must not be converted
into a five-week optimization law for this specific combined program.

### What Requirement Fulfillment must not do

- Do not add external cycling kilojoules, minutes, heart-rate points and interval repetitions into
  one “aerobic load.”
- Do not assume that extra moderate minutes compensate for an absent target-specific stimulus, or
  that extra severe work compensates for insufficient repetition or intolerable fatigue.
- Do not treat all work above a heart-rate percentage as the same metabolic domain.
- Do not duplicate one cycling session when it contributes to both aerobic Development Targets or
  later provides Shared Coverage for another Goal.
- Do not infer internal oxygen uptake, time near maximal oxygen uptake, mitochondrial exposure or
  adaptation from prescribed external power alone.

## Requirement Evaluators and native quantities

Intensity should be represented by the physiological domain the prescription is intended to
occupy **and** by the method used to estimate that domain. Fixed percentages of maximal oxygen
uptake, peak work rate or maximal heart rate place different people in different domains. In 100
adults, lactate threshold and maximal lactate steady state occurred across wide ranges of those
fixed percentages, so fixed-percent prescriptions did not adequately control the metabolic
stimulus ([Iannetta et al., 2020](https://doi.org/10.1249/MSS.0000000000002147)).

The package should prefer this anchor hierarchy:

1. a directly assessed, cycling-specific threshold/domain anchor with its protocol and error;
2. an applicable measured proxy such as ventilatory or lactate thresholds;
3. a practical heart-rate, talk-test or perceived-exertion anchor, explicitly marked as a lower-
   confidence proxy rather than an exact domain;
4. `unknown` when the Starting Context supplies none of these.

ACSM recognizes heart rate and perceived exertion as practical prescription tools, but also calls
for individualization ([Garber et al., 2011](https://doi.org/10.1249/MSS.0b013e318213fefb)). The
hierarchy above is therefore an implementation inference: it preserves usability without granting
a proxy more precision than its evidence supports.

### Proposed evaluator distinctions

| Requirement Evaluator | Native input quantities | Must preserve separately | Invalid shortcut |
|---|---|---|---|
| `evaluator.cycling-continuous-domain-dose.v1` | intended domain; anchor method/version; target power in W or proxy target; continuous work duration; cadence instruction; session count | external work, prescribed duration, intensity-anchor confidence, warm-up/cool-down | `watts × minutes` as universal fulfillment |
| `evaluator.cycling-interval-domain-dose.v1` | intended domain; work-bout power/anchor; bout duration; repetitions; recovery duration, type and power; total work-bout duration; session count | work and recovery structure; interval completion assumptions; anchor uncertainty | average session power or total minutes alone |
| `evaluator.aerobic-repetition-pattern.v1` | number of planned exposures; weeks exposed; spacing; component types; recent tolerated frequency | repeated exposure versus within-session dose | one hard universal weekly count |
| `evaluator.aerobic-proxy-intensity.v1` | named proxy protocol; target HR/RPE/talk-test category; provenance; uncertainty | proxy value versus inferred domain | silently translating a proxy into exact CP, threshold or oxygen uptake |

Evaluator outputs should be evidence-stateful (`supported`, `partially supported`, `unknown`,
`outside studied conditions`, or another later-agreed contract), carry the matched evidence claim,
and expose dimension-level reasons. They should not be forced into commensurate percentages.

Critical power itself must carry uncertainty. It is estimated from a power-duration model and
varies within a person; the physiological responses just above and below it differ materially
([Poole et al., 2016](https://doi.org/10.1249/MSS.0000000000000939)). Field protocols can produce
reliable estimates, but reported errors and limits of agreement are not zero
([Karsten et al., 2015](https://doi.org/10.1007/s00421-014-3001-z)). A plan should therefore avoid
pretending that a one-watt difference creates certain domain membership.

## Viable Prescription Components

| Proposed component | Native prescription | Qualified Contribution | Main uncertainty/cost |
|---|---|---|---|
| `component.cycling.continuous-moderate.v1` | continuous cycling below the first threshold, described by power/proxy, duration and cadence | Repeated aerobic exposure; likely useful for general cardiorespiratory work and lower-intensity volume | Direct five-week improvement in already-active trainees is less certain; the six-week domain trial's studied moderate condition did not differ from control. This is not evidence of universal absence. |
| `component.cycling.continuous-heavy.v1` | continuous or long-bout cycling between the first threshold and the high sustainable boundary | Maximal aerobic power and high sustainable aerobic power under applicable doses | Tolerance and fatigue rise as work approaches the upper boundary; exact optimum is not established. |
| `component.cycling.intervals-severe.v1` | repeated work bouts above the high sustainable boundary with explicit active/passive recovery | Strong short-horizon contribution to maximal aerobic power; qualified contribution to threshold outcomes | Work:recovery structure changes the stimulus and fatigue. Prescribed power does not prove time near maximal oxygen uptake. |
| `component.cycling.intervals-extreme.v1` | very short near-maximal/all-out bouts with long explicit recovery | Possible contribution to maximal aerobic power in studied protocols | Not required for this Goal, locally demanding, and especially dependent on unresolved cross-Goal cost. |
| `component.cycling.preparation-recovery.v1` | warm-up, transitions and cool-down recorded separately | Enables the main exposure | Must not be counted as if it independently fulfills the target stimulus. |

These are parameterized construction capabilities, not finished workouts. The 2024 domain trial
supports keeping heavy, severe and extreme components available but does not justify always
selecting the highest-intensity option ([Inglis et al., 2024](https://doi.org/10.1249/MSS.0000000000003406)).
The ACSM position stand supports moderate and vigorous cardiorespiratory work and combinations of
them in healthy adults, while emphasizing individual modification
([Garber et al., 2011](https://doi.org/10.1249/MSS.0b013e318213fefb)).

## Five-week progression knowledge

Five weeks is a **validation horizon**, not an evidence-backed universal mesocycle length.

### Defensible claims

- **Evidence:** measurable cardiorespiratory changes can occur within approximately four to six
  weeks in healthy or recreationally trained adults under specific cycling protocols. The
  four-week Turnes study and six-week Inglis trial provide the closest evidence
  ([Turnes et al., 2016](https://doi.org/10.1007/s00421-015-3263-0);
  [Inglis et al., 2024](https://doi.org/10.1249/MSS.0000000000003406)).
- **Inference:** a five-week program can therefore be evaluated as a credible attempt to improve
  aerobic fitness; it cannot promise a particular change or treat no observed change as proof that
  the Prescription was physiologically ineffective.
- **Evidence:** progression and prescription should be modified to habitual exposure, function,
  health, responses and goals ([Garber et al., 2011](https://doi.org/10.1249/MSS.0b013e318213fefb)).
- **Inference for Sprint One:** because execution-driven reassessment is deferred, planned
  progression may use only Starting Context and the evidence envelope. It cannot react to fatigue,
  readiness or adherence that has not been observed.

### Proposed bounded progression policy

1. Select a component whose entry variant is compatible with known recent tolerated cycling
   exposure and experience.
2. If tolerance is unknown, keep the uncertainty consequential: choose a conservative, lower-
   confidence entry or make the candidate infeasible when the proposed exposure needs information
   the package considers mandatory.
3. Across five weeks, alter only named component parameters—work-bout duration, repetitions,
   continuous duration, target power/domain position, recovery or frequency—within the exact
   evidence artifact's applicability range.
4. Do not encode a universal percentage increase per week. No reviewed source establishes one for
   this population and combined Goal set.
5. A stable dose is a valid progression outcome. A final-week reduction is valid only when another
   explicit program requirement justifies it; “every program needs a deload” is not established
   here.

The exact transformations and their feasibility checks belong in the Candidate Program
construction ticket. This research supplies the dimensions they may manipulate, not a hidden
five-week template.

## Measures

Measures assess a Goal or Development Target; they are not themselves the trainable entity.

| Measure | Assesses | Required provenance/qualification |
|---|---|---|
| Direct cycle-ergometer `VO2peak`/`VO2max`, in L/min and mL/kg/min | Maximal aerobic power and the broader Goal | complete CPET protocol, ergometer, ramp/stage design, gas-analysis method, attainment/verification rule, test date and uncertainty |
| Cycling critical power or another validated high-sustainable-boundary estimate, in W | High sustainable aerobic power | estimation protocol, model and version, trial durations, fit error and test conditions |
| Power and oxygen uptake at a named ventilatory or lactate threshold | High sustainable aerobic power or a lower threshold, depending on the named method | threshold definition, detection method, evaluator agreement/error, units and protocol |
| Standardized cycling time-trial or time-to-exhaustion result | Cycling-specific performance expression | exact task and conditions; never presented as the Goal itself |
| Standardized submaximal HR, oxygen uptake, RPE or lactate response at a fixed external workload | A response/economy indicator | same workload and conditions; not silently converted into maximal capacity or adaptation |

Direct testing is preferable when available. Threshold Measures remain method-dependent. In a
study of trained male cyclists, ventilatory and lactate thresholds showed useful reliability, but
the first threshold was less reliable than the second and reliability changed with how results
were expressed ([Pallarés et al., 2016](https://doi.org/10.1371/journal.pone.0163389)). The package
must therefore store the method, not a context-free `thresholdWatts` field.

Preserve both absolute and body-mass-relative oxygen uptake and power when measured. This is a
domain inference with special importance in this combined Validation Package: a concurrent change
in body mass can change a relative value without the same change in absolute oxygen transport or
external power. Neither representation should overwrite the other.

For Sprint One, Measures may be supplied as Starting Context or synthetic Validation Profile
facts. The engine does not need to implement test collection. If a Measure is absent, its value and
the corresponding Target Status remain `unknown`; the planner may use an explicitly lower-
confidence proxy path only when the knowledge package supports it.

## Consequential Scientific Knowledge Package records

At minimum, the aerobic package should materialize the following versioned records rather than
leave them as prose or planner conditionals:

| Record | Consequential fields |
|---|---|
| Goal definition | stable identity; canonical name; Goal Request mappings such as “aerobic base”; Reference Population; Goal Measure options |
| Target definition | stable identity; Target Kind; causal meaning; exclusions; supported Measures |
| Goal Contribution | target; Goal; applicability predicate; strength/role without fake precision; Knowledge State; confidence; evidence ids |
| Training Requirement | target; pursuit mode; population; timeframe; native dose dimensions; evaluator id/version |
| Requirement Relationship | joint necessity, alternative, partial substitution, optionality or conditionality; direction; applicability; evidence ids |
| Prescription Component | cycling modality; parameter schema; allowable intensity-anchor types; contribution claims; known costs left unresolved |
| Requirement Evaluator | deterministic input contract; evidence-stateful output; unknown behavior; model version; source-stage lineage |
| Measure definition | target assessed; protocol family; units; modality; measurement status; error/uncertainty fields |
| Evidence claim | exact proposition; source DOI/URL; study design; population; intervention; comparator; timeframe; outcome; applicability limit; confidence |

The following claims are especially consequential and should receive separate evidence identities:

1. CRF is an integrated capacity assessed most directly through cardiopulmonary exercise testing
   ([Ross et al., 2016](https://doi.org/10.1161/CIR.0000000000000461)).
2. Critical power separates distinct physiological-response domains but is estimated with error
   ([Poole et al., 2016](https://doi.org/10.1249/MSS.0000000000000939)).
3. Fixed percentages of maxima do not reliably place different people in the same domain
   ([Iannetta et al., 2020](https://doi.org/10.1249/MSS.0000000000002147)).
4. Several non-moderate cycling domains improved maximal and threshold outcomes over six weeks in
   healthy young adults, without proving component equivalence or a universal winner
   ([Inglis et al., 2024](https://doi.org/10.1249/MSS.0000000000003406)).
5. Two severe-domain interval protocols produced different four-week changes in a small sample of
   recreational cyclists ([Turnes et al., 2016](https://doi.org/10.1007/s00421-015-3263-0)).
6. Cycling training can produce some cross-modal maximal-oxygen-uptake transfer while leaving
   performance changes more mode-specific
   ([Marterer et al., 2020](https://doi.org/10.1055/a-1073-8016)).

Each record needs the repository's required source record ids, source stage, formula/model version,
confidence/uncertainty and evidence references. `Unknown`, `known absent in this context`, and
`outside studied conditions` must remain distinguishable.

## Uncertainty and unresolved gaps

### Known evidence limitations

- No reviewed trial exactly matches this three-Goal combined program, Reference Population and
  five-week horizon.
- The strongest six-week domain trial studied healthy young adults under supervised, controlled
  cycling conditions; its group means are not individual predictions.
- The four-week recreational-cyclist evidence is small and compares high-intensity protocols rather
  than testing the complete component set.
- Direct evidence does not establish one optimal mixture of moderate, heavy, severe and extreme
  work for simultaneous Olympic-lifting performance and quadriceps growth.
- Threshold methods are related but not interchangeable, and all carry measurement/model error.
- Cycling-based improvement only partially establishes general transfer.

### Claims the package must not make

- “Five weeks will improve `VO2max` by X%.”
- “This heart-rate percentage is the same intensity for every person.”
- “Time prescribed above a power target equals measured time near `VO2max`.”
- “More aerobic minutes always means greater Requirement Fulfillment.”
- “Moderate cycling is useless,” based on one six-week condition.
- “Sprint intervals are best,” because a study found a large group-average change.
- “Cycling improvement proves better Olympic-lifting work capacity.”
- “No baseline Measure means average fitness” or “unknown means zero.”

## Questions that should graduate to later Wayfinder tickets

1. **Cross-Goal Interactions and Shared Coverage:** quantify only scientifically supported fatigue,
   scheduling, local-leg-demand, interference and coverage relationships among each cycling
   component, Olympic-weightlifting work and quadriceps-growth work. Decide whether cycling mode
   materially changes those relationships relative to running without assuming that it does.
2. **Requirement Evaluator prototype:** define exact categorical/evidence-state outputs, how
   dimension-level shortfalls are represented, and which missing intensity anchors are
   consequential enough to invalidate a candidate.
3. **Candidate construction:** define the bounded transformations that create five-week component
   progressions and prevent evidence artifacts from becoming fixed program templates.
4. **PlanningPolicy v1:** decide how component evidence strength, proxy intensity anchors,
   short-horizon uncertainty and cross-Goal costs affect candidate comparison without a universal
   weighted score.
5. **Prescription and provenance contract:** ensure every cycling session exposes its intended
   target contribution, actual external dose, intensity anchor, evidence ids and unresolved
   uncertainty without claiming an observed adaptation.
6. **Validation Profiles:** include at least one profile with direct cycling thresholds and one with
   only practical proxies/unknown Target Status; verify that the latter produces visibly lower
   confidence rather than fabricated precision.
7. **Metric interaction scenario:** test a synthetic quadriceps-mass increase so absolute and
   body-mass-relative aerobic Measures cannot be conflated.

## Source register

Primary studies and authoritative statements used for consequential claims:

- Ross R, et al. AHA scientific statement on cardiorespiratory fitness assessment. *Circulation*
  (2016). [DOI](https://doi.org/10.1161/CIR.0000000000000461).
- Garber CE, et al. ACSM position stand on quantity, quality and individualization of exercise for
  apparently healthy adults. *Medicine & Science in Sports & Exercise* (2011).
  [DOI](https://doi.org/10.1249/MSS.0b013e318213fefb).
- Poole DC, et al. Critical power and the physiological intensity-domain boundary. *Medicine &
  Science in Sports & Exercise* (2016).
  [DOI](https://doi.org/10.1249/MSS.0000000000000939).
- Iannetta D, et al. Direct comparison of fixed-percentage prescription with individually measured
  domains in 100 women and men. *Medicine & Science in Sports & Exercise* (2020).
  [DOI](https://doi.org/10.1249/MSS.0000000000002147).
- Inglis EC, et al. Randomized six-week domain-specific cycling training trial in 84 healthy young
  adults. *Medicine & Science in Sports & Exercise* (2024).
  [DOI](https://doi.org/10.1249/MSS.0000000000003406).
- Inglis EC, et al. Central and peripheral analyses from the six-week domain-specific training
  trial. *Medicine & Science in Sports & Exercise* (2025).
  [DOI](https://doi.org/10.1249/MSS.0000000000003697).
- Turnes T, et al. Four-week severe-domain interval comparison in recreational cyclists. *European
  Journal of Applied Physiology* (2016).
  [DOI](https://doi.org/10.1007/s00421-015-3263-0).
- Marterer N, et al. Six-week lower-body cycling HIIT with lower- and upper-body outcome tests.
  *International Journal of Sports Medicine* (2020).
  [DOI](https://doi.org/10.1055/a-1073-8016).
- Basset FA, Boulay MR. Treadmill/cycle testing specificity in runners, triathletes and cyclists.
  *European Journal of Applied Physiology* (2000).
  [DOI](https://doi.org/10.1007/s004210050033).
- Pallarés JG, et al. Reliability and validity of ventilatory and blood-lactate thresholds in
  cyclists. *PLOS ONE* (2016). [DOI](https://doi.org/10.1371/journal.pone.0163389).
- Karsten B, et al. Validity and reliability of critical-power field testing. *European Journal of
  Applied Physiology* (2015). [DOI](https://doi.org/10.1007/s00421-014-3001-z).

