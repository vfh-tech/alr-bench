# ALR-Bench v1.0.0

**Reproducible A/B evaluation for Adaptive Loop Reasoning v2.0**

ALR-Bench compares the same coding agent and model with ALR disabled versus the
original ALR v2 guidance injected into the task prompt. It includes 15 executable
TypeScript tasks, independent behavioral checks, a zero-API-cost mock adapter,
four experimental CLI integrations, a reproducibility manifest and an offline
HTML dashboard. No npm dependencies. Node.js 22.16+; Linux recommended.

> Mock results validate the harness only. They are not evidence of ALR performance.
> Real agent CLI runs can incur charges; they require a separate clean benchmark
> profile and explicit `--allow-live`. No global config is modified automatically.

## Quick start (no API keys)

```bash
node --version
npm test
npm run bench -- --agent mock --suite smoke --trials 1
npm run bench -- --list
```

Open the printed `results/<run-id>/report.html` in your browser. A smoke run is
5 tasks × 2 arms = 10 runs. Both mock arms intentionally use the exact same
reference solution; 100% success in each arm is expected. The fixture tests also
verify that each broken starter fails and its regression checks already pass.

## Install and run with an AI coding agent

Copy this prompt into Claude Code, OpenCode, Oh My Pi (OMP), or Antigravity, with
this project as the current directory:

```text
Set up ALR-Bench v1.0.0 from this repository. Read README.md and
 docs/METHODOLOGY.md. Detect the OS, Node version, installed agent CLI and its
 --help/--version output. Do not modify my global skills, rules, plugins,
 credentials, or provider configuration. Use a separate clean benchmark
 profile/VM; no ALR instructions or memory may leak into the baseline.
 Run npm test and the mock smoke benchmark first. Verify results JSONL and
 report.html, not just command exit codes. Report actual test counts and any
 unsupported flags. Prepare a profile from configs/profile.example.json using
 only approved environment variables and scoped tool permissions. Ask me to
 authorize real paid API execution and supply the exact model identifier
 before launching any live benchmark. Do not invent token/cost values or
 label mock results as real. Never disable global permission safeguards.
```

## Live A/B test

1. Use a dedicated disposable Linux VM or tightly scoped agent container with no
   unrelated host files, secrets, shared memory, or global ALR. Install and authenticate
   the target CLI in that environment. The clean profile is user-managed; the runner
   cannot prove the absence of external configuration or provider memory.
2. Copy `configs/profile.example.json` to a private `profiles/clean.json`. Replace
   all example absolute paths, provision the directories, and set `attestClean`
   to true only after confirming isolation. Set `inheritEnv` to the minimal list
   of required credential variable NAMES (e.g. `ANTHROPIC_API_KEY`), not values.
   Use the same extra flags and permissions in both arms. Credentials/config paths
   vary by agent and version; validate them with the installed CLI. No shell is used
   to invoke agent commands.
3. Pick a model available to your CLI. Replace `MODEL_ID` in the examples; these
   are placeholders, not verified provider identifiers. Run one pair first with
   `--tasks T01 --trials 1`, then the full smoke suite.

```bash
npm run bench -- --agent claude-code --model MODEL_ID --suite smoke --trials 3 --allow-live --profile profiles/clean.json
npm run bench -- --agent opencode --model PROVIDER/MODEL --suite smoke --trials 3 --allow-live --profile profiles/clean.json
npm run bench -- --agent omp --model MODEL_ID --suite smoke --trials 3 --allow-live --profile profiles/clean.json
npm run bench -- --agent antigravity --model MODEL_ID --suite smoke --trials 3 --allow-live --profile profiles/clean.json
```

| Adapter | Invocation | Telemetry |
|---|---|---|
| Claude Code | `claude -p ... --output-format json` | result usage + reported cost |
| OpenCode | `opencode run --standalone ... --format json` | step_finish tokens/cost, tool_use count |
| OMP | `omp -p --mode json --no-session ...` | raw events, token/cost null |
| Antigravity CLI | `agy -p ... --output-format json` | result usage; cost null |

All live adapters are **experimental**: command shapes based on documentation,
preflight checks version/help for required flags, but no real model run was
performed in the build environment. The Antigravity adapter is for `agy` CLI, not
IDE UI. Do not use session resume, default model fallback or a shared server in
an A/B comparison. If an installed CLI differs, adapt `src/adapters.ts` and pin
its version, then rerun tests. Official references:
[Claude Code](https://code.claude.com/docs/en/headless),
[OpenCode](https://opencode.ai/docs/cli/),
[Oh My Pi](https://github.com/can1357/oh-my-pi/blob/main/docs/cli-reference.md),
[Antigravity](https://antigravity.google/docs/cli/headless/).

## Command options

```bash
npm run bench -- --help
npm run bench -- --agent mock --suite all --trials 1 --seed 42
npm run bench -- --agent mock --tasks T03,T08,T09 --timeout-ms 180000
npm run report -- --dir results/RUN_ID
```

`--suite smoke|all`, `--tasks T01,T02`, `--trials 1..20`, `--seed INT`,
`--timeout-ms 1000..3600000`, `--evaluator local|docker`, `--out NEW_DIRECTORY`.
Both arms are mandatory; default agent mock, default suite smoke, default trials 1.
`--out` must not exist. A live infra error stops the campaign; completed runs and
schedule remain available for diagnosis. No automatic resume/retry. Use an
independent host-enforced spend cap; timeout alone does not guarantee a dollar cap.

## Architecture

```text
Task manifest -> randomized pairs -> fresh workspace per run
  -> adapter (native agent loop, same tools/permissions/model)
  -> candidate src snapshot + raw logs
  -> independent evaluator (separate process, optional Docker)
  -> runs.jsonl -> paired statistics -> report.html / summary.json / runs.csv
```

ALR rules and references are vendored in `vendor/`; only experimental prompts
receive them. No fake speedup and no mocked performance advantages. For the core
suite, checks are controlled by the benchmark runner and never copied into the
agent's working directory. They are not secret if the agent can access the host.
Use Docker evaluator for stronger isolation of candidate execution; see
[docker/README.md](docker/README.md). Docker isolation of the agent itself and
strict hidden evaluator infrastructure are future work, not delivered here.

## Suite

| ID | Fixture | Level |
|---|---|---|
| T01* | Integer money totals | Easy |
| T02* | Pagination boundaries | Easy |
| T03* | Tenant-scoped CRUD | Medium |
| T04 | Runtime validation | Medium |
| T05 | Migration planner | Medium |
| T06 | Authorization fail closed | Hard |
| T07 | MySQL parameterized query builder | Medium |
| T08* | Concurrent inventory reservation | Hard |
| T09* | Cross-module pricing | Hard |
| T10 | Event listener lifecycle | Hard |
| T11 | Cache dependency invalidation | Hard |
| T12 | Idempotent payment posting | Hard |
| T13 | Safe retry policy | Hard |
| T14 | Safe patch rollback | Hard |
| T15 | Evidence revision invalidation | Hard |

`*` smoke. These are small synthetic software fixtures, not actual production
Next.js/Express/MySQL repositories. Node's TypeScript type stripping executes code
without a static compiler/typecheck; task checks are runtime behavior tests.

## Reports

- `manifest.json`: task/rules hashes, versions, seed, planned runs and configuration
- `runs.jsonl`: per-run outcome, checks, telemetry (null where unavailable), changes
- `summary.json`: aggregate and paired outcomes, exploratory task bootstrap interval
- `runs.csv`: core per-run outcome fields
- `report.html`: standalone offline report with metric and per-run tables
- `logs/`: raw stdout/stderr + candidate sources (sensitive; keep private)

See [methodology](docs/METHODOLOGY.md) for denominators, fair-test protocol,
limitations and statistical interpretation. License not selected: do not assume
permission to redistribute vendored ALR beyond the user's authorization.

## Claude Code-only controlled experiment

Use the same exact model, provider, CLI version, tools, permissions, reasoning configuration and resource limits in both arms. Do not install ALR globally. Verify isolation and run the mock suite first. After obtaining authorization for paid usage, run the following with your pinned model ID and clean profile:

```bash
npm run bench -- --agent claude-code --model MODEL_ID --tasks T01 --trials 1 --seed 42 --timeout-ms 300000 --allow-live --profile profiles/clean.json
```

Both arms are automatic. After a valid pilot, use `--suite smoke --trials 3` (30 runs), or `--suite all --trials 3` (90 runs) in place of `--tasks T01 --trials 1`. Use a fresh session and equivalent clean state per run. Keep evaluator and reference answers outside agent access; a clean profile alone is not a security sandbox. Do not selectively retry model failures. Report missing metrics as null and mock results separately.

## Companion project

[Companion ALR skill (planned repository)](https://github.com/vfh-tech/adaptive-loop-reasoning).
