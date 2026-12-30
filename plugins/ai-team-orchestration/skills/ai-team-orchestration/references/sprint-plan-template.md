# Planning Templates

Use the parts that fit the work. A small, clear change can proceed directly from the issue or request.

The planning and tracking section of the repository instructions says where each item lives. The `/ai-team-setup` skill writes that section.

## Milestone

```markdown
# [Milestone name]

- Goal: [one user-visible outcome]
- Acceptance scenario: [what the owner does and sees when the milestone is live]
- Slices, in order:
  1. [slice] - owner: [role] - acceptance test: [user-visible check] - files: [paths that it owns]
  2. [slice] - owner: [role] - acceptance test: [user-visible check] - files: [paths that it owns]
- Demos: [who decides them; early demo of an uncertain feature, or none]
- Check first: [the check that can reject the design, or none]
- Out of scope: [new scope that goes to the backlog]
- Done when: all slices are closed and the acceptance scenario passes. When the milestone goes live, whoever decides the demo uses it first.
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
- Spend: [amount] of [budget], from [cost source]
- Running: [each session and preview with its link, from its start, or none]
- Needs the owner: [each decision and waiting demo with its link, or none]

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

One short paragraph. Fill each part, and write "none" where it is empty.

```text
[Outcome for the user]. Worst failure: [what must not happen]. Scope: [changes and files that you own, with line ranges]. Out of scope: [exclusions]. Checks: [commands]; look (none only for a change of documents): [screenshots at 1366 x 650 and 390 x 844, or without a user interface one real input with its output, before and after for a change]; do not commit screenshots, attach them or give paths that the reviewer can open and that show no user name. Review: [number of reviewers and rounds, model, effort, and skill]. Permission: [only if the delivery settings give it: the owner allows you to create a branch, commit, push and open a draft pull request for this task without asking]; do not merge. Reserved: [AI credits]. Other work: [running sessions and their files, or none]. Report once: done, with the pull request, or blocked, with the decision that you need.
```

## Review Request

```text
Review [pull request] at [head commit] against [slice] and the repository
instructions. Change nothing. Screenshots or output: [paths, attachments or output, or "not looked
at"]; compare them with the brief. Return:
1. A verdict: accept, fix or escalate. Escalate when the design is wrong.
2. At most five blocking findings, the most important first. For each: file and
   line; the input or steps that fail; the expected result; the direction of the
   fix; the check that proves the fix.
3. Optional ideas, in a separate list. They do not block.
After a fix, check only the fixes and what they can break.
```
