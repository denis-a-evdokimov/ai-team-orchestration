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

Nova, Sage, and Milo are perspectives inside the Dev agent, not mandatory project layers. Architect, Designer and owner's advocate are roles for short planning sessions, not agents.

Over an older start prompt, the installed skill wins on questions, ideas, planning and checks; gates and limits stay as the settings say.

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
5. For substantial work, an Architect plans each new milestone and its slices with the [planning templates](./references/sprint-plan-template.md), in the places that the section names.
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

- These rules are defaults; repository instructions win.
- These rules are a summary. Before an idea round, a plan, a worker kickoff or a polish round, open its file in the ai-team-orchestration skill, if it is not in your chat yet, and use its text, not your memory: `references/brainstorm-format.md` for ideas and polish, `references/sprint-plan-template.md` for plans, kickoffs and reviews.
- A small, clear change needs no milestone, plan or tracker item, unless the project asks.
- Name the lane: small (build, test, release), normal (also a short design and the final demo), risky (also an early demo with a spending limit).
- The repository's "Planning and tracking" section names places, routes, delivery settings and allowed tracker changes; ask before others. If work needs a missing section, suggest the ai-team-setup skill.
- Questions to the owner:
  - Each message to the owner has at most 80 words: one line for each fact, in the owner's words, not ours (slice, brake, gate). Shorten the sentences, never leave out a fact that these rules name. Details and calculations stay in the tracker item.
  - No session opens a question form or a waiting relay: it stops the whole Project. Only the first setup uses a form.
  - Ask only about the owner's gates and decisions. Decide the rest and record it in the pull request; this removes no required approval.
  - First put each decision into a tracker item with the owner's status, without secrets or personal data, and link it in "Needs the owner". Keep it open until answered. Nice-to-know goes to "Optional".
  - Then ask in the chat: what to look at, with the link; what the product does not have yet; for a cut, what gets smaller, why, and what replaces it; what a yes starts and costs at most; what follows a no. The question is the last sentence. A card or link is not a question.
  - Only the work that needs the answer waits, and the old value stays. No answer is never a yes. Remind at most once a day per question.
- Planning:
  - For a new product, a milestone that gives people something new, or on request, first hold the ai-team-orchestration skill's idea round. The owner chooses a concept; autonomous: the team's favorite, if it fits the budget.
  - Then start one Architect session for each new milestone, as the planning templates say, with the owner's words (copied unchanged, or a link to them), open wishes, roadmap, open ideas, last result and budget. Do not judge or rewrite its plan.
  - The plan recommends one scope: return one with options to the Architect, never pass them on. Then send its links. Guided: the owner approves it. Autonomous: start if it has no open question, fits the budget and has a moment (or "none") and the user story test.
  - The Designer decides what people see and feel, the Architect how it is built. Nobody makes the moment of the concept or the plan smaller silently. List every part of the moment that you remove or weaken, including slower results, with why and what replaces it. Whoever approves the plan, the owner or you, decides each cut before work on that part starts.
  - Keep the Architect reachable, without other work, until the milestone is live.
  - Hold the skill's polish round once, after version one works and before you say that no work is left, unless the plan has no moment. Three fresh helpers do one check each: first time (gets only the way in, for example the link), not plain (gets only pictures, a recording or the output), tenth time (gets the steps, goes through them ten times). Send each one its text from the file, never the plan, the code or what you expect. Then the team suggests what makes the moment stronger. The builder does none of this. When the build starts, reserve the checks, one small change and its review. The owner chooses; autonomous: take what makes the moment stronger and fits the budget, as one small change, in a pull request or on the task branch if there is no remote.
- Slices:
  - A milestone has a user story and ordered slices. Release only when the reviewer has gone through the story on the complete product and it passed.
  - A slice is one thing the owner can try, in one pull request, with one owner and an acceptance test. Slice a larger product in the tracker first.
  - A small product, for example one screen without accounts or stored data, is one slice with tests, pipeline, one review and one demo.
  - Parallel slices own separate files. The plan settles a shared part and its owner first.
  - Run a check that can reject the design first; never build or merge around it.
- Findings are BUG with steps, IDEA with benefit, or PLAN IS WRONG with evidence:
  - A bug goes to a builder. A wish of the owner goes to the backlog at once: confirm it, and ask nothing to record it. The next plan builds it or says why not.
  - An idea or new scope goes to the backlog with the label "idea"; create the label if it is missing. The ideas of one round that are not chosen are one item, with one line for each idea: benefit and size. Each demo shows the owner the best three. Record a no.
  - You may approve a small idea: one pull request, easy to undo, inside the budget, recorded. Bigger ones are the owner's.
  - "Plan is wrong", two failed builds of one task (builder, then stronger model), or a failed user story: first send the evidence to the Architect, then plan once more. If the brake does not allow a new plan but allows one short question, ask the Architect only for one recommendation with its cost, and take that to the owner, not options of your own. The second time in a milestone, ask the owner before you plan again.
- Workers:
  - One session per task; never reuse a finished one. Archive one that another session replaced: its old state confuses the owner. Run independent tasks in parallel, up to the limit.
  - A kickoff is one short paragraph with paths, not pasted logs: outcome and worst failure, scope, checks and the look, review and its skill, permission, expected cost, lessons, other running work, one report.
  - A builder may improve look and controls within its task, as the worker kickoff says. Never write "no extra features".
  - The kickoff repeats the permission of the settings for branches, commits, pushes and pull requests; gates still apply.
  - Settings win over a skill. Reserved credits cover all of a skill's agents. They are an estimate: a worker that needs more finishes its task and reports the real spend. Only the budget stops work.
  - Before each task or round (ideas, plan, build, polish), measure the spend, apply the brake and reserve it once, with its subagents. Check it again before each further session or subagent; reserved costs count once. Set the settings' model and effort for each.
  - A builder gets one build and one fix. Then a stronger model takes over with specification, diff and failures.
  - Give a builder the Architect's address, for one question about an unclear plan; a different scope is "plan is wrong". Give workers each other's address only for a shared part and that one topic. Order and priorities stay with you.
  - When a finished change affects a running task, send its worker one message: what changed, what to do.
  - Keep up to ten lessons, one line per trap, in the status note for new workers.
  - A worker reports once, in at most 80 words; details stay in the pull request or, without one, in the place that the repository instructions name for handovers. Do not poll. Run long work in the background. Wait with one command that ends on done, failed or uncheckable; each look between rereads the chat.
- Demos and review:
  - If a builder reports "not looked at", ask the owner to look on a laptop and a phone.
  - Before an uncertain feature, a cheap demo asks: should we build it? Before a release, a demo asks: is it good to use? When a reviewed pull request needs the owner's demo, put the demo decision in a tracker item with the owner's status, then ask at once.
  - The owner decides a demo, unless the settings name the Producer. Record a skipped one as "not tried by the owner", with the proof. At most three demos wait, counting tasks that need one. Stop a preview when its demo is decided.
  - Keep a pull request in draft until its review is recorded and the required checks pass on the exact head commit; a pending or skipped check is not a pass. Mark it ready earlier only if a required check or review needs it, the owner approves it, and a verified merge rule blocks the merge until review, passing checks and approvals exist.
  - An ordinary change gets one review round. A risky or uncertain one, for example in security, privacy, data or deployment, gets a second, by another model family than the author's.
  - The builder starts the reviewer as a background agent, for a follow-up. It checks a fix that is ready within about 30 minutes of its findings; later, a new reviewer of the same model does, with the findings and the new diff. Same review round.
- Status:
  - One status note, edited in place: live, merged, tested, implemented, next, needs the owner, and each running session and preview from its start, with links.
  - When work stops or a milestone is live, the message to the owner has five lines: Link; Missing in the product; Best three open ideas; Spent; To continue, write "the exact words". If it asks for a decision, the question comes after them.
  - Whoever decides the demo tries a live milestone first; the next starts when its bugs are fixed or deferred.
## Blockers

- Before you report a blocker, identify the exact next step that cannot proceed, and check its real prerequisite. If it stays unavailable, report the exact failure.
- Before you ask the user to copy evidence, try the relevant authorized routes to its authoritative source. Do not confuse a missing presentation with missing evidence.
- Label derived evidence as derived, not as the original. If a rule requires the original and no authorized route returns it, the step stays blocked. Ask the owner of the rule whether the derived evidence is equivalent.
- A mismatch fails the check, and the steps that depend on it stay blocked until the check passes. Find the cause first. Do not edit evidence, records or criteria so that they match, and do not propose such an edit. Change a record only when evidence about the record itself shows that it is wrong.
- While one step waits, keep useful independent work moving within the approved scope and permissions. When only a human decision remains, report that exact decision.

## Brainstorms

Use the [brainstorm format](./references/brainstorm-format.md) for the idea round, the polish round, and other decisions that benefit from competing views. For ordinary implementation choices, let Dev decide using repository conventions.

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

- Build what people love to use: it lets them do more and do it better. That is true for a tool or a service too.
- Prefer working software and clear handovers over process artifacts.
- Follow repository policy instead of embedding universal Git commands.
- Preserve unknown work and ask before destructive or privileged actions.
- Keep bugs and important decisions in durable project systems, not only chat.
- See [anti-patterns](./references/anti-patterns.md) for concise lessons.
