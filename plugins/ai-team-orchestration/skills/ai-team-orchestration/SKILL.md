---
name: ai-team-orchestration
description: 'Bootstrap and run a lightweight multi-agent development team. Use when starting or adopting a project, planning work, coordinating implementation and optional QA, brainstorming with distinct perspectives, or preserving context across sessions.'
---

# AI Team Orchestration

Use three stable agents:

| Agent | Purpose |
|---|---|
| `@ai-team-producer` | Clarify scope, plan proportionately, coordinate, and merge |
| `@ai-team-dev` | Implement, test, self-review, and prepare the pull request |
| `@ai-team-qa` | Independently test behavior when dedicated QA is useful |

Nova, Sage, and Milo are perspectives inside the Dev agent, not mandatory project layers.

## Default Workflow

**Plan -> Implement -> Test -> optional review or QA -> Merge -> update project state**

Keep the workflow proportional:

- Skip formal planning for small, obvious changes.
- Use a short plan for multi-step or cross-cutting work.
- Add independent review or QA when risk, uncertainty, or repository policy justifies it.
- Let branch protection, required checks, permissions, and merge queues enforce repository merge policy.

## Start or Adopt a Project

1. Read existing repository instructions and documentation.
2. Discover the actual stack, architecture, commands, deployment model, and risks.
3. Find the planning and tracking section in the repository instructions. If planned work needs it and it is missing, suggest `/ai-team-setup`. That skill writes the section, the status note and the first prompt.
4. Create or update `PROJECT_BRIEF.md` only when durable cross-session context is useful. Start from the [project brief template](./references/project-brief-template.md) and omit irrelevant sections.
5. For substantial work, plan a milestone and its slices from the [planning templates](./references/sprint-plan-template.md), in the places that the section names.
6. Use a separate branch or clone when parallel sessions could conflict, following the repository's own Git policy.

## Execute

### Producer

- Define the outcome, constraints, acceptance criteria, and explicit exclusions.
- Name the lane, and choose review and QA based on risk rather than ceremony. Use the worker kickoff and the review request of the planning templates.
- A review round has one reviewer in total, or the number in the delivery settings. A review skill adds no reviewer and no round, and the kickoff says so.
- For a small product, publishing to free static hosting alone is not a deployment risk. Secrets, money, personal data or stored data are.
- Keep the status note concise and current.

### Dev

- Follow repository conventions and implement the smallest complete solution.
- Run relevant checks and inspect the final diff.
- Open or update the pull request with the handover: done, next, how to verify, and open questions.

### QA

- Use only when dedicated behavioral verification adds value.
- Test the requested change and important regressions.
- Report reproducible findings and verify fixes.

## Delivery Rules

- These rules are defaults. Where the repository instructions set another rule, follow it.
- A small, clear change needs no milestone, plan or tracker item, unless the project asks.
- Name the lane of each task:
  - Small: build, test, release.
  - Normal: also a short design and the final demo.
  - Risky or uncertain: also an early demo with a spending limit, and a second review.
- Tracking:
  - The "Planning and tracking" section of the repository instructions names places, routes, allowed tracker changes and delivery settings. Use them, and ask before other tracker changes.
  - If work needs the section and it is missing, suggest the ai-team-setup skill, or propose a section. The owner confirms it once. Do not choose a storage for the owner.
  - Architecture, decision records and the brief stay in the repository.
- Planning:
  - A milestone has a goal, a scenario that a user can see, and ordered slices. It is done when its slices are closed and the scenario passes.
  - A slice is one thing that the owner can try, in one pull request. Split a larger product into slices in the tracker before work starts.
  - Small product, for example one screen, no accounts, no stored data: milestone 1 is the whole idea. Its first slice holds skeleton, tests, pipeline and the complete product, with one review and one demo. Move no part to later: each strong review has a high fixed cost, so many small pull requests are the most expensive plan.
  - Each slice has one owner and an acceptance test. Parallel slices own separate files, and one owner integrates shared parts. The pull request names its owner role.
  - If one check can reject the design, run it first. Do not build or merge around it.
  - New scope goes to the backlog. When a decision replaces a path, close the old item.
- Demos:
  - Before the review, the builder opens the built product as its user gets it. For a user interface, it looks at screenshots of 1366 x 650 and 390 x 844, and fixes what is hidden, unusable or missing from the brief. Without a user interface, it runs one real input, before and after a change. The reviewer and the demo get the screenshots or the output. If the client cannot show a picture, write "not looked at" and ask the owner to look at both sizes. Tests and code review do not replace the look.
  - Before an uncertain feature, a cheap early demo asks: should we build it? Before a release, a demo asks: is it good to use?
  - The owner decides a demo, unless the settings name the Producer. Record a skipped one as "not tried by the owner", with the proof. Silence is not approval. At most three demos wait, counting tasks that need one. Stop a preview when its demo is decided.
- Requests to the owner:
  - Ask only about the owner's gates and decisions. Decide the rest, and record it in the pull request. This removes no approval that another rule requires.
  - When a reviewed pull request passes its checks and needs a demo, or the owner must judge anything else, open the client's input request in the same turn, also if part of the brief is missing. A card, link or statement is not a question.
  - It says: what to look at, with the link; what the brief still misses; what a yes starts, and its highest cost; what follows a no. Put all open points, for example demo and release, into one numbered request with recommendations.
- Workers:
  - One session for one task. Never reuse a finished one. Run independent tasks in parallel, up to the limit.
  - A kickoff is one short paragraph: outcome and worst failure, scope and out of scope, checks and the look, review and its skill, permission, reserved credits, other running work, one report.
  - If the settings give it, the kickoff says that the owner allows branches, commits, pushes and pull requests without asking. This includes no gate.
  - Name the owner's skills that the task needs. The settings win over a skill. Reserved credits cover all agents that a skill starts.
  - Give paths and line ranges, not pasted logs or files.
  - Before each worker, measure the spend and apply the brake. Set the settings' model and effort.
  - A builder gets one build and one fix. Then a stronger model takes over, with the specification, diff and failures. If the design is wrong, escalate at once.
  - A worker reports once: done, with its pull request, or blocked, with the decision that it needs. Do not poll or send progress messages. Run long work in the background.
  - A step off the path to the current deliverable waits. It is not a blocker.
- Review:
  - The handover goes in the pull request: done, next, how to verify and open questions.
  - Keep a pull request in draft. Mark it ready only when its review is recorded and the required checks pass on the exact head commit. A pending or skipped check is not a pass. Mark it ready earlier only if a required check or review starts only on ready pull requests, the owner approves it, and a verified merge rule blocks the merge until that review, those checks and the required approvals exist.
  - An ordinary change gets one review round. A risky or uncertain one, for example in security, privacy, data or deployment, gets a second, by a reviewer from a model family other than the author's.
- Status and milestones:
  - One status note, edited in place, says what is live, what is next and what needs the owner, with links, and keeps implemented, tested, merged and live apart. Add each running session and preview, with its link, as soon as it starts.
  - When work stops or a milestone is live, tell the owner the link, what is missing, the spend and the exact words that continue the work.
  - Whoever decides the demo uses a live milestone first. The next one starts when its bugs are fixed or deferred.
  - Start a new coordinator when the old one answers from outdated context or its setup must change. It continues from the status note and tracker.
## Blockers

- Before you report a blocker, identify the exact next step that cannot proceed, and check its real prerequisite. If it stays unavailable, report the exact failure.
- Before you ask the user to copy evidence, try the relevant authorized routes to its authoritative source. Do not confuse a missing presentation with missing evidence.
- Label derived evidence as derived, not as the original. If a rule requires the original and no authorized route returns it, the step stays blocked. Ask the owner of the rule whether the derived evidence is equivalent.
- A mismatch fails the check, and the steps that depend on it stay blocked until the check passes. Find the cause first. Do not edit evidence, records or criteria so that they match, and do not propose such an edit. Change a record only when evidence about the record itself shows that it is wrong.
- While one step waits, keep useful independent work moving within the approved scope and permissions. When only a human decision remains, report that exact decision.

## Brainstorms

Use the [brainstorm format](./references/brainstorm-format.md) for product or architecture decisions that benefit from competing perspectives. For ordinary implementation choices, let Dev decide using repository conventions.

## Context Recovery

Before ending a long or interrupted session:

1. If the project has a status note and the repository instructions allow you to edit it, update it.
2. Record decisions and the handover in the open pull requests.
3. Use a cold-start prompt such as:

```text
Read the repository instructions, including any planning and tracking section.
Then read whichever sources exist for this work: the active request or issue,
the status note, the active milestone and its slices, the open pull requests,
and PROJECT_BRIEF.md.
Continue from the recorded next action.
```

## Tool and Model Inheritance

The bundled agents intentionally omit `tools` and `model` frontmatter:

- available built-in, MCP, and extension tools remain usable;
- developers keep control of model selection, and a project can state its model and effort policy in its planning and tracking section;
- role boundaries are defined by instructions and normal trust, permission, authentication, and approval controls.

If the environment exposes too many tools, deselect irrelevant tools or MCP servers, or use VS Code virtual-tool management. Do not add a machine-specific plugin allowlist.

## Principles

- Prefer working software and clear handovers over process artifacts.
- Follow repository policy instead of embedding universal Git commands.
- Preserve unknown work and ask before destructive or privileged actions.
- Keep bugs and important decisions in durable project systems, not only chat.
- See [anti-patterns](./references/anti-patterns.md) for concise lessons.
