# Settings Template

Every session of the project reads this section, so keep it short. Fill it from what the project uses. Delete the lines that do not apply.

## Control Levels

Two presets for a team. The owner can change each gate. Write only the chosen values into the project.

| Gate | Autonomous | Guided |
|---|---|---|
| Brief, milestone goal and plan | Producer | Owner |
| Design | Producer | Owner, if it is hard to reverse |
| Demo | Producer, with recorded proof | Owner |
| Merge, and spending within the budget | Producer | Producer |
| Release to the approved place | Producer | Owner |
| More budget, paid services, secrets, personal data, deletion, a new public place | Owner | Owner |

- An autonomous team starts a plan only if it has no open question, fits the budget, and has a moment (or "none") and the test of the user story.
- A named place is not an approved release. Whoever decides the release gate decides each release, also the first one.
- The approval of a place includes its first activation, for example switching on GitHub Pages. An activation that publishes the product is a release, and it waits for the release gate.
- If a merge releases automatically, the release gate also applies to that merge. At the guided level, prefer a pipeline that releases with a separate step.
- Agents usually act through the owner's account. Then GitHub does not let the owner approve the pull request, and it does not notify the owner about agent comments. Thus a gate is a question in a tracker item and in the chat, not a required approval. No session opens a question form.

## Section for the Instruction File

```markdown
## Planning and tracking

| Role | Place | Route |
|---|---|---|
| Backlog | [for example open milestones in priority order] | [command-line tool or MCP server] |
| Milestone | [for example a milestone, a version or an iteration] | [route] |
| Slice | [one issue, ticket or work item for each pull request] | [route] |
| Status note | [one item that agents edit in place] | [route] |
| Owner's decision | [item with the owner's status, for example an issue with the label `needs-owner`] | [route] |
| Idea | [backlog, with the label `idea`] | [route] |
| Handover | The pull request description | [route] |
| Decision | The pull request; significant decisions in [decision records] | [route] |
| Bug | [place] | [route] |

Agents may make these tracker changes without asking: [for example create and edit slices, bugs, ideas and items for the owner's decisions, set their labels, comment, close a slice when its pull request merges, close a decision after the owner's answer, edit the status note]. They may also create the labels that this section names. No item contains secrets or personal data.

The owner allows agents to create branches, commit, push, and open and update pull requests for approved tasks, without asking. Each kickoff repeats this. It includes no gate, for example the release.

### Delivery settings

Control level: [guided or autonomous].

| Gate | Who decides |
|---|---|
| Brief, milestone goal and plan | [owner or Producer] |
| Design | [value] |
| Demo | [value] |
| Merge, and spending within the budget | [value] |
| Release to [approved place] | [value] |
| More budget, paid services, secrets, personal data, deletion, a new public place | Owner |

The owner requires these models and efforts. Set them explicitly for each session and subagent.

| Role | Model | Effort |
|---|---|---|
| Architect, once for each milestone | [name] | [high] |
| Designer, also owner's advocate and idea subagents, [from another vendor than the Architect; only with models from one vendor: another model of it] | [name] | [medium] |
| Producer | [name] | [effort] |
| Builder | [name] | [low; medium for fixes and user interfaces] |
| Reviewer of each pull request, in a subagent, [from another vendor than the builder, or: another model of the same vendor, or: the only model] | [name] | [high] |
| Helpers of the polish round, one subagent for each check | [name; a light model that can do the check, or a standard model] | [medium] |
| Rescue after one build and one fix | [name, or: none, report blocked] | [effort] |

- Budget: [number] AI credits for [milestone], counted from [UTC time of the approval].
- Cost source: [the query with its values; its number uses list prices]. [Without the query, in Copilot CLI: the owner reports `/usage` of each session, and the Producer adds them. In the app: the owner reports `/usage` of the plan. The spend is at most the difference from the start number in the status note.] Work that this source does not count, for example cloud agents, needs the owner's approval.
- Brake: before each new task or round (ideas, plan, build, polish), add the spend, the unused reservations of all unfinished tasks, and the estimate of the new one with its subagents; for a build, also its review and one fix, and from the start of the first build the polish round. Check it again before each further session or subagent of the task; reserved costs count once. Start it only if the sum stays below 80% of the budget. A reservation stays with its task until the task ends, the one for the polish round until that round ends. It is an estimate, not a limit for the worker. The review and the fix use the reservation, so do not add them again. Measure again when a worker returns. At 80% start nothing new; a review or a fix with reserved credits can finish. At 90% write handovers only. At 100% stop and ask the owner.
- When money is short, save in this order: fewer tasks, fewer workers, less effort, a cheaper model. Never save on automatic checks, the independent review, hard-to-reverse design or the owner's gates.
- Parallel workers: at most 3, for independent tasks. Heavy checks on the owner's PC: at most [1] at a time. Checks on GitHub need no slot.
- Heavy checks run on: [GitHub or this PC].
- Reviewers in each review round: [1], counted in total. A skill says how to review. Its own reviewers count in this number, and it adds no reviewer and no review round. The check of the fixes belongs to its round: the same reviewer checks a fix that is ready within about 30 minutes, a new reviewer of the same model a later one.
- Skills of the owner: [job: skill, for planning, design, review, tests, records or release, or: none]. A kickoff names the ones that its task needs; for another job, the plugin's rules apply. These settings win over a skill for gates, models, budget and the number of reviewers. A task's reservation counts all agents that a skill starts.
- Merge only after the review accepts and the checks pass, both on the exact head commit. [With two or more models: the reviewer is not the model that wrote the change.] [Only with models from one vendor: the pull request records "not independent: same vendor", and a risky change also waits for the owner, whose approval replaces the second review by another model family. Only with one model: it reviews in a new subagent, the record says "no second model", and the same applies to a risky change.] Merge rules on GitHub: [the verified rules, none, or not known].
- Approved place: [place], with its first activation. Paid services: [none, or the list].
```

Without a tracker, name repository files as places, for example `docs/status.md`. Then only the Producer edits the status note, because parallel edits conflict. Without a remote there are no pull requests: name the branch of the task as the place of the review, and a file in `docs/` as the place of handovers and decisions.

## Status Note

```markdown
# Status

- Live: nothing yet
- Next: milestone 1, first step: the idea round or the plan. Owner: Producer
- Needs the owner: [each item with its link, for example the approval of the brief, or nothing]
- Optional: [questions that are only nice to know, or none]
- Lessons: [at most ten lines, one for each trap, or none]
- Running: [each session and preview with its link, from its start, or none]
- Spend: not measured yet, of [budget] AI credits. [Only in the app without the query: start number of `/usage`: not reported yet]
- Sessions to count: [the ID of this Project, or: none yet; each Producer adds its session ID, and the ID of each worker session without this repository]
```

Keep what an existing status note already says, and add only the missing lines.
