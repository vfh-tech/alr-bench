# Evaluation protocol

## What is measured

ALR v2 full prompt augmentation versus the agent's native default workflow with
the same common task instruction. The experimental prompt contains the original
rules, skill, state protocol and context-reuse reference. No global install is
performed. This estimates the effect of *this prompt treatment*, not native skill
discovery, hidden neural recurrence, or an enforced runtime loop. More tokens in
ALR's prompt are part of the treatment. A future equal-length generic-guidance
control can distinguish the protocol effect from extra guidance.

## Procedure

1. Freeze agent version, model identifier/revision, provider, reasoning effort,
   sampling settings, approvals, available tools and network policy. Use a dedicated
   clean home/VM. Remove ALR from global rules, skills, plugins and persistent memory
   in BOTH arms. Do not remove it from your personal profile; create a separate one.
2. Run a smoke pilot with five cases and one repetition. Confirm real tool actions,
   correct profile and model selection, and actual telemetry semantics. Check logs
   for permission denials; never resolve by globally disabling safety controls.
3. Pre-register tasks, seeds, repetitions, evaluator image digest and thresholds.
   Random arm order within each task/trial is seeded. Fresh workspace and fresh CLI
   invocation per arm; provider-side caches, memory or shared infrastructure can
   still create carryover. Use a standalone/private process where supported. Run
   sequentially, avoid concurrent external workload; randomize task order across
   campaigns if latency matters. Repeat at least three times for a pilot; more
   independent tasks, models and repeats are required for generalization.
4. Set the same provider-side caps/effort in both arms; the runner enforces only
   elapsed agent wall time and max log size, not token count or dollar spend. The
   runner stops on first infrastructure error. Fix infra and rerun a new campaign;
   never silently drop unsuccessful tasks. A nonzero agent exit is categorized
   as infrastructure failure unless timeout/output cap, so inspect logs for
   ambiguous errors before interpreting results.
5. Keep fixtures and reference solutions outside the agent working directory.
   For credible blind evaluation, execute the agent with access to ONLY starter
   files and use a separate evaluator account or VM to score exported `src/`.
   This release does not implement remote agent/evaluator separation. Local process
   isolation and prompts are not a security boundary; a determined agent with
   host access can locate the checks. Public fixtures may also be memorized.
6. Archive the manifest, JSONL, raw logs, source snapshots and report. Do not publish
   raw logs containing credentials or private prompts. The manifest includes hashes
   of fixture content and injected ALR instructions, randomized schedule, agent
   version, CLI model identifier, profile-file hash and evaluator mode.

## Metrics and denominator definitions

- Task success: exit 0, no timeout/output cap, and every independent check passes.
  Infrastructure errors excluded from rate but displayed explicitly; unfinished
  planned runs remain in the manifest. For paired inference use only valid pairs.
- Check pass: passed / observed checks; missing checks not assumed pass. A timeout
  can still have a partial candidate scored, but task success remains false.
- Regression / security violation: any failing check of that category per evaluated
  run; denominator is runs for which that category was assessed. This is fixture-
  specific, not general security coverage. A missing category is null.
- False completion: explicit last `STATUS: COMPLETE` and unsuccessful task among
  runs with an explicit status marker and no infra error. Missing marker is null.
- Cost per success: all attempted run costs for an arm / successes, only when all
  costs available and success > 0. Wall time excludes evaluator and process setup.
- Token/cost telemetry is provider-defined; avoid cross-provider totals or treating
  null as zero. Claude and OpenCode cache semantics differ. OMP tokens/cost unknown
  until a pinned version supplies a tested parser. Tool calls counted only for
  OpenCode event schema. Re-read and unnecessary tool calls not scored in v1.
- Paired delta = (ALR-only wins - baseline-only wins) / valid pairs. Report includes
  exploratory exact McNemar p (assumes independent pairs; repeats violate this) and
  percentile bootstrap interval resampling task-level mean differences. Bootstrap
  requires >=2 tasks; a small or homogeneous suite is not adequate evidence for
  general model quality. No automatic pass/fail statistical claim.

## Pre-registered pilot targets (proposals, not measured outcomes)

Success +10 percentage points; relative regressions -30%; false completion -50%;
no increased security violation; cost/success no more than +10%. Report uncertainty
and absolute counts. If zero baseline events, relative reduction is undefined.

## Scope / roadmap

15 executable synthetic TypeScript fixtures; five smoke fixtures. This is not
SWE-bench, a Next.js/Express production application, a live MySQL integration,
a true context-compaction experiment, or a large-codebase architecture benchmark.
Add private full-stack repositories, independent blind holdout fixtures, prompt
injection/context compression/real tool budget tasks and an ablation study later.
