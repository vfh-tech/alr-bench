# Short operational examples

These are hypothetical examples, not actual test results.

## Cross-module inventory transaction bug
Prelude: criterion C1 prevents overselling, C2 preserves rollback, C3 preserves authorization. Standard, cap two. Index transaction service, stock repository, authorization path and concurrency tests.
Pass 1: scoped candidate; concurrent test fails, rollback check passes. HOLD candidate; keep test evidence and isolate the race. Pass 2: refine atomic stock update; rerun concurrency and affected rollback checks, reuse authorization evidence only if unchanged inputs are established. If all required checks pass and workspace matches, COMMIT and COMPLETE. Otherwise return partial or escalate on new material complexity within the total cap.

## Rejected revision
An attempted refactor fixes C1 but breaks an existing API contract C2. REJECT promotion. Restore only owned changes if safe; keep evidence of failure. If user edits overlap and safe restoration cannot be established, stop BLOCKED and disclose the mismatch. Do not use a destructive reset.

## Research with conflicting sources
Two dated primary sources disagree on a material claim. Mark UNKNOWN, retain both references and select a targeted check of publication date, version and scope. If no source resolves the conflict, report uncertainty and stop STALLED rather than inventing a consensus.

## Direct request
For a low-risk definition or isolated edit, answer and perform a lightweight check in one pass. Do not create state files or narrate loop phases merely to demonstrate compliance.
