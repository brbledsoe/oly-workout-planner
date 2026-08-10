# Validation Package A: Olympic-weightlifting science

## Research question

For non-elite adult recreational trainees who already perform the competition lifts and do not
need clinical programming, what scientific knowledge can defensibly support a five-week
Prescription intended to improve snatch and clean-and-jerk performance?

## Decision summary

The knowledge package can support a useful bounded model, but it cannot support a universal
five-week program or an exact physiological optimum.

- Define the Goal by the two valid competition outcomes: best successful snatch and best
  successful clean and jerk. Preserve total as a derived Measure, not as permission for one lift to
  hide deterioration in the other.
- Treat high-load lift-specific skill, relevant maximal-force capacity, and rapid force/power
  expression as distinct Development Targets. The first is directly necessary to perform the
  lifts; the latter two are conditional contributors whose importance depends on Target Status.
- Require practice that preserves the defining task of both lifts. Squats, pulls, presses and lift
  variations may provide qualified support, but none is a universal substitute for both competition
  lifts.
- Evaluate skill practice, strength work, pulls and endpoint preparation with different native
  quantities. Do not reduce them to one tonnage, one load percentage or one fulfillment score.
- Use the person's recent tolerated exposure and current performance as the starting anchor. The
  reviewed evidence does not establish a universal minimum, optimum or week-to-week increment for
  this Reference Population.
- If week five contains a competition-like maximum test, a bounded reduction in accumulated
  training stress is scientifically plausible. Exact taper magnitude and timing remain uncertain and
  cannot be prescribed universally from the available weightlifting evidence.

The main implementation consequence is that `unknown` must survive. A missing squat result,
barbell-trajectory analysis or validated technical assessment does not prove a limitation and does
not authorize the engine to invent one.

## Scope and applicability

This synthesis applies to the Validation Package A Reference Population:

- adults;
- recreational, non-elite trainees;
- already able to perform the snatch and clean and jerk;
- not currently requiring medical, injury-rehabilitation or clinical programming; and
- a five-week planning horizon.

Evidence drawn from elite adults, juniors or high-level competitors is marked as extrapolation. The
package does not prescribe rapid body-mass reduction, select a competition weight category, diagnose
mobility or injury, or infer tissue load from an exercise name.

### Evidence labels used below

- **Normative**: the sport's official rules define the outcome.
- **Direct causal**: a training intervention measured snatch and clean-and-jerk outcomes.
- **Associative**: a cross-sectional or longitudinal association; it does not prove that changing the
  correlate changes the competition lift.
- **Biomechanical**: the study describes successful execution or load-dependent mechanics; it does
  not by itself validate a training prescription.
- **Practice observation**: a survey or case series useful for plausibility, not a universal rule.
- **Inference**: the proposed package relationship is a transparent synthesis rather than a directly
  tested rule.

## Goal definition

The International Weightlifting Federation recognizes two lifts in order, snatch followed by clean
and jerk. An athlete receives three attempts in each; the total is the sum of the best successful
result in each lift, and a valid total requires at least one successful result in both. This is the
normative basis for the Goal and its Measures ([IWF Technical and Competition Rules and Regulations,
2025](https://iwf.sport/wp-content/uploads/downloads/2025/05/IWF-TCRR-2025-as-of-01-June-2025.pdf)).

Recommended canonical Goal:

> Increase the Training Subject's best valid snatch and best valid clean-and-jerk performance under
> a declared competition or standardized competition-like test context.

The requested wording says improve **snatch and clean-and-jerk**, so the two lift outcomes are jointly
necessary. `total_kg` is useful, but an increased total does not establish that both requested
outcomes improved. The package should preserve:

- `best_valid_snatch_kg`;
- `best_valid_clean_and_jerk_kg`; and
- `total_kg = snatch + clean_and_jerk` only when both are valid.

Body mass, test setting, attempt sequence, judging standard and equipment belong to Measure context.
Body-mass-normalized scores may answer comparison questions, but they are not substitutes for the
person's requested raw lift outcome unless the Goal Request explicitly says so.

## Target Kinds and Development Targets

| Development Target | Target Kind | Why it belongs | Important limit |
|---|---|---|---|
| Snatch-specific skill under progressively relevant load | Skill | A valid snatch is a rule-bound coordinated task; successful and unsuccessful attempts differ in aspects of barbell/lifter positioning and catch mechanics. | No single bar path is a universal ideal, and an elite kinematic difference is not a causal training rule. |
| Clean-specific skill under progressively relevant load | Skill | The clean is a distinct first phase of the clean and jerk and imposes different force and displacement demands from the snatch. | A clean, clean pull and clean-and-jerk attempt are different exposures. |
| Jerk-specific skill under progressively relevant load | Skill | The jerk determines whether a successfully cleaned load becomes a successful clean and jerk. | A press or push press does not fulfill competition-jerk practice. |
| Relevant maximal-force capacity | Physiological capability | Squat and isometric-pull strength show strong associations with lift performance across several competitive samples. | Association is not a validated diagnosis of the person's limiting factor and does not supply a universal strength ratio. |
| Rapid force and power expression in relevant movement conditions | Physiological capability | Force-time, jump and barbell force-velocity measures associate with weightlifting performance, and the lifts require accelerating a barbell. | “Explosiveness” must not become one opaque score; force, velocity, power, impulse and rate of force development remain distinct. |
| Position-specific range of motion and control | Performance capability | A person must attain and control the positions required by their chosen valid lift technique. | This is only a Development Target when an applicable assessment identifies a limitation. No universal mobility screen or threshold was found. |

The maximal-force evidence is substantial enough for a qualified Contribution, not a claim that more
strength always improves the lifts. Stone and colleagues found strong scaled associations between
1RM squat and weightlifting outcomes across 65 lifters, with an allometrically scaled squat/snatch
correlation of 0.84 ([first-party study record](https://etsu.elsevierpure.com/en/publications/relationship-of-maximum-strength-to-weightlifting-performance/)).
In 19 well-trained adults, front squat and overhead press correlated with both competition lifts, but
the authors explicitly warned that longitudinal research is needed before inferring causation
([Zecchin et al., 2023](https://doi.org/10.1519/JSC.0000000000004433)). In 12 novice-to-advanced
lifters, isometric mid-thigh-pull peak force and several force-time quantities also correlated with
competition performance ([Beckham et al., 2013](https://pubmed.ncbi.nlm.nih.gov/23903539/)).

Rapid force/power measures are plausible indicators but not interchangeable diagnoses. A 52-lifter
retrospective study found squat-jump height useful across a heterogeneous competitive cohort, while
some relationships differed by sex and test scaling ([Travis et al., 2018](https://doi.org/10.3390/sports6020046)).
The engine therefore must not infer that a low jump result proves a snatch or jerk power limitation.

## Qualified Contributions and relationship semantics

| From | To | Relationship | Confidence and qualification |
|---|---|---|---|
| Snatch-specific skill | Snatch outcome | **Jointly necessary** with the physical capacity to move the selected load | High conceptual confidence; exact technical evaluator remains individualized. |
| Clean-specific skill | Clean-and-jerk outcome | **Jointly necessary** with jerk skill and physical capacity | High conceptual confidence; clean practice alone cannot satisfy the jerk requirement. |
| Jerk-specific skill | Clean-and-jerk outcome | **Jointly necessary** with clean skill and physical capacity | High conceptual confidence; press strength is supporting, not substitutive. |
| Relevant maximal-force capacity | Both lift outcomes | **Conditional supporting contribution** | Moderate associative evidence; importance depends on Target Status and does not imply unlimited benefit. |
| Rapid force/power expression | Both lift outcomes | **Conditional supporting contribution** | Moderate-to-low direct confidence because most evidence is cross-sectional, mechanically modeled or from surrogate tests. |
| Position-specific range/control | Affected lift skill | **Conditional enabler** | Only active when an applicable assessment shows that the person cannot attain/control a necessary position. |
| Competition-lift practice | Matching skill requirement | **Direct coverage** | Strong task-specific inference; dose optimum unknown. |
| Partial lift variations | Matching phase or error-specific requirement | **Partial or conditional substitution** | Must name the phase/skill it covers. It cannot silently count as the full lift. |
| Squats, pulls and presses | Force/strength requirement | **Supporting coverage** | Exercise-specific; no universal conversion into competition-lift fulfillment. |
| Reduced accumulated fatigue before a week-five maximum test | Expression of current capability | **Conditional endpoint preparation** | Plausible from case and practice data; not a chronic Development Target. |

Biomechanical evidence supports keeping technique contextual. In 61 elite male lifters at world
championships, successful and forward-dropped snatches differed modestly in backward displacement
into the catch and catch drop distance, while maximum bar height did not differ
([Nagao et al., 2019](https://doi.org/10.3390/sports7060151)). Other successful-versus-unsuccessful
work also reports kinematic differences ([Gourgoulis et al., 2009](https://doi.org/10.1519/JSC.0b013e318196b843)).
These findings justify recording lift success and optional technique observations, but not a universal
trajectory threshold or a rule that every athlete must copy an elite mean.

## Target Status evidence

Target Status must be supplied explicitly by a validation scenario or inferred by a named,
applicable, versioned rule. Recommended evidence states follow.

### Snatch, clean and jerk skill

Potential evidence:

- repeated technically adjudicated attempts at declared loads;
- attempt outcome (`valid`, `invalid`, `not_attempted`) and reason when reliably observed;
- standardized video or barbell-kinematic observations with protocol and model version; and
- an expert technical assessment that names the specific phase and uncertainty.

Do not infer a skill limitation from one missed maximum. Do not infer an ideal technique from body
dimensions alone. Elite kinematic comparisons show group and load-dependent differences, but they do
not validate universal thresholds; for example, top-elite and sub-elite lifters differed in several
3D snatch characteristics in a sample of only 12 men in one body-mass category
([Li et al., 2018](https://doi.org/10.1016/j.heliyon.2018.e00658)).

### Relevant maximal-force capacity

Potential evidence:

- recent, standardized front-squat or back-squat performance;
- standardized isometric mid-thigh-pull peak force and force-time variables; and
- lift-specific pull performance, when the exact protocol is known.

These Measures are not interchangeable. The package must not use an unvalidated ratio such as
“front squat must equal X% of clean and jerk” as a universal classification rule. A missing strength
test produces `unknown`, not `sufficient` or `limiting`.

### Rapid force/power expression

Potential evidence:

- a standardized squat jump or countermovement jump with protocol-specific outcome;
- force-time quantities from an isometric pull; or
- barbell force-velocity data from a validated lift-specific protocol.

The two-load snatch-pull force-velocity model predicted 1RM snatch closely in eight elite German
lifters, but this is a small elite validation sample and a prediction Measure, not proof that changing
one modeled component will improve the lift ([Sandau et al., 2021](https://doi.org/10.3390/jfmk6020035)).
For the recreational Reference Population, use it only when the same equipment, protocol and
applicability conditions hold; otherwise status is `unknown`.

### Outcome-status uncertainty

Competition performance itself varies. Across repeated international results, elite within-athlete
variation was approximately 2–3% for the individual lifts and total
([McGuigan and Kane, 2004](https://doi.org/10.1519/12312.1)). That estimate cannot be copied as a
recreational threshold, but it demonstrates why a small observed change is not automatically a true
adaptation. Validation Package A may compare deterministic prescriptions, but it must not promise
that a five-week test result precisely measures physiological change.

## Training Requirements and Requirement Evaluators

### R-WL-1 — Preserve practice of both competition outcomes

**Requirement:** Provide technically acceptable practice that retains the defining task of the
snatch and the clean and jerk across the horizon, unless a hard constraint makes the Goal infeasible.

**Relationship:** The snatch and clean-and-jerk branches are jointly necessary for this Goal Request.
Within clean and jerk, clean and jerk skill are jointly necessary. Strong work on one branch does not
compensate for absent work on another.

**Evaluator:** `competition_lift_practice_v1` should use exercise identity, lift phase, prescribed
load relative to that exact exercise's current reference performance, sets, repetitions/attempts,
attempt validity, technical-quality state and temporal distribution. It may report partial coverage
by lift and phase. It must not output one universal fulfillment percentage.

### R-WL-2 — Supply enough task-relevant exposure to plausibly improve, without assuming more is better

**Requirement:** Anchor volume, intensity and frequency to the person's recent tolerated exposure
and change them only within explicit bounds supplied by the planning scenario or a future evidence
record.

**Relationship:** Threshold/conditional. Too little exposure may be inadequate; excessive exposure
may impair quality or preparedness. The available evidence does not identify universal boundaries
for Validation Package A.

**Evaluator:** `lift_exposure_distribution_v1` should preserve, per exercise family:

- repetitions/attempts and sets;
- external load and the denominator used for relative load;
- successful, missed and unknown attempts;
- session and weekly distribution; and
- recent-exposure comparison.

Tonnage may be retained as one descriptor inside an exercise family. It cannot merge snatches,
jerks, squats and pulls into a universal physiological load.

The strongest direct programming study located randomized 51 experienced junior lifters to three
volume conditions for 10 weeks; a moderate-volume condition improved snatch, clean and jerk, and
squat more favorably than lower or higher volumes under that study's periodized program
([González-Badillo et al., 2005](https://doi.org/10.1519/R-15574.1)). A related 10-week experiment in
29 experienced junior lifters found a non-linear response to the amount of very-high-relative-load
work ([González-Badillo et al., 2006](https://doi.org/10.1519/R-16284.1)). These are direct causal
signals against “more is always better.” They do **not** establish the optimal dose for adults,
recreational lifters, concurrent three-Goal training, or five weeks.

### R-WL-3 — Address an evidenced force/strength limitation when one is known

**Requirement:** When Target Status identifies relevant maximal-force capacity as limiting, include
exercise-specific strength exposure that is compatible with the competition-lift practice and other
Goals.

**Relationship:** Conditional supporting requirement; inactive or lower priority when status is
`sufficient` or `unknown`. The engine must not diagnose the limitation from a missing test.

**Evaluator:** `strength_exposure_v1` should keep front squat, back squat, overhead press and other
patterns distinct, using exercise identity, range-of-motion standard, load relative to the same
exercise reference, repetitions, sets, effort/proximity-to-failure if known, and weekly distribution.
Its output describes the supplied strength exposure; it does not predict a percentage gain in the
competition lifts.

### R-WL-4 — Address an evidenced rapid-force/power limitation when one is known

**Requirement:** When an applicable assessment identifies a relevant limitation, provide an exposure
whose force/velocity intent and task relationship are explicit.

**Relationship:** Conditional supporting requirement. It cannot be activated merely because the
Goal is weightlifting.

**Evaluator:** `force_velocity_exposure_v1` should preserve exercise, load, measured or intended
velocity state, catch/no-catch distinction, sets and repetitions. If velocity or force is not
measured, it remains unknown; the engine may record an intent but must not invent mechanical power.

### R-WL-5 — Prepare for the declared week-five outcome test

**Requirement:** If the Validation Package evaluates a maximum or competition-like outcome in week
five, reduce conflicting accumulated training stress sufficiently to permit performance expression.
If there is no endpoint test, this Requirement is not applicable.

**Relationship:** Conditional endpoint requirement, not a Development Target and not evidence of
adaptation.

**Evaluator:** `endpoint_preparation_v1` should compare the final period with the person's preceding
planned exposure by component, preserving volume, intensity, frequency, exercise specificity and
training-cessation timing separately. The reviewed evidence does not justify one mandatory taper
percentage or duration.

A two-athlete case series reported competition preparedness after an overreach and multi-week taper,
but the sample and 28-week preparation make it weak evidence for a five-week recreational plan
([Travis et al., 2020](https://doi.org/10.1519/JSC.0000000000003312)). A survey of 146 competitive
lifters describes common reductions in volume and variable changes in intensity/frequency, but it is
self-report of practice rather than an efficacy trial
([Winwood et al., 2023](https://doi.org/10.1519/JSC.0000000000004324)). These sources support
representing a taper transformation, not fixing its parameters.

## Viable Prescription Components

The following are viable parameterized component families. “Viable” means the package may construct
them when a Requirement and Target Status justify them; it does not mean every program includes all
of them.

| Component family | Direct coverage | Possible supporting coverage | Guardrail |
|---|---|---|---|
| Competition snatch practice | Snatch skill and outcome specificity | Force/power exposure | Count exact attempts once; misses and unknown validity stay visible. |
| Competition clean-and-jerk practice | Clean skill, jerk skill and outcome specificity | Force/power exposure | One combined attempt contains one clean and one jerk, not two independent full doses. |
| Separate clean practice | Clean skill | Force/strength exposure | Does not count as jerk practice. |
| Separate jerk practice from rack/blocks | Jerk skill | Overhead force exposure | Does not count as clean practice. |
| Snatch or clean partials/variations | Named phase or technical requirement | Force/velocity exposure | Coverage must name the phase; no automatic full-lift equivalence. |
| Snatch and clean pulls | Pull-specific force/velocity requirement | Early lift-position practice | No catch or overhead fixation; cannot substitute for complete-lift skill. |
| Front or back squat | Relevant maximal-force requirement | Shared lower-body/quad exposure | Keep variant, range and dose explicit; correlation does not guarantee lift transfer. |
| Press or overhead-strength variation | Conditional overhead force/control requirement | Jerk support | Does not fulfill jerk skill. |
| Endpoint taper transformation | Week-five performance expression | Recovery opportunity | Applicable only when the horizon ends in a declared test. |

Pull and full-lift loads are not mechanically equivalent. Load changes alter snatch kinematics
([Akkus, 2012](https://doi.org/10.1519/JSC.0b013e318231abe9)), and pull force-velocity testing uses
its own protocol and model. Therefore a percentage must always name its denominator, such as
`percent_of_current_snatch_reference` or `percent_of_pull_1rm`; a bare `percent_1rm` is insufficient.

## Five-week progression knowledge

No reviewed controlled study establishes an optimal five-week progression for the stated Reference
Population, especially while concurrently pursuing quadriceps hypertrophy and cycling-based aerobic
fitness. The package should encode the following bounded knowledge instead:

1. **Specificity persists across the horizon.** Both lifts need represented practice; assistance
   work cannot silently replace the exact outcomes.
2. **Progression is relative to Starting Context.** Recent tolerated exercise-specific exposure and
   current lift references are required inputs. If unavailable, the planner must expose consequential
   uncertainty or choose a conservative scenario-bound default labeled as policy, not science.
3. **More volume and more near-maximal work are not monotonically better.** The 10-week randomized
   studies support rejecting extremes, but their exact dose cannot be transferred as a five-week
   optimum.
4. **Load, volume, frequency, specificity and technical quality remain separate axes.** Increasing
   one does not imply the others should rise.
5. **Week-five testing changes the final-week objective.** A test-specific reduction in accumulated
   stress is defensible, but the exact transformation is a low-confidence planning policy.
6. **A five-week Prescription may improve observed performance without proving chronic adaptation.**
   Skill expression, fatigue dissipation, measurement noise and biological adaptation can all affect
   the observed result.

Long-term weekly monitoring in two Olympic lifters found individual changes in snatch-pull
force-velocity variables and theoretical snatch performance across macrocycles, but relationships
with simple training-load summaries were not stable across both athletes
([Sandau and Granacher, 2022](https://doi.org/10.1519/JSC.0000000000004228)). This reinforces the
decision not to turn tonnage or one force-velocity profile into a universal progression controller.

## Measures

### Goal outcome Measures

- best valid snatch load;
- best valid clean-and-jerk load;
- derived total when both are valid;
- body mass and, if relevant, weight category;
- test date, venue/context, judging standard and equipment;
- all attempts, not only the best result; and
- whether the result is training, standardized test or sanctioned competition.

### Development Target Measures

- lift-specific attempt success and explicit technical observations;
- front- or back-squat performance under a declared depth and protocol;
- isometric mid-thigh-pull peak force and named force-time quantities under a standardized protocol;
- squat-jump/countermovement-jump outcome with device and protocol;
- snatch-pull force-velocity quantities only when the validated equipment and model are used; and
- position-specific range/control assessment only when an applicable method is supplied.

### Prescription Measures

- exercise and variation Domain Identity;
- scheduled sets, repetitions/attempts, external load and relative-load denominator;
- combined-versus-separate clean and jerk structure;
- intended execution and rest structure;
- session/day/week placement; and
- measured velocity, force or technical quality only when actually available.

Measures do not become Development Targets. A jump result may inform rapid-force Target Status; it
is not itself the adaptation. A planned barbell load is external work; it is not inferred tissue load,
internal response or observed adaptation.

## Consequential Scientific Knowledge Package records

Each record below needs a stable Domain Identity, package version, claim type, applicability,
evidence links, evidence type, confidence/uncertainty, and forbidden inference. Suggested first-pass
records follow.

| Record id | Record purpose | Required qualification |
|---|---|---|
| `goal.weightlifting.competition_lifts.v1` | Defines the two outcomes and total derivation | IWF rule version and test-context distinction. |
| `contribution.snatch_skill.to_snatch.v1` | Direct qualified Contribution | Skill and load relevance; dose optimum unknown. |
| `contribution.clean_skill.to_clean_and_jerk.v1` | Direct qualified Contribution | Joint necessity with jerk and physical capacity. |
| `contribution.jerk_skill.to_clean_and_jerk.v1` | Direct qualified Contribution | Joint necessity with clean and physical capacity. |
| `contribution.max_force.to_weightlifting.v1` | Conditional supporting Contribution | Primarily associative evidence; no universal ratio or unlimited monotonic benefit. |
| `contribution.rapid_force_power.to_weightlifting.v1` | Conditional supporting Contribution | Preserve force, velocity, power and time-window distinctions. |
| `requirement.competition_lift_practice.v1` | Requires both outcome branches | No cross-lift compensation; partials cover only named phases. |
| `requirement.exposure_distribution.v1` | Guards against too little/too much exposure | Exact bounds unknown for this package; Starting Context required. |
| `requirement.strength_if_limiting.v1` | Activates strength support | Needs applicable Target Status; unknown cannot activate it as fact. |
| `requirement.rapid_force_if_limiting.v1` | Activates force/velocity support | Needs applicable Target Status; intent is not measured output. |
| `requirement.endpoint_preparation.v1` | Supports week-five test expression | Conditional on test; parameters are low-confidence policy. |
| `interaction.assistance_fatigue_with_lift_quality.v1` | Represents plausible harmful overlap | Direction and magnitude are context-dependent; no invented fatigue conversion. |
| `measure.competition_lift_result.v1` | Stores outcomes and attempts | Validity, context, body mass and uncertainty required. |
| `measure.neuromuscular_surrogate.v1` | Stores squat/jump/IMTP/pull observations | Protocol-specific; cannot diagnose a limiting Target universally. |

The evidence sources themselves should be first-class records, not citations pasted onto a final
program after selection. Every generated Contribution or Requirement assertion should be able to
point to the exact claim record and package version used.

## Uncertainty and unresolved gaps

1. **No validated five-week optimum.** Direct volume evidence is 10 weeks in experienced juniors;
   taper evidence is observational, self-reported or limited case work.
2. **No universal minimum effective competition-lift dose.** The package can calculate exposure but
   cannot honestly label a fixed weekly number as universally adequate from the reviewed evidence.
3. **No validated Target Status ratios.** Squat-to-lift, pull-to-lift and snatch-to-clean-and-jerk
   ratios may describe an athlete but do not by themselves diagnose the limiting target.
4. **Limited causal evidence for assistance exercises.** Correlations support plausibility for squat
   and press strength; they do not prove how much improvement transfers to either competition lift.
5. **Technique is individualized and under-validated as a prescription rule.** Kinematics can
   describe attempts, but universal bar-path thresholds and error-to-exercise mappings are not
   established.
6. **Surrogate monitoring is population- and protocol-sensitive.** Elite, junior and mixed-level
   samples do not transfer cleanly to recreational adults.
7. **Concurrent-Goal interactions are not resolved here.** The interaction ticket must determine how
   cycling and quadriceps-hypertrophy prescriptions affect lift practice quality, lower-body strength
   work, scheduling and total cost without inventing a universal fatigue unit.
8. **Starting Context remains consequential.** Training age alone does not reveal technical status,
   recent tolerated dose, recovery capacity or the limiting contributor.
9. **Outcome change is not identical to adaptation.** Five-week performance may reflect learning,
   readiness, attempt selection and measurement variation as well as biological change.

These are not reasons to abandon the package. They define which decisions belong to scientific
claims, which must remain scenario-bounded Planning Policy, and where the engine must report
`unknown` or honest infeasibility.

## Questions to graduate into later Wayfinder tickets

1. What exact evidence-artifact schema distinguishes a scientific claim, a practice-derived planning
   policy and a Validation Package assumption?
2. How will Validation Profiles supply recent tolerated lift exposure without turning synthetic
   values into claimed population norms?
3. Which technical observations can the prototype accept as explicit scenario facts, and which
   Target Status inferences must remain unsupported?
4. How will Requirement Fulfillment represent joint necessity across snatch, clean and jerk while
   allowing partial phase coverage?
5. What candidate-generation transformations preserve both competition lifts while substituting
   lower-cost variations under time constraints?
6. How will the cross-Goal Interaction package model scheduling and accumulated lower-body cost from
   cycling, hypertrophy work, squats, pulls and competition lifts without one universal load score?
7. Is week five always a standardized outcome test in Validation Package A? If so, what low-confidence
   taper policy is acceptable for the prototype, and how will its uncertainty be explained?
8. What evidence threshold will allow a future knowledge-package version to promote a
   coach-informed rule into a scientifically supported rule?

## Primary source register

- International Weightlifting Federation. [Technical and Competition Rules and Regulations,
  2025](https://iwf.sport/wp-content/uploads/downloads/2025/05/IWF-TCRR-2025-as-of-01-June-2025.pdf).
- Stone MH, Sands WA, Pierce KC, Carlock J, Cardinale M, Newton RU. [Relationship of maximum
  strength to weightlifting performance](https://etsu.elsevierpure.com/en/publications/relationship-of-maximum-strength-to-weightlifting-performance/).
- González-Badillo JJ, Gorostiaga EM, Arellano R, Izquierdo M. [Moderate resistance training volume
  produces more favorable strength gains than high or low volumes during a short-term training
  cycle](https://doi.org/10.1519/R-15574.1).
- González-Badillo JJ, Izquierdo M, Gorostiaga EM. [Moderate volume of high relative training
  intensity produces greater strength gains compared with low and high volumes in competitive
  weightlifters](https://doi.org/10.1519/R-16284.1).
- Beckham G et al. [Relationships of isometric mid-thigh pull variables to weightlifting
  performance](https://pubmed.ncbi.nlm.nih.gov/23903539/).
- Travis SK, Goodin JR, Beckham GK, Bazyler CD. [Identifying a test to monitor weightlifting
  performance in competitive male and female weightlifters](https://doi.org/10.3390/sports6020046).
- Zecchin A, Puggina EF, Hortobágyi T, Granacher U. [Association between foundation strength and
  weightlifting exercises in highly trained weightlifters](https://doi.org/10.1519/JSC.0000000000004433).
- Nagao H et al. [A biomechanical comparison of successful and unsuccessful snatch attempts among
  elite male weightlifters](https://doi.org/10.3390/sports7060151).
- Gourgoulis V et al. [Unsuccessful vs. successful performance in snatch lifts: a kinematic
  approach](https://doi.org/10.1519/JSC.0b013e318196b843).
- Li X et al. [Comparative 3-dimensional kinematic analysis of snatch technique between top-elite
  and sub-elite male weightlifters](https://doi.org/10.1016/j.heliyon.2018.e00658).
- Akkus H. [Kinematic analysis of the snatch technique for lifting different barbell
  weights](https://doi.org/10.1519/JSC.0b013e318231abe9).
- Sandau I, Chaabene H, Granacher U. [Predictive validity of the snatch-pull force-velocity profile
  to determine the snatch one-repetition maximum](https://doi.org/10.3390/jfmk6020035).
- Sandau I, Granacher U. [Long-term monitoring of training load, force-velocity profile, and
  performance in elite weightlifters](https://doi.org/10.1519/JSC.0000000000004228).
- Travis SK et al. [Preparing for a national weightlifting championship: a case
  series](https://doi.org/10.1519/JSC.0000000000003312).
- Winwood PW, Keogh JWL, Travis SK, Pritchard HJ. [The tapering practices of competitive
  weightlifters](https://doi.org/10.1519/JSC.0000000000004324).
- McGuigan MR, Kane MK. [Reliability of performance of elite Olympic
  weightlifters](https://doi.org/10.1519/12312.1).
