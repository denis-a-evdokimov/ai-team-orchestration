# Repository Instructions

## Plugin package

This repository is the source and the distribution of the AI Team Orchestration plugin. The plugin root is `plugins/ai-team-orchestration/`. It is an Agent Plugins 1.0 package. An install copies this folder, so the folder contains only plugin files. [ADR 0001](./docs/decisions/0001-agent-plugins-layout.md) records this decision.

The following rules are invariants:

- Keep exactly one copy of the plugin content, in the plugin root. Do not add generated copies, generators or export tooling.
- The plugin root contains exactly the files in `PLUGIN_FILES` in `eng/layout.mjs`: `plugin.json`, `README.md`, the three agent files, the `ai-team-orchestration` skill with its four references and its `NOTICE`, and the `ai-team-setup` skill with its three references. All are regular UTF-8 files, with no links or hard links. To add or remove a plugin file, update that list in the same change.
- The skill folder `skills/ai-team-orchestration` keeps `NOTICE`. It gives the MIT notice of GitHub, Inc. for the material that [github/awesome-copilot#2946](https://github.com/github/awesome-copilot/pull/2946) added to the four references. A skill install copies only the skill folder, so the notice stays there. A copyright line in the root `LICENSE` points to it, and `npm run validate` checks both. Above the permission notice, `LICENSE` has only the title, blank lines and lines that start with `Copyright`. In a test, another line made GitHub report "Other" instead of the MIT License. Material from another source needs its notice in `NOTICE` too. [ADR 0002](./docs/decisions/0002-third-party-notice.md) records this decision.
- `plugin.json` uses the Agent Plugins 1.0 `$schema` and only Agent Plugins 1.0 fields. The plugin name is `ai-team-orchestration`.
- The skill folders are `skills/ai-team-orchestration` and `skills/ai-team-setup`. The frontmatter name in each `SKILL.md` is exactly the name of its folder. Text that only the setup of a project needs goes into `ai-team-setup`, because a Producer pays for the orchestration skill in each session. [ADR 0005](./docs/decisions/0005-setup-skill.md) records this decision.
- The plugin names no model. It names tiers, and `/ai-team-setup` writes the names that the owner confirms into the project. [ADR 0006](./docs/decisions/0006-control-levels-budget-and-models.md) records this decision.
- The stable agent IDs are `ai-team-dev`, `ai-team-producer`, and `ai-team-qa`. Each agent file is `com.github.copilot/agents/<id>.md`.
- The three bundled agents intentionally omit the optional `tools` and `model` fields. Thus they inherit the user's enabled built-in, Model Context Protocol (MCP), and extension tools. They also use the developer's selected model. Their role boundaries belong in instructions. Do not add a plugin-owned tool allowlist or model pin without an explicit compatibility decision.
- The three bundled agents set `include-custom-instructions: true`. Clients that support this field, for example Copilot CLI 1.0.86 or later, then also give the repository instruction files to an agent that runs as a subagent. `npm run validate` requires this field. Do not remove it without an explicit compatibility decision.
- The `SKILL.md` of `ai-team-orchestration` and the Producer agent have identical `## Delivery Rules` and `## Blockers` sections. The Producer needs the text in its own instructions, and an agent that coordinates from the skill alone reads only `SKILL.md`. Change both copies of a section together. `npm run validate` requires that they are identical.
- Local file links in plugin Markdown point only to files in the plugin root. Installed copies do not contain other repository files. Use full URLs for other targets. This rule also applies to link forms and URL attributes in code examples. Plugin Markdown contains no parent-directory path (`../`) and no root-relative link target, also not in code examples.
- `.github/plugin/marketplace.json` makes this repository a marketplace. A GitHub registration gives the latest merged version, and a folder registration gives the checkout. Its name is `ai-team-orchestration`. Do not change the name, because plugin IDs and settings contain it. Its one plugin entry has the name, description and version of `plugin.json` and the source `./plugins/ai-team-orchestration`. Keep no other marketplace file. `npm run validate` checks this. [ADR 0003](./docs/decisions/0003-latest-channel-marketplace.md) records this decision.

`eng/validate.mjs` and the modules that it runs enforce these invariants.

## File ownership boundaries

| Ownership | Files |
| --- | --- |
| Plugin package, installed by users | `plugins/ai-team-orchestration/` |
| Repository only, never installed | Root `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `LICENSE`, `package.json`, `docs/`, `eng/`, and `.github/` |
| Awesome Copilot | The catalog entry for this plugin in `github/awesome-copilot` and its generated outputs |

Do not change Awesome Copilot from this repository. A change to its catalog entry needs the repository owner's approval and follows the public Awesome Copilot workflow.

## Workflow rules

1. Work only on feature branches. Never write or push directly to `main`.
2. Change the plugin only in `plugins/ai-team-orchestration/`.
3. Give each change to the plugin root a new `version` in `plugin.json`. Set the same version in `.github/plugin/marketplace.json`. A merge to `main` is a release of the latest channel.
4. Record follow-ups and bugs as GitHub issues in this repository. Report a suspected vulnerability privately, as [.github/SECURITY.md](./.github/SECURITY.md) says.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the smoke test and the release procedure.

## Validation commands

Run before proposing a change:

```text
npm run validate
npm test
```
