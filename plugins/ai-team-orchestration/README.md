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

### Skills

`/ai-team-setup` prepares a repository once, and changes its settings later. See [Set Up a Project](#set-up-a-project).

`/ai-team-orchestration` provides:

- delivery rules for cost, speed, independent work, demos, and milestones;
- planning templates: the planning session, milestones, work plans, status notes, handovers, worker kickoffs, and review requests;
- a concise project brief template;
- formats for the idea round, the polish round and other brainstorms with distinct perspectives;
- practical anti-patterns for multi-agent work.

## Default Workflow

```text
Plan -> Implement -> Test -> optional review or QA -> Merge -> update project state
```

Use the lightest process that fits the work. Small changes can proceed directly; substantial or risky changes benefit from a short plan, independent review, or dedicated QA.

## Set Up a Project

### In the GitHub Copilot app

1. Next to **Projects** in the sidebar, click **+**. The app first asks for the kind of work: choose the one for parallel tasks. Then it asks for the source: add your repository. It can be empty. If it has code but no instructions for agents, run `/init` in a session of the repository first.
2. Type `/ai-team-setup`, with your idea after it if you like, and send it.
3. Answer the questions, at most six. The last one shows a spending plan and all files. Nothing is written before you approve.
4. The Project starts one small session, "AI team setup", that writes and commits these files. In a repository with existing work, it opens a pull request, and you merge it.
5. Select the model and the effort that the Project names for the Producer. Then write `start`. The same Project is now the Producer.
6. Answer its questions in the chat. At the guided level, you first choose a concept. Then you approve the brief, the plan and the first decision record.

To continue with a new Producer, create a new Project with the same repository, and write the restart sentence that setup gave you, for example `Follow docs/start-prompt.md in the repository of this Project.`

We did not test these steps in the app yet. A Project is a preview feature of the app.

### In Copilot CLI or in a repository session

1. Open a session in your repository, or in an empty folder. If the repository has code but no instructions for agents, run `/init` first.
2. Run `/ai-team-setup`. The command list of Copilot CLI shows it as `/ai-team-orchestration:ai-team-setup`. It reads the repository, asks at most six questions, and shows a spending plan and one diff. It writes nothing before you approve.
3. Make sure that the files are on the default branch. In a repository with existing work, setup opens a pull request, and you merge it. Without a remote, setup commits to the branch that you approve.
4. Start the Producer with the first prompt that setup prints. Use a new Project in the GitHub Copilot app, or a Copilot CLI session.
5. Answer the Producer's questions in the chat. At the guided level, you first choose a concept. Then you approve the brief, the plan and the first decision record.

### Your settings

You first choose between one ordinary session, a guided team and an autonomous team. For a small product, for example one screen, no accounts, no stored data and one release, setup recommends one ordinary session. In a test with the same small browser game, [one ordinary session](https://github.com/denis-a-evdokimov/break-the-wall-solo) used 130 AI credits and passed 14 of 14 checks, and [a guided team](https://github.com/denis-a-evdokimov/break-the-wall) used 1,173 and passed 10. If you choose one session, setup writes no files and prints one prompt for it. A team pays off when the product has several features, needs reviews and releases over time, or must continue without one long chat.

For a team, you choose the control level:

| Gate | Autonomous | Guided (default) |
|---|---|---|
| Brief, milestone goal and plan | Producer | You |
| Design | Producer | You, if it is hard to reverse |
| Demo | Producer, with recorded proof | You |
| Merge, and spending within the budget | Producer | Producer |
| Release to the approved place | Producer | You |
| More budget, paid services, secrets, personal data, deletion, a new public place | You | You |

- **Permission.** The settings let agents create branches, commit, push, and open and update pull requests for approved tasks, without asking. This includes no gate.
- **Your skills.** Setup lists your own skills that fit a job, for example review or tests, and you can remove one. The kickoff of a task names them. Your settings win over a skill for gates, models, budget and the number of reviewers in each round, by default one.
- **Ideas and planning.** For a new product, or a milestone that gives people something new, the team first collects ideas and offers you a few concepts, each with its moment: the point where a person thinks "now I can do this" or "you must see this". Then one Architect session plans the milestone, with the moment and a user story that must pass before a release. After version one works, one polish round follows, unless the plan has no moment.
- **Small products.** Milestone 1 is the whole idea, in one pull request with one review and one demo.
- **The look.** Before the review, the builder looks at the product in a laptop and a phone size.
- **Budget.** Setup proposes 1,500 AI credits for a small product and 5,000 for one with stored data or accounts. You approve the credits for a milestone. The Producer measures the spend before each new worker, starts nothing new at 80%, and stops at 100%. This brake is an instruction, not a technical limit. The measured number uses list prices, so the usage page of your plan can show a different one. For a hard limit, set an [AI credits budget](https://docs.github.com/en/billing/how-tos/set-up-budgets) for your account. If agents cannot measure the spend in your client, setup offers no autonomous team.
- **Models.** The plugin names no model. Setup sorts the models that you have, and you confirm the names, also for the Architect and the Designer. A reviewer from another vendor than the builder checks each pull request. If your models are all from one vendor, another model of that vendor reviews, and a risky change waits for you.
- **Workers.** Up to three workers run at the same time, when tasks are independent.
- **Progress.** One status note says what is live, what is next, what it cost, what needs you, and which sessions and previews run, with links. The team never opens a question form, which would stop the whole project. Each decision that you owe is an item in your tracker and a question at the end of a chat message. When work stops or a milestone is live, the message to you gives the link, what is missing in the product, the best three open ideas, the spend and the words that continue the work, also if it asks for a decision.

Run `/ai-team-setup` again to change a setting. To continue with a new Producer in Copilot CLI, paste the same first prompt.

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

A project board, Jira, Azure Boards or files in the repository work in the same way, through a command-line tool or an MCP server. The section also lists the tracker changes that agents may make without asking, and your delivery settings: who decides each gate, your model and effort policy, your budget and its cost source, and the maximum number of parallel workers. `/ai-team-setup` writes the section. You can also fill its [template](./skills/ai-team-setup/references/settings-template.md) yourself.

If the section is missing, the Producer suggests `/ai-team-setup` or proposes a section from what the repository already uses, and you confirm it once. Knowledge that changes with the code, such as the architecture and decision records, stays in the repository. A team agent that runs as a subagent gets the section only in clients that give it the repository instructions. See [Delegation and Repository Instructions](#delegation-and-repository-instructions).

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

The plugin grew from Arcade After Dark, a multi-agent project built with distinct planning, implementation, design, and QA perspectives. A public example of the same team is [get-and-see](https://github.com/denis-a-evdokimov/get-and-see), a tool that copies photos from an iPhone to a Windows PC. Its [brainstorms](https://github.com/denis-a-evdokimov/get-and-see/tree/main/docs/brainstorm) show how the team works.
