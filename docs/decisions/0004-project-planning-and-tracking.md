# 0004: Let each project name where its work state lives

- Status: Accepted
- Date: 2026-12-13
- Decided by: the repository owner asked for project rules on how to plan and track work, without a storage that the plugin chooses, and selected the four themes of the delivery rules (2026-12-13). Agent (Claude Opus 5.5) designed the roles, the section and the split between the repository and the tracker.
- Review: see the pull request `## Review` section
- Links: pull request [#27](https://github.com/denis-a-evdokimov/ai-team-orchestration/pull/27); how subagents get the repository instructions: [plugin README](../../plugins/ai-team-orchestration/README.md#delegation-and-repository-instructions)

## Context

- Up to version 2.3.0, the skill kept work state in repository files. The plan template had a progress note and a Dev handoff, the brief template had a current-state section, and the references proposed a `DECISIONS.md` file. A file on one branch is stale or missing on the other branches. Parallel sessions could not share it, and their edits conflicted. In the experience of the repository owner, issue trackers and boards were easier to share between sessions.
- Projects use different trackers: GitHub Issues and milestones, project boards, Jira, Azure Boards, or none. Agents reach them through different routes, for example a command-line tool or an MCP server. The plugin must not tie users to one tracker.
- Lessons from a private project gave rules for cost, speed, independent work and milestones. These rules name a backlog, milestones, slices, a status note, handovers, decisions and bugs. Each of them needs a place.
- The team agents set `include-custom-instructions: true`. Clients that support it give the repository instructions also to a team agent that runs as a subagent, for example Copilot CLI 1.0.86 or later and the GitHub Copilot app in our test. The project brief is optional, and no client loads it automatically.
- Agent Plugins 1.0 has no settings that a project can give to a plugin.

## Options considered

1. Keep the work state in repository files. This needs no setup. Parallel sessions and branches see different states, and edits conflict.
2. Prescribe GitHub Issues, milestones and a project board. This is simple for projects on GitHub. It ties other projects to GitHub and to one route.
3. Name the roles in the plugin. Each project writes a "Planning and tracking" section in its repository instructions, with a place and a route for each role.
4. A configuration file for the plugin in each repository, for example a JSON file. No client reads it without more tooling, and the plugin contains no code.
5. The section in `PROJECT_BRIEF.md`. The brief is optional, and a subagent does not get it automatically.

## Decision

We chose option 3:

- The plugin names seven roles: backlog, milestone, slice, status note, handover, decision and bug.
- The project's section gives the place and the route for each role. It also lists the tracker changes that agents may make without asking. Agents ask before a tracker change that the repository instructions do not allow.
- The same section holds the delivery settings of the project: the owner's gates, the model and effort policy, the budget and its cost source, and the maximum number of parallel workers. The plugin names no models and no numbers.
- If work needs the section and a project has none, the Producer proposes one from what the repository already uses. The owner confirms it once. The plugin does not choose a storage.
- The split is fixed. Knowledge that changes with the code stays in the repository: architecture, decision records and the project brief. Work state goes where the section says. Without a tracker, repository files are the places. Handovers go in pull requests.
- The `## Delivery Rules` section of the plugin refers to the roles, not to a storage. The Producer agent and `SKILL.md` have the same section, and `npm run validate` keeps the two copies identical, as for `## Blockers`.
- The planning templates contain a template of the section.

```mermaid
flowchart LR
    Rules["Delivery Rules in the plugin"] -->|"refer to"| Roles["Seven roles"]
    Section["Planning and tracking section in the repository instructions"] -->|"gives a place and a route for each role"| Roles
    Roles -->|"backlog, milestone, slice, status note, bug"| Tracker["Tracker named by the project, or repository files"]
    Roles -->|"handover, decision"| PR["Pull request"]
    Roles -->|"significant decision"| Records["Decision records in the repository"]
```

## Consequences

- Positive: a project keeps its tracker. All sessions and branches see the same work state. The delivery rules work with each tracker.
- Positive: a small, clear change needs no section and no tracker item.
- Negative: a project writes one more section. Agents need a route to the tracker and access to it. A tracker change that the repository instructions do not allow needs a question to the owner.
- Negative: a client that does not give the repository instructions to a subagent leaves the subagent without the section. Then the delegation prompt must carry the necessary part, as the plugin README says.
- Negative: the delivery rules are in two plugin files. The validator keeps the two copies identical.
- Follow-up: the behavioral evidence for this change is one written turn for each scenario. Live use can show other behavior.

## Revisit when

- Agent Plugins or the clients add settings that a project can give to a plugin.
- Clients stop giving the repository instructions to subagents.
- Users report that the section costs more than it saves, or that the roles do not fit their tracker.
