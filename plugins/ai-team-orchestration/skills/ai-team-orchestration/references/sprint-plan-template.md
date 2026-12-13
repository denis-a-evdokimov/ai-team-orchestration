# Planning Templates

Use the parts that fit the work. A small, clear change can proceed directly from the issue or request.

## Planning and Tracking Section

Put this section in the repository instructions, for example `AGENTS.md`. Team agents read these instructions, also as subagents in clients that support `include-custom-instructions`. The project brief can link to the section.

Fill it from what the project already uses, and ask the owner to confirm it. Without a tracker, name repository files as places, for example `docs/status.md` for the status note. Handovers still go in pull requests.

```markdown
## Planning and tracking

| Role | Place | Route |
|---|---|---|
| Backlog | [for example open milestones in priority order] | [command-line tool or MCP server] |
| Milestone | [for example a milestone, a version or an iteration] | [route] |
| Slice | [one issue, ticket or work item for each pull request] | [route] |
| Status note | [one item that you edit in place, for example a pinned issue or a wiki page] | [route] |
| Handover | The pull request description | [route] |
| Decision | The pull request; significant decisions in [decision records] | [route] |
| Bug | [place] | [route] |

Agents may make these tracker changes without asking: [for example create and edit slices and bugs, comment, close a slice when its pull request merges, edit the status note].

### Delivery settings

- Owner's gates: [decisions that only the owner makes, for example production releases, spend above the budget, data deletion, public API changes]
- Model and effort policy: [model and effort for each role or kind of task; more reasoning for planning, architecture, security and data, less for routine work]
- Budget: [amount and period], measured in [cost source]
- Parallel workers: at most [number]
```

## Milestone

```markdown
# [Milestone name]

- Goal: [one user-visible outcome]
- Acceptance scenario: [what the owner does and sees when the milestone is live]
- Slices, in order:
  1. [slice] - owner: [role] - acceptance test: [user-visible check] - files: [paths that it owns]
  2. [slice] - owner: [role] - acceptance test: [user-visible check] - files: [paths that it owns]
- Check first: [the check that can reject the design, or none]
- Out of scope: [new scope that goes to the backlog]
- Done when: all slices are closed and the acceptance scenario passes. When the milestone goes live, the owner uses it first.
```

## Work Plan

Use this for a slice that needs a plan. Keep the plan in the place of the slice.

```markdown
# [Work Item] - Plan

## Goal

[One observable outcome.]

## Context

- Relevant issue/request: [link or summary]
- Repository instructions: [links]
- Important constraints: [list]

## In Scope

- [deliverable]

## Out of Scope

- [explicit exclusion]

## Owner

- Owner role: [role]
- Files that this work owns: [paths]

## Tasks

1. [task]
2. [task]
3. [task]

## Acceptance Criteria

- [ ] [user-visible acceptance test]
- [ ] Relevant repository checks pass (example: `npm run lint`, `npm test`)
- [ ] Tests covering the change are added or validated
- [ ] Documentation/context is updated when behavior or operation changed

## Verification

- Automated: [commands or checks]
  - Example: `npm ci && npm run test` or `pytest -q`
  - Example: `npm run lint && npm run build`
- Manual: [focused scenarios, if useful]
- Independent review: required / optional / not needed - [reason]
- QA: required / optional / not needed - [reason]

## PR Checklist (add to PR body)

- Branch name follows repo policy (e.g., `feat/`, `fix/`, or `chore/`)
- Description: short summary, why, and acceptance criteria
- Handover: done, next, how to verify, and open questions
- Owner role named
- Verification steps included (commands & manual checks)
- Tests added or existing tests updated
- Relevant docs/PROJECT_BRIEF updated if behavior changed
- Reviewers: @team or specific owners
- Required checks: list CI jobs that must pass
- Release notes / changelog entry: yes/no

## Risks and Decisions

- [risk or material decision]

## QA risk matrix (when to require QA)

- High impact × High uncertainty = QA required
- High impact × Low uncertainty = QA recommended
- Low impact × High uncertainty = QA recommended
- Low impact × Low uncertainty = QA optional

## Next Action

[owner and immediate next step]
```

## Status Note

Keep one status note in the place that the planning and tracking section names. Edit it in place, and add log entries below it.

```markdown
# Status

- Live: [what users have now]
- Merged, not live: [items]
- Tested, not merged: [pull requests]
- Implemented, not tested: [pull requests]
- Next: [slice or milestone, and its owner]
- Needs the owner: [one list of decisions, or none]
- Spend: [amount] of [budget], from [cost source]

## Log

- [date] - [short entry]
```

## Handover

Put the handover in the pull request description, not in a repository file.

```markdown
## Handover

- Done: [what this pull request changes]
- Next: [what remains, and its owner]
- How to verify: [commands and scenarios]
- Open questions: [decisions for the owner, or none]
```

## Worker Kickoff

```text
Read the repository instructions and the slice [link]. Start with [path and line range].
Implement the slice and run its verification. Keep only the summary and the
failures of command output. Put the handover in the pull request, and keep the
pull request in draft. Report once: done, with the pull request, or blocked,
with the exact decision that you need. Do not merge.
```
