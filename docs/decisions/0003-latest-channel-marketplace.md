# 0003: Publish the latest version through a marketplace in this repository

- Status: Accepted
- Date: 2026-12-12
- Decided by: Denis chose a latest channel in this repository ("Yes: prepare the PR for a latest channel", 2026-12-12) and the development route with a folder marketplace. Agent (Claude Opus 5.5) chose the file place, the marketplace name and the source form.
- Review: see the pull request `## Review` section
- Links: pull request [#26](https://github.com/denis-a-evdokimov/ai-team-orchestration/pull/26); one copy of the plugin in [ADR 0001](./0001-agent-plugins-layout.md)

## Context

- Before this decision, Awesome Copilot was the only public install route. Its external entry pins one commit of this repository. The repository owner moves the pin at a milestone, through a reviewed Awesome Copilot pull request. Thus a merged version did not reach users before the next milestone.
- The [Awesome Copilot learning hub](https://github.com/github/awesome-copilot/blob/main/website/src/content/docs/learning-hub/installing-and-using-plugins.md#from-copilot-cli) calls installs straight from a repository, a URL or a local path deprecated, and it recommends installs from a marketplace. The GitHub documentation for Copilot CLI still lists these installs.
- A marketplace is a GitHub repository, another Git repository or a local folder with a marketplace file. Copilot CLI and VS Code check these paths in this order: `marketplace.json`, `.plugin/marketplace.json`, `.github/plugin/marketplace.json`, `.claude-plugin/marketplace.json`. Sources: the [Copilot CLI plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations) and `MARKETPLACE_DEFINITIONS` in the VS Code file `src/vs/workbench/contrib/chat/common/plugins/pluginMarketplaceService.ts`. The [GitHub documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/create-and-share-plugin-marketplaces) tells authors to use `.github/plugin/marketplace.json`.
- The name in the marketplace file is the registration key. A plugin ID is `PLUGIN@MARKETPLACE`. Copilot CLI has no option to register a marketplace under another name.
- The repository owner develops the plugin in local checkouts. The owner wants to use changes before they are merged, in all new sessions, also in the GitHub Copilot app. The option `--plugin-dir` applies to one Copilot CLI session only. The owner already uses a folder marketplace for another plugin, and GitHub Copilot app 1.7.0 loads that plugin live from its folder.

## Options considered

1. Keep Awesome Copilot as the only public channel. Users wait for the next milestone. Local development keeps only `--plugin-dir`.
2. A marketplace file in this repository with the relative source `./plugins/ai-team-orchestration`. A GitHub registration serves the registered branch, by default `main`. A folder registration serves the checkout live.
3. A marketplace file in this repository with a GitHub source pinned to a commit SHA. A commit cannot contain its own SHA, so each release needs a second commit. A folder registration then installs the pinned commit, not the checkout.
4. A separate marketplace repository. It is one more repository to keep in step, and it cannot serve a local checkout.
5. Direct installs from this repository, for example `copilot plugin install denis-a-evdokimov/ai-team-orchestration:plugins/ai-team-orchestration`. The Awesome Copilot learning hub calls this route deprecated, and users get no marketplace to browse.

## Decision

We chose option 2:

- `.github/plugin/marketplace.json` makes this repository a marketplace with the name `ai-team-orchestration`. The same file serves the latest channel from GitHub and a working copy from a folder. A channel word in the name, for example `latest` or `dev`, would be wrong for one of the two uses. The name does not collide with `awesome-copilot`, which Copilot includes, or with `copilot-plugins`, a former default marketplace.
- The file lists one plugin with the name, description and version of `plugin.json` and the source `./plugins/ai-team-orchestration`. The plugin root stays the only copy of the plugin.
- `npm run validate` requires that the entry agrees with `plugin.json`. It also requires the source, the marketplace name and the closed field sets. It rejects other marketplace files in the paths that the clients check, also in another letter case, and links in those paths.
- Awesome Copilot stays the reviewed channel. Its entry stays at version 2.3.0, pinned to `1ccaecba`, until the repository owner moves it.
- The README tells users to install the plugin from one marketplace only and to use the full plugin ID in commands.

```mermaid
flowchart LR
    Checkout["Local checkout"] -->|"folder registration, loads live"| Dev["Development sessions"]
    Checkout -->|"pull request and merge"| Main["main branch"]
    Main -->|"GitHub registration"| Latest["Latest channel: ai-team-orchestration@ai-team-orchestration"]
    Main -->|"owner pins a milestone commit"| Reviewed["Reviewed channel: ai-team-orchestration@awesome-copilot"]
```

## Consequences

Tests with Copilot CLI 1.0.125 in an isolated Copilot home gave this evidence:

- Positive: a GitHub registration of a branch installed exactly the 11 files of the plugin root. `copilot plugin update ai-team-orchestration@ai-team-orchestration` installed the newest commit of the registered branch, also without a version change. A separate `copilot plugin marketplace update` was not necessary.
- Positive: a folder registration loaded the plugin live from `plugins/ai-team-orchestration` in the folder. Nothing was copied into the installed plugins. A new session showed each change without `copilot plugin update`.
- Negative: a merge to `main` is a release of the latest channel. Each change to the plugin root needs a new version before the merge, and the marketplace file needs the same version.
- Negative: the same plugin name exists in two marketplaces. With both copies turned on, a session loaded one copy only, without a warning. With a folder copy and the Awesome Copilot copy turned on, the session used the Awesome Copilot copy and hid the changes. A command without the marketplace name changed one copy only. The README tells users to turn on one copy and to use the full plugin ID.
- Negative: the GitHub registration and a folder registration have the same name. A Copilot home can have only one of them at a time.

## Revisit when

- Copilot CLI or VS Code changes the places or the order in which it reads marketplace files, or the meaning of a relative source.
- Awesome Copilot changes its rules for plugins that are also in another marketplace.
- Users report that they cannot tell the two channels apart.
