# AI Team Orchestration

Run a lightweight, role-separated AI development team with flexible tools, developer-selected models, proportionate planning, and optional QA.

## What's Included

### Agents

| Agent | Mention | Role |
|---|---|---|
| **Producer** (Remy) | `@ai-team-producer` | Scope, planning, coordination, triage, and merge |
| **Dev Team** (Nova, Sage, Milo) | `@ai-team-dev` | Stack-adaptive implementation, tests, self-review, and pull requests |
| **QA** (Ivy) | `@ai-team-qa` | Optional independent behavioral testing and fix verification |

The agents intentionally omit `tools` and `model` frontmatter. They inherit the developer's enabled built-in, MCP, and extension tools and use the developer-selected model. Role boundaries remain in the instructions and normal permission and approval controls.

### Skill

`/ai-team-orchestration` provides:

- delivery rules for cost, speed, independent work, and milestones;
- planning templates: the planning and tracking section, milestones, work plans, status notes, and handovers;
- a concise project brief template;
- brainstorm guidance with distinct perspectives;
- practical anti-patterns for multi-agent work.

## Default Workflow

```text
Plan -> Implement -> Test -> optional review or QA -> Merge -> update project state
```

Use the lightest process that fits the work. Small changes can proceed directly; substantial or risky changes benefit from a short plan, independent review, or dedicated QA.

## Planning and Tracking

The plugin does not choose where your work state lives. Add a **Planning and tracking** section to your repository instructions, for example `AGENTS.md`. For each role, name the place and the tool or route that reaches it. An example for a project on GitHub:

| Role | Place | Route |
|---|---|---|
| Backlog | Open GitHub milestones, in priority order | `gh` |
| Milestone | A GitHub milestone | `gh` |
| Slice | One GitHub issue for each pull request | `gh` |
| Status note | A pinned issue that agents edit in place | `gh` |
| Handover | The pull request description | `gh` |
| Decision | The pull request, and decision records in the repository | `gh` for the pull request; Git for the records |
| Bug | A GitHub issue with the `bug` label | `gh` |

A project board, Jira, Azure Boards or files in the repository work in the same way, through a command-line tool or an MCP server. The section also lists the tracker changes that agents may make without asking, the decisions that only you make, your model and effort policy, your budget and its cost source, and the maximum number of parallel workers. The [planning templates](./skills/ai-team-orchestration/references/sprint-plan-template.md) have a template for the section.

If the section is missing, the Producer proposes one from what the repository already uses, and you confirm it once. Knowledge that changes with the code, such as the architecture and decision records, stays in the repository. A team agent that runs as a subagent gets the section only in clients that give it the repository instructions. See [Delegation and Repository Instructions](#delegation-and-repository-instructions).

## Quick Start

### Plan

```text
@ai-team-producer Help me define the next useful outcome for this project.
Use /ai-team-orchestration and keep planning proportional to the work.
```

### Implement

```text
@ai-team-dev Read the repository instructions and active plan or issue.
Implement the requested outcome, run relevant checks, self-review the diff,
and prepare the pull request. Do not merge.
```

### Optional QA

```text
@ai-team-qa Test the pull request against its acceptance criteria.
Focus on important behavior and regressions. Report Ready, Ready with minor
follow-ups, or Blocked with reproducible findings.
```

## Delegation and Repository Instructions

You can select a team agent yourself, for example `@ai-team-dev`. Then it follows your custom instructions as usual.

Another agent can also delegate work to a team agent. Then the team agent runs as a subagent. In Copilot CLI and the GitHub Copilot app, a custom agent that runs as a subagent does not get the repository instruction files by default, for example `AGENTS.md` or `.github/copilot-instructions.md`.

The team agents set `include-custom-instructions: true`. This setting tells the client to give the repository instruction files also to a team agent that runs as a subagent. Support for the setting depends on the client:

| Client | Repository instructions in a team subagent |
| --- | --- |
| Copilot CLI 1.0.86 or later | Yes. The Copilot CLI documentation describes this setting. |
| Copilot CLI before 1.0.86 | No. These versions do not support the setting. |
| GitHub Copilot app | Yes. In our test on 2026-12-05 with app 1.6.2 (Copilot runtime 1.0.119-3), each team agent of the installed plugin 2.1.2 ran as a subagent and got the complete `AGENTS.md`. |
| VS Code | Do not rely on the setting. VS Code does not forward it when it converts agent files. Check how subagents get instructions in the harness that you use. |

If you start Copilot CLI with `--no-custom-instructions`, no agent gets the repository instruction files. This setting does not change that.

In our tests with the GitHub Copilot app 1.4.3 (Copilot runtime 1.0.106), rules from plugins did not reach the tested subagents, with or without this setting.

If a delegated task must follow a rule that the subagent does not get:

- Put the rule in the delegation prompt.
- Or select the team agent yourself for the task.

The Dev and Producer instructions also tell these agents to read the repository instructions when they start work. This helps, but it is not a guarantee.

## Principles

- Producer coordinates but never implements application code.
- Dev implements and verifies but never merges or claims independent approval.
- QA is optional and independently verifies behavior without fixing application source.
- Repository contribution policy and platform protections define Git and merge behavior.
- Knowledge that changes with the code lives in the repository. Work state lives where the project's planning and tracking section says, not only in chat.

## Origin

The plugin grew from [Arcade After Dark](https://github.com/denis-a-evdokimov/guess-and-get), a multi-agent project built with distinct planning, implementation, design, and QA perspectives.
