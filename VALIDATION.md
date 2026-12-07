# Validation — v1.0.0

Executed in the build environment using Node.js 22.16.0 (Linux).

| Check | Observed result |
|---|---|
| Node automated test suite | 23 passed, 0 failed |
| Broken starter fixtures | 15/15 fail at least one required check; existing regression checks pass |
| Reference fixtures | 15/15 pass all 49 checks |
| Mock A/B full suite, seed 42, one trial | 30/30 runs succeed; 15 valid pairs; 98/98 checks pass |
| Report regeneration | Passed |
| Live opt-in guard | Passed: refuses live run without --allow-live and --profile |
| Real CLI/provider calls | Not executed: CLI binaries and configured credentials unavailable |
| Docker evaluator | Not executed: Docker unavailable |
| Static TypeScript compiler check | Not executed; Node type stripping and runtime tests used |

Both mock arms receive the same reference fix, by design. The paired success
delta is zero; this demonstrates the harness can run and score both arms, not
that ALR is ineffective or effective. No actual provider token/cost metrics.
