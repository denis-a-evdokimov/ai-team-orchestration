# Planning Templates

Use the parts that fit the work. A small, clear change can proceed directly from the issue or request.

The planning and tracking section of the repository instructions says where each item lives. The `/ai-team-setup` skill writes that section.

## Planning Session

One Architect session plans each new milestone. It gets the owner's words, the roadmap, the open ideas, the last result and the budget. The Producer sends links to its file and does not judge or rewrite it. The next Architect reads the repository, not the old chat. Before a big milestone, the team consilium of the brainstorm file checks the plan once.

Plan a result that people love to use. It catches their attention once, then it helps them to focus, and it lets them do more and do it better. That is true for a tool, a service or a device too. Example of a moment: a shop owner photographs a receipt, and ten seconds later the amount is in the right column.

```text
You are the Architect. Plan the next milestone. Change no product code. Never open a question form.
Input: [the owner's words and open wishes], [roadmap], [open ideas], [last result], [budget].
1. If people will use something new, with or without a screen, start a Designer subagent in the background, on the Designer model of the settings: from another vendor than yours; only with models from one vendor, another model of it. The Designer speaks for the person who uses the result; for an API, that is the developer who calls it first. If the product exists, the Designer first uses it on each device. The Designer writes the lines The moment, Without it, Expected, and Look and controls, and decides what people see and feel. You decide how it is built. Then each of you sends the other at most five objections, and you record what was rejected and why. Both work in one file; do not copy it into messages.
2. Plan the moment first, and put the boldest idea there. Keep the rest complete, quick and quiet. The owner's words win over each idea. If the moment cannot be built as the chosen concept says, do not make it smaller silently: fill the line "Cut from the moment", with every part that you remove or weaken, including slower results, why, and what replaces it. Whoever approves the plan decides each cut before work on that part starts.
3. If the goal is unclear, or a tool drives the plan, start an owner's advocate subagent. Give it only the owner's own words and what is live. It answers: what does the owner want, in the simplest form? If a tool inside makes a problem, choose another way. Do not turn this into a question to the owner.
4. Write the roadmap and the milestone with the templates below. Write the moment and each expected item so that a check can fail. Each open wish of the owner is in the plan, or in "Out of scope" with the reason. Recommend one scope, not a choice of two.
Report once with the link. Then stay reachable until the milestone is live, and do no other work. A builder may ask you one question if the plan is unclear or contradicts itself; put the answer into the plan. A different scope is "the plan is wrong" and goes through the Producer.
```

## Roadmap

A small product needs no separate roadmap.

```markdown
# Roadmap

- Now: [one result for the user] - big features: [list]
- Next: [one result for the user] - big features: [list]
- Later: [one result for the user] - big features: [list]
```

## Milestone

The milestone is the plan for Now. Keep it to one page.

```markdown
# [Milestone name]

## The need

[Half a page in the owner's words, without technical terms: who needs it; two or three typical situations, with when and where; what they do today; the simplest form that helps; what would annoy them. Mark what you assume.]

## Plan

- Goal: [one user-visible result]
- The moment: [when does somebody think "now I can do this" or "you must see this"? Write who, what they do, what comes back, and how fast. Without a screen, take the person who needs the result. If nobody will notice the milestone, for example an upgrade, write "none" and what must stay the same; that is enough to start, and the plan has no moment, so it gets no polish round]
- Cut from the moment: [each part of the chosen concept's moment that this plan removes or weakens, including slower results, why, and what replaces it. Whoever approves the plan decides each one before work on that part starts, and the Producer writes the decision here. Or none]
- Without it: [how this goes for that person today. If the product is not clearly better, choose another moment]
- Expected: [for each device or interface, and when something fails: what people take for granted in such a product today, also if the owner did not mention it. Each missing item gets "now", or "later" with the reason]
- User story: [one test that goes through the complete story of a user, from start to end, with the moment in it, or with what must stay the same]
- Look and controls: [for each device or interface: what the builder needs for the moment and the expected items]
- Stored data and running costs: [what is saved, who can read it and how it comes back after a failure, or no stored data; the monthly cost, or no running costs]
- Shared parts: [each part that parallel tasks share, and its owner; or none]
- Slices, in order:
  1. [slice] - owner: [role] - acceptance test: [user-visible check] - files: [paths that it owns]
  2. [slice] - owner: [role] - acceptance test: [user-visible check] - files: [paths that it owns]
- Demos: [who decides them; early demo of an uncertain feature, or none]
- Check first: [the check that can reject the design, or none]
- Ideas: [up to three, each with benefit and size]
- Out of scope: [new scope that goes to the backlog]
- Rejected: [what, and why]
- Done when: all slices are closed and the reviewer has gone through the user story on the complete product, the moment happened as planned (or what must stay the same did), and it passed. When the milestone goes live, whoever decides the demo uses it first.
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
- Needs the owner: [each decision (its tracker item) and waiting demo, with its link, or none]
- Optional: [questions that are only nice to know, or none]
- Lessons: [at most ten lines, one for each trap]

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

One short paragraph. Fill each part, and write "none" where it is empty. Never write "no extra features" into a task.

```text
[Outcome for the user]. Worst failure: [what must not happen]. Plan: [link]. Scope: [changes and files that you own, with line ranges]. Out of scope: [exclusions]. You may improve the look and the controls inside your task and pull request, without new functions, data, permissions or dependencies. If you cannot build the moment as planned, report PLAN IS WRONG; do not make it smaller. Checks: [commands]; look (none only for a change of documents): [screenshots at 1366 x 650 and 390 x 844, or without a user interface one real input with its output, before and after for a change]; do not commit screenshots, attach them or give paths that the reviewer can open and that show no user name. Review: [number of reviewers and rounds, model, effort, and skill], with the review request of [the full path of the review request that you use]; start the reviewer so that it can take a follow-up. Permission: [only if the delivery settings give it: the owner allows you to create a branch, commit, push and open a draft pull request for this task without asking]; do not merge. Expected cost: [AI credits], with your review and one fix. This is an estimate, not a stop: if you need more, finish the task and report the real spend. Lessons: [the list, or none]. Architect: [address, for one question if the plan is unclear or contradicts itself; or none]. Shared part: [the other worker's address and the one topic; put the answer into the pull request; or none]. Other work: [running sessions and their files, or none]. Never open a question form. Report once, in at most 80 words: done, with the pull request, checks, spend and what is missing, or blocked, with the decision that you need. Add one line for each finding: BUG with the steps, IDEA with the benefit, or PLAN IS WRONG with the evidence. Details stay in the pull request or, without one, in the place that the repository instructions name for handovers.
```

## Review Request

A reviewer checks a fix that is ready within about 30 minutes. Later, a new reviewer of the same model checks it, with the findings and the new diff. Both belong to the same review round.

```text
Review [pull request] at [head commit] against [slice] and the repository
instructions. Change nothing. Run long checks in the background, and wait for each with one
command that ends when it is done, has failed or cannot be checked. Do not look in between.
Screenshots or output: [paths, attachments or output, or "not looked
at"]; compare them with the brief. If this completes the milestone, go through the user
story [story] on the complete product, as its user gets it. Check the moment [who, what they do,
what comes back, how fast] (or what must stay the same), each expected item marked "now" [list], and each thing that would
annoy people [list from the need]. Write "not tried" if you cannot. Return:
1. A verdict: accept, fix or escalate. Escalate when the design is wrong.
2. At most five blocking findings, the most important first. For each: file and
   line; the input or steps that fail; the expected result; the direction of the
   fix; the check that proves the fix.
3. Optional ideas, in a separate list. They do not block.
4. The result of the user story and of the moment, or none.
After a fix, check only the fixes and what they can break. If a fix changes what
the user sees or does, go through the user story again on the complete product.
```
