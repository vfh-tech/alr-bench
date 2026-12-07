# State protocol and transitions

Use the minimum state needed. The companion schema is an optional interchange format, not a mandatory chat output. Keep source references rather than duplicating raw content or sensitive values. Use stable IDs, explicit candidate revisions and evidence IDs. Distinguish logical candidate from physical workspace. Checkpoints are scoped to agent-owned changes; a revision label is not proof that a restorable snapshot exists.

| Component | Meaning |
| --- | --- |
| task | Goal, constraints, criteria; authorized scope changes invalidate dependent checks |
| control | Mode, total attempted passes, effective cap, status and stop reason |
| global | Accepted facts/decisions, invariants and accepted candidate, with evidence provenance |
| local | Active candidate, proposed change, open issues, last two summaries, next action |
| evidence | Observation, source/revision, candidate/revision, check method and freshness |
| relevance_index | Source-to-criterion/issue/dependency links and freshness |
| workspace | Actual candidate revision or unknown, and alignment with accepted candidate |

## Status semantics
PASS means evidence supports a criterion on the referenced candidate and relevant current inputs. FAIL means evidence contradicts it. UNKNOWN means insufficient, stale, missing or conflicting evidence. Optional criteria may remain unresolved if not material. New evidence can invalidate an accepted fact or decision; mark it stale, retain provenance, and update only through the gate. The best accepted candidate may be partial; never label a task COMPLETE merely because a candidate was committed.

## Candidate transitions
- On starting a pass, increment attempts before work. Record baseline and actual workspace. Prepare a safe checkpoint if editing.
- Execute a candidate delta. Associate all verification with that candidate, not an unrelated previous version. Reuse an earlier check only if its inputs and affected behavior are demonstrably unchanged.
- COMMIT: promote evidence-supported facts or a candidate with justified material progress and no known material regression. Critical impacted checks must be sufficiently verified before promotion. Reconcile the actual workspace before reporting completion.
- HOLD: keep candidate tentative, retain failed/unknown checks, choose targeted verification. Track any tentative changes physically present. Never silently deliver them as accepted.
- REJECT: keep the earlier accepted candidate logically selected; safely restore or isolate the rejected changes if authorized. Revalidate invalidated checks. If physical restoration is unsafe, stop BLOCKED with mismatch disclosure.
- If no candidate is fully verified, report best supported partial output and specific gaps; do not silently substitute an untested revision.

## Pseudocode (illustrative, not executable)

```text
s = prelude(task)
while s.attempts < s.cap and resources_allow() and s.status == RUNNING:
    s.attempts += 1
    context = select_fresh_context(s)
    proposal = shared_block_execute(context, s)
    invalidate_affected(s, proposal.observed_changes)
    findings = verify(proposal, affected_criteria(s))
    s = apply_gate(s, proposal, findings)
    s = reconcile_workspace_and_index(s)
    s = classify_stop_or_next_action(s)
if s.status == RUNNING:
    s.status = BUDGET
return coda(s)
```

A host should additionally enforce hard timeouts, tool-call counts and token limits inside each pass. Mode changes never reset attempts. Stop immediately on unsafe workspace mismatch. Completion requires current required PASS evidence, no material open issue and delivery/workspace alignment. No required fixed number of passes.
