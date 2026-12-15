# Observations

`observations/` is where Tier 1 observations for a branch are written. A worker that finds a signal
outside its scope appends one JSON object per line to `.agent/observations/<n>.jsonl` at the repository
root (`<n>` is its issue number); the reviewer promotes, folds, or resolves each record at review time.

Only this README ships. The `.jsonl` records are local, gitignored, and belong to a single branch; they
are removed with the worktree like a session handoff. The cap is two records per branch.

The full schema, the allowed values, and the state machine are in the portable distribution
(`specs/two-tier-issue-workflow.v1.md`) and the procedure is in its `docs/workflow.md`, under
"Observation capture (Tier 1)" and "Promotion (Tier 2)". A target that does not install those two files
should copy them, or delete this pointer.

The records look like this:

```json
{"id":"o-7f3a1c2e","kind":"finding","type":"test","summary":"test-docs.sh fails on a checkout without python3","evidence":"bash tests/test-docs.sh -> python3: command not found","impact":"medium","status":"open","next_step":"pin python3 in docs/prerequisites.md"}
```