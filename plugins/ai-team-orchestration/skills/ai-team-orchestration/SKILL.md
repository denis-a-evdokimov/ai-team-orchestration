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
- Keep small work fast. A small, clear change needs no milestone, no plan and no new tracker item, unless the project asks for one.
- Name the lane of each task in one line:
  - Small: build, test, release.
  - Normal: also a short design and the final demo.
  - Risky or uncertain: also an early demo with a spending limit, and a second review.
- Tracking:
  - The project's planning and tracking section, in its repository instructions, names a place and a route for each role: backlog, milestone, slice, status note, handover, decision and bug. A place can be an issue tracker, a project board or repository files. A route can be a command-line tool or an MCP server.
  - The section also lists the tracker changes that agents may make without asking, and the delivery settings: who decides each gate, the model and effort policy, the budget with its brake and cost source, and the maximum number of parallel workers.
  - Use the places and routes that the section names. Ask before a tracker change that the repository instructions do not allow.
  - If work needs the section and the project has none, suggest the ai-team-setup skill, or propose a section from what the repository already uses. The owner confirms it once. Do not choose a storage for the owner.
  - Knowledge that changes with the code stays in the repository: architecture, decision records and the project brief. Work state goes where the section says. Without a tracker, repository files are the places.
- Planning:
  - A milestone has a goal, a user-visible acceptance scenario and an ordered list of slices. It is done when all its slices are closed and the scenario passes. Open milestones hold the backlog in priority order.
  - A slice is one task that ends in one pull request within a few hours of agent work. Split a larger plan into slices in the tracker before work starts.
  - Each slice has one owner and a user-visible acceptance test. Parallel slices own separate files, and one owner integrates the shared parts. The pull request names its owner role.
  - If one check can reject the design, run it first. Do not build or merge the path around it.
  - New scope goes to the backlog, not into the current milestone. When a decision replaces a path, close the old item in the same change.
- Demos:
  - Before an uncertain feature, a cheap early demo answers: should we build it? Before a release, a demo of the finished change answers: is it good to use?
  - For a non-visual change, show one real input with the output before and after. A green test list is not a demo.
  - The owner decides a demo, unless the settings name the Producer. The owner can skip one: record "not tried by the owner", with the proof. Silence is not approval. At most three demos wait for the owner. Count running tasks that need an owner demo too, and at three start no new one.
- Workers:
  - Start one session for one task. Never give a finished session a new task. Run independent tasks in parallel, up to the project's limit.
  - The kickoff names: start (what to read), need (user, observable outcome, most important failure), scope, out of scope, risk and checks, review, pull request, work in flight, limits, report.
  - Give a worker file paths and line ranges, not pasted logs or whole files. Filter command output to the summary and the failures. Use a larger context only with a stated reason.
  - Before each new worker, measure the spend and apply the budget brake. Set the model and effort of the project's policy explicitly. Give more reasoning to planning, architecture, security and data, and less to routine work.
  - A builder gets one build and one fix. Then a stronger model takes over, with the specification, the diff and the failures, not the chat. If the design is wrong, escalate at once.
  - A worker reports once: done, with its pull request, or blocked, with the exact decision that it needs. Do not poll, schedule check-ins or send progress messages. Run long work in the background.
  - A step that is not on the path to the current deliverable waits until later. It is not a blocker, and the report says so.
- Decisions and review:
  - Ask the owner only about the owner's gates. Use the client's input request, with one numbered list and a recommendation for each question. Decide the rest, and record each decision in the pull request. This rule does not remove an approval or a decision that another rule requires.
  - The handover goes in the pull request, not in a repository file: done, next, how to verify and open questions.
  - Keep a pull request in draft while you iterate. Mark it ready only when its review is recorded and the required checks pass on the exact head commit. A pending or skipped check is not a pass. If a required check or review starts only on ready pull requests, you may mark the pull request ready early. Do this only when the owner approves it and a merge rule that you verified blocks the merge. The merge rule must require the recorded review, the required checks on the exact head commit and the required approvals.
  - An ordinary change gets one review round, not more. A risky or uncertain change, for example in security, privacy, data or deployment, gets a second round, by a reviewer from a model family other than the author's.
- Status and milestones:
  - One status note, edited in place, says what is live, what is next and what needs the owner. It keeps implemented, tested, merged and live apart. Logs go below it.
  - When a milestone goes live, whoever decides the demo uses it first. The next milestone starts when the bugs found are fixed or explicitly deferred.
  - Start a new coordinator session when the old one answers from outdated context, or when its setup must change. It continues from the status note and the tracker, not from the old chat.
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
