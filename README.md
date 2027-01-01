# AI Team Orchestration Plugin

A lightweight agent plugin for role-separated AI development with GitHub Copilot. It provides a Producer, a stack-adaptive Dev Team, optional QA, and concise templates for planning, brainstorming, and context recovery.

The plugin package is in [`plugins/ai-team-orchestration`](./plugins/ai-team-orchestration/). It is an [Agent Plugins 1.0](https://agent-plugins.org/) package, and its [README](./plugins/ai-team-orchestration/README.md) is the marketplace description.

## What's Inside

| Agent | Use it for | Boundary |
|---|---|---|
| `@ai-team-producer` | Scope, planning, coordination, triage, and merge | Never implements application code |
| `@ai-team-dev` | Features, fixes, tests, self-review, and pull requests | Never merges or claims independent approval |
| `@ai-team-qa` | Optional behavioral testing and fix verification | Reports problems; never fixes application source |

Nova, Sage, and Milo are adaptive perspectives inside the Dev agent, not mandatory project layers or separate sessions.

The `ai-team-setup` skill prepares a repository: control level, budget, models, workers, status note, and first prompt. The [plugin README](./plugins/ai-team-orchestration/README.md#set-up-a-project) gives the steps.

The `ai-team-orchestration` skill includes:

- delivery rules for cost, speed, independent work, demos, and milestones, learned from multi-agent projects;
- planning templates: the planning session, milestones, work plans, status notes, handovers, worker kickoffs, and review requests;
- a concise project brief template;
- formats for the idea round, the polish round and other brainstorms with distinct perspectives;
- practical anti-patterns learned from multi-agent projects.

Each project decides where its work state lives. The [plugin README](./plugins/ai-team-orchestration/README.md#planning-and-tracking) explains the **Planning and tracking** section of the repository instructions.

## Default Workflow

```text
Plan -> Implement -> Test -> optional review or QA -> Merge -> update project state
```

Use the lightest process that fits the work:

- proceed directly for small, clear changes;
- create a short plan for substantial or cross-cutting work;
- add independent review or QA when risk, uncertainty, or repository policy warrants it;
- rely on repository branch protection, required checks, permissions, and merge policy.

## Install

Two marketplaces have the plugin. Each marketplace is a channel:

| Channel | Marketplace | Plugin ID | Version |
|---|---|---|---|
| Reviewed | `awesome-copilot`, included with Copilot | `ai-team-orchestration@awesome-copilot` | A milestone that the repository owner chooses |
| Latest | `ai-team-orchestration`, this repository | `ai-team-orchestration@ai-team-orchestration` | The latest merged version on `main` |

Install the plugin from one marketplace only. In our test with Copilot CLI 1.0.125, a session with both copies turned on loaded each agent and the skill from one copy only, without a warning. A command without the marketplace name, for example `copilot plugin disable ai-team-orchestration`, changed only one of the two copies. Use the full plugin ID in commands. To change the channel, uninstall the plugin from the first marketplace. Then install it from the other one.

### Reviewed channel: Awesome Copilot

The `awesome-copilot` marketplace is registered by default. Install and update the plugin:

```text
copilot plugin install ai-team-orchestration@awesome-copilot
copilot plugin update ai-team-orchestration@awesome-copilot
```

The `awesome-copilot` marketplace lists the plugin as an [external entry](https://github.com/github/awesome-copilot/blob/main/plugins/external.json). The entry points to a pinned commit of this repository. At a milestone, the repository owner chooses a new commit, and a reviewed Awesome Copilot pull request moves the pin. Thus this channel can be older than `main`. See [Installing and Using Plugins](https://github.com/github/awesome-copilot/blob/f10fdb8b2660ce85c98f220b2f1ca24653768a5c/website/src/content/docs/learning-hub/installing-and-using-plugins.md) for the marketplace commands.

### Latest channel: this repository

This repository is also a marketplace. Its marketplace file is [`.github/plugin/marketplace.json`](./.github/plugin/marketplace.json). Register the repository and install the plugin:

```text
copilot plugin marketplace add denis-a-evdokimov/ai-team-orchestration
copilot plugin install ai-team-orchestration@ai-team-orchestration
```

Update the plugin to the latest merged version:

```text
copilot plugin update ai-team-orchestration@ai-team-orchestration
```

The marketplace file gives the plugin root as a relative source. Thus you get the plugin from the branch that you registered, by default `main`. A merge to `main` reaches this channel at once. In our test with Copilot CLI 1.0.125, `copilot plugin update` installed the newest commit of the registered branch. A separate `copilot plugin marketplace update` was not necessary.

### VS Code

The [Awesome Copilot documentation](https://github.com/github/awesome-copilot/blob/f10fdb8b2660ce85c98f220b2f1ca24653768a5c/website/src/content/docs/learning-hub/installing-and-using-plugins.md#browsing-in-vs-code) states that VS Code also has the `awesome-copilot` marketplace by default. Search for `@agentPlugins` in the Extensions view, or run **Chat: Plugins**. For the latest channel, add `denis-a-evdokimov/ai-team-orchestration` to the `chat.plugins.marketplaces` setting, as the [VS Code documentation](https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference#_marketplace-source-formats) describes. This repository has not verified VS Code with the version 2.5.1 package.

### GitHub Copilot app

Click **Customize** in the app sidebar. Install the plugin from `awesome-copilot`, or [add this repository as a marketplace](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#adding-a-plugin-marketplace) and install the plugin from it. To turn off a copy, click **Installed** and use the toggle next to the plugin.

### Local development

Use one of these routes to try changes before they are merged.

For one Copilot CLI session, load the plugin root from a checkout:

```text
copilot --plugin-dir ./plugins/ai-team-orchestration
```

In that session, `/plugin list` shows the plugin under **External Plugins**. Version 2.1.1 moved the plugin root into `plugins/ai-team-orchestration`. A route that points at the repository root does not find the plugin.

For all new sessions, register a checkout as a folder marketplace. The same marketplace file serves the folder.

1. If you registered the latest channel, remove it first. A Copilot home can register only one source with the marketplace name `ai-team-orchestration`.

   ```text
   copilot plugin uninstall ai-team-orchestration@ai-team-orchestration
   copilot plugin marketplace remove ai-team-orchestration
   ```

2. Register the folder of the checkout or worktree that has your changes, and install the plugin from it:

   ```text
   copilot plugin marketplace add PATH-TO-CHECKOUT
   copilot plugin install ai-team-orchestration@ai-team-orchestration
   ```

   The plugin loads live from `PATH-TO-CHECKOUT/plugins/ai-team-orchestration`. Nothing is copied. Copilot CLI keeps the registration under `extraKnownMarketplaces` in its settings file, `~/.copilot/settings.json`.
3. Turn off the Awesome Copilot copy, so that only your copy loads:

   ```text
   copilot plugin disable ai-team-orchestration@awesome-copilot
   ```

   In the GitHub Copilot app, you can also click **Customize** > **Installed** and use the toggle. In our test with both copies turned on, the session used the Awesome Copilot copy and did not show the changes.
4. Start a new session after each change. You do not need `copilot plugin update`. A session loads the folder as it is at the start of the session, with its checked-out branch and its uncommitted changes.

To stop, remove the folder registration. The `uninstall` command turns off the folder copy and does not change the folder.

```text
copilot plugin uninstall ai-team-orchestration@ai-team-orchestration
copilot plugin marketplace remove ai-team-orchestration
```

Then turn on the copy that you use: run `copilot plugin enable ai-team-orchestration@awesome-copilot`, or register the [latest channel](#latest-channel-this-repository) again.

We tested these steps with Copilot CLI 1.0.125 in an isolated Copilot home, also the change from the latest channel to a folder and back. We did not test this plugin in the GitHub Copilot app. The app documentation names only GitHub repositories and Git URLs as marketplace sources in **Customize**. On the repository owner's computer, GitHub Copilot app 1.7.0 loads another plugin live from a folder registration in the same settings file.

## Quick Start

Each prompt starts with the agent that handles it. In Copilot CLI, select that agent first: run `/agent` and choose, for example, `ai-team-orchestration:ai-team-producer`. You can also start Copilot CLI with `--agent ai-team-orchestration:ai-team-producer`.

### Set up a project

```text
/ai-team-setup
```

In the GitHub Copilot app, type this in a new Project that has your repository. The same Project then becomes the Producer. In Copilot CLI, type it in the repository. Setup asks at most six questions and starts no work before you say so. The [plugin README](./plugins/ai-team-orchestration/README.md#set-up-a-project) gives all steps. For a small change, you do not need setup. The skill needs version 2.5.0 or later, and the reviewed channel can have an older version. Check with `copilot plugin list`.

### New or existing project, without setup

```text
@ai-team-producer Help me define the next useful outcome for this project.
Use the ai-team-orchestration skill. Keep planning proportional to the work.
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

## Flexible Tools and Models

The bundled agents intentionally omit `tools` and `model` frontmatter.

- Built-in, MCP, and extension-provided tools enabled by the developer remain available.
- The developer keeps control of model selection.
- Agent roles are enforced by instructions plus normal trust, authentication, permission, and approval controls.

If too many tools are enabled, deselect irrelevant tools or MCP servers, or configure `github.copilot.chat.virtualTools.threshold`. Do not copy a machine-specific tool list into the plugin.

## Delegation and Repository Instructions

The team agents set `include-custom-instructions: true`. The [plugin README](./plugins/ai-team-orchestration/README.md#delegation-and-repository-instructions) explains which clients then give the repository instructions to a team agent that runs as a subagent.

## Customization

Keep the stable agent IDs:

- `ai-team-producer`
- `ai-team-dev`
- `ai-team-qa`

Adapt role personalities and project perspectives as needed. QA and independent review are optional unless repository policy or risk makes them necessary.

## Versions

Version 2.5.1 fixes text after a rehearsal with a low-cost Producer: the Delivery Rules now say which skill file to open before an idea round, a plan, a worker kickoff or a polish round, and they name the facts that were missed. Each message to the owner and each worker report now has at most 80 words.

Version 2.5.0 adds the `/ai-team-setup` skill. It reads a repository, asks at most six questions, shows one diff, and writes the delivery settings, a status note and the first prompt after one approval. In the app, one Project does the setup and then becomes the Producer. [ADR 0005](./docs/decisions/0005-setup-skill.md) records the skill. [ADR 0006](./docs/decisions/0006-control-levels-budget-and-models.md) records the control levels, the budget brake and the model tiers. [ADR 0007](./docs/decisions/0007-ideas-planning-and-questions.md) records the idea round, the planning session and the questions to the owner.

- Setup: it offers one ordinary session, a guided team or an autonomous team, and recommends one ordinary session for a small product. For that choice, it writes no files and prints one prompt. It proposes 1,500 or 5,000 AI credits, lists the owner's own skills, and names a standing permission for branches, commits, pushes and pull requests.
- Delivery rules: the Producer names a lane for each task: small, normal, or risky and uncertain. For a small product, milestone 1 is the whole idea, in one pull request. Before the review, the builder looks at the product, for a user interface in a laptop and a phone size. A builder gets one build and one fix, and then a stronger model takes over. A new coordinator session starts when the old one answers from outdated context or when its setup must change, not at each milestone.
- Questions: no session opens a question form. A decision goes into the tracker and at the end of a chat message, with a recommendation, and only the work that needs it waits.
- Ideas and planning: for a new product, or a milestone that gives people something new, the Producer runs an idea round. An Architect plans each milestone, with its moment (the point where a person thinks "now I can do this" or "you must see this") and a user story that the reviewer goes through before a release. A Designer decides what people see and feel. One polish round follows, unless the plan has no moment. A worker reports a bug, an idea or a wrong plan.
- Templates: the planning and tracking section moves to the setup skill. The templates get the planning session. The worker kickoff is one short paragraph. A new review request asks for a verdict and at most five blocking findings.
- Dev: it looks at the product before the review, and it may improve the look and the controls. After one round of fixes, the Dev reports what still fails.

Version 2.4.0 adds **Delivery Rules** for cost, speed, independent work and milestones. They come from lessons of a private project. The rules are defaults, and a rule in the repository instructions wins. The Producer agent and the skill have the same section, and `npm run validate` keeps the two copies identical. Each rule takes one or two lines, and small, clear changes stay fast: they need no milestone, no plan and no new tracker item.

- Planning and tracking: a project writes a **Planning and tracking** section in its repository instructions. For each role (backlog, milestone, slice, status note, handover, decision and bug), it names the place and the tool or route that reaches it. It also lists the tracker changes that agents may make without asking, the owner's gates, the model and effort policy, the budget and its cost source, and the maximum number of parallel workers. Without the section, the Producer proposes one, and the owner confirms it once. The plugin does not choose a storage. Knowledge that changes with the code stays in the repository. Work state goes where the section says, and repository files are the fallback. [ADR 0004](./docs/decisions/0004-project-planning-and-tracking.md) records this decision.
- Templates: the planning templates add the section, a milestone, a status note and a handover in the pull request. A worker kickoff replaces the Dev handoff, and the status note replaces the progress note. The brief template and the anti-patterns now point to the section.
- Dev and QA: a worker reports once, done or blocked. The Dev keeps a pull request in draft until its review is recorded and the required checks pass on the exact head commit. If a required check or review starts only on ready pull requests, the Dev marks the pull request ready early only when the owner approves it and a verified merge rule blocks the merge until the review, the checks and the approvals are complete. QA records bugs in a tracker only when the repository instructions allow it.

Version 2.3.0 adds the same **Blockers** section to the skill. An agent that coordinates from the skill without the Producer agent now gets this guidance. `npm run validate` keeps the two sections identical. The approval rule of the Producer now says that a read that the repository permissions allow is not credential-bearing if it does not reveal a credential. Before, "credential-bearing" could cover an authenticated read, for example `gh run view`. The Dev and QA agents and the references do not change.

Version 2.2.0 adds a **Blockers** section to the Producer agent. Before the Producer reports a blocker, it checks the real prerequisite of the blocked step. It tries the relevant authorized routes to authoritative evidence before it asks the user to copy that evidence. It labels derived evidence as derived. If a rule requires the original evidence, the owner of the rule decides whether the derived evidence is equivalent. A mismatch fails the check, and the steps that depend on it stay blocked until the check passes. The Producer finds the cause first. It does not edit or propose to edit evidence, records or criteria so that they match. It changes a record only when evidence about the record itself shows that the record is wrong. While one step waits, the Producer keeps authorized independent work moving. The skill, its references and the other agents do not change.

Version 2.1.3 changes only the plugin README. The GitHub Copilot app row in [Delegation and Repository Instructions](./plugins/ai-team-orchestration/README.md#delegation-and-repository-instructions) now gives the result of a test with the installed plugin. The agent and skill guidance does not change.

Version 2.1.2 adds `NOTICE` to the skill folder. It gives the MIT notice of GitHub, Inc. for the material that [github/awesome-copilot#2946](https://github.com/github/awesome-copilot/pull/2946) added to the four references. The agent and skill guidance does not change. [ADR 0002](./docs/decisions/0002-third-party-notice.md) records the reasons.

Version 2.1.1 changes only the package. It uses the Agent Plugins 1.0 layout, keeps one copy in `plugins/ai-team-orchestration`, and renames the skill from `ai-team` to `ai-team-orchestration`. The agent and skill content of version 2.1.0 does not change. [ADR 0001](./docs/decisions/0001-agent-plugins-layout.md) records the reasons.

Version 2.1.0 sets `include-custom-instructions: true` on the team agents.

Version 2:

- keeps the stable `ai-team-*` agent IDs;
- inherits the user's enabled tools and selected model;
- makes roles stack-adaptive;
- replaces the formal delivery protocol with a lightweight, risk-proportionate default workflow.

## Repository Layout

```text
.github/plugin/marketplace.json  Marketplace file of the latest channel and of folder registrations
plugins/ai-team-orchestration/   The plugin root. Installs copy only this folder.
  plugin.json                    Agent Plugins 1.0 manifest
  README.md                      Marketplace description
  com.github.copilot/agents/     The three agents
  skills/ai-team-orchestration/  The orchestration skill, its four references and its NOTICE
  skills/ai-team-setup/          The setup skill and its three references
docs/decisions/                  Architecture decision records
eng/                             Validator and tests
```

## Maintainers

This repository is the single source of the plugin. See [AGENTS.md](./AGENTS.md) for the invariants and [CONTRIBUTING.md](./CONTRIBUTING.md) for validation, the smoke test and releases.

```text
npm run validate
npm test
```

## Origin

The original workflow grew from Arcade After Dark, a multi-agent project built with distinct planning, implementation, design, and QA perspectives. A public example of the same team is [get-and-see](https://github.com/denis-a-evdokimov/get-and-see), a tool that copies photos from an iPhone to a Windows PC. Its [brainstorms](https://github.com/denis-a-evdokimov/get-and-see/tree/main/docs/brainstorm) show how the team works.

## License

MIT. See [LICENSE](./LICENSE). Portions are Copyright GitHub, Inc. The skill's [NOTICE](./plugins/ai-team-orchestration/skills/ai-team-orchestration/NOTICE) names these portions and gives their license.
