# Relevance index and selective refresh

Build an index from the current task, not an exhaustive inventory. Each entry identifies a source (file, symbol, document section, API contract, command output or reference), revision/fingerprint if known, relevant criterion/issue IDs, and dependency links. The index is a task-level lookup map, not sparse neural attention. Do not claim actual cache savings unless measured.

## Selection
Always retain the task contract, safety constraints and material invariants. Add sources needed for the next action and affected direct/transitive dependencies where relevant. Load original evidence for contested/high-risk decisions. Reuse still-valid summaries for unchanged, low-risk context. Expand discovery when new evidence reveals missing dependencies or the original index is insufficient. Never let the index hide contradictory evidence.

## Invalidation triggers
| Trigger | Required action |
| --- | --- |
| Edited source or changed revision | Mark affected entry and dependent checks stale; refresh changed scope |
| Public API/schema/config/dependency changed | Invalidate affected callers, integration checks and contracts, including indirect impacts |
| User changes requirement | Update contract only as authorized; invalidate impacted acceptance checks |
| Contradictory observation | Mark affected claims/decisions and checks disputed or UNKNOWN; collect discriminating evidence |
| Context compaction | Preserve task contract, accepted candidate IDs, open issues and evidence/index references; refresh missing material context |
| Unknown revision or freshness | Do not reuse material check as current unless unchanged inputs can be established; mark UNKNOWN and verify if possible |

Use content hashes, git revisions plus working-tree state, timestamps where appropriate, or observed source versions if tools provide them. A timestamp alone is not a reliable content fingerprint. Chat-only use may track source references and uncertainty; never invent hashes or revisions. Invalidate on observed changes even if the candidate is rejected. Do not unnecessarily invalidate genuinely independent checks.

## Memory budget
Keep at most two recent pass summaries by default. Preserve unresolved material issues and evidence references regardless of age. Compact older summaries into accepted facts or concise historical records without losing provenance. Never include secrets, unnecessary personal data or private reasoning. Store state only where explicitly allowed; an external host may choose its own bounded retention policy.
