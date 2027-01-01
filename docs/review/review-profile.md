# Review profile: AI Team Orchestration

> Durable review memory for the owner's review skill. Manual edits are authoritative.
> Status: draft, bootstrapped in #18. A later review or the owner confirms it.

## Artifact policy

- This profile is the only committed review artifact.
- Review reports go in the pull request: the `## Review` section or a comment.

## Project goal

The repository is the single source and the distribution of an Agent Plugins 1.0 plugin: three agents and two skills for GitHub Copilot. Reviews protect the installed package contract and the accuracy of its documentation.

## Sacred invariants (automatic BLOCKER)

- Exactly one copy of the plugin, in `plugins/ai-team-orchestration/`. No generated copy, generator or exporter.
- The plugin root contains exactly the files in `PLUGIN_FILES` in `eng/layout.mjs`, as regular files without links or hard links. Installs copy this whole folder, recursively.
- `plugin.json` has the Agent Plugins 1.0 `$schema`, only Agent Plugins 1.0 fields, and the name `ai-team-orchestration`.
- The agent IDs are `ai-team-dev`, `ai-team-producer` and `ai-team-qa`, in `com.github.copilot/agents/<id>.md`.
- The skills are `skills/ai-team-orchestration` and `skills/ai-team-setup`. Each frontmatter name equals its folder name. See ADR 0005.
- The plugin names no model. The setup skill refuses the autonomous level when an agent cannot measure the spend, and writes nothing before the approval. See ADR 0006.
- The agents omit `tools` and `model`, and set `include-custom-instructions: true`.
- The skill folder `skills/ai-team-orchestration` keeps `NOTICE` with the MIT notice of GitHub, Inc. for the material from github/awesome-copilot#2946 in the references. Material from another source needs its notice there too. See ADR 0002.
- A change to guidance content is a separate, deliberate change. A packaging change keeps the content byte-identical after line-ending normalization.
- No change to other repositories, including `github/awesome-copilot`, from this repository.
- `.github/plugin/marketplace.json` is the only marketplace file. Its name is `ai-team-orchestration`, and its one entry has the name, description and version of `plugin.json` and the source `./plugins/ai-team-orchestration`. A changed name changes the plugin IDs of users. See ADR 0003.

## Stack pins and conventions

- Node.js 20 or newer. No third-party package dependencies.
- `npm run validate` (`eng/validate.mjs` and its modules in `eng/`) and `npm test` (`node --test`) are the checks. Continuous integration (CI) runs both on Ubuntu.
- Merge commits only. Text for humans follows the ASD-STE100-based writing style.

## Scale context

- Fifteen plugin files. A validator of about 1,270 lines in eleven modules in `eng/`, one module for each concern. `eng/validate.mjs` runs the checks in a fixed order. Performance is not a material risk.

## Privacy and end-user identifiable information (EUII) surface

- The plugin contains instructions only, with no executable code. The validator reads only repository files.
- Do not commit local paths that contain a user name, credentials or install logs.
- Use fictional names in examples and test fixtures. The author name in `plugin.json` and `LICENSE` is intentional public attribution.

## Accepted trade-offs (do not report again)

- The repository `LICENSE` exists only at the repository root, not in the plugin root: one copy. Installs carry only the third-party `NOTICE` in the skill folder. Accepted in #18; the notice came with ADR 0002.
- No tags or GitHub releases: the merge commit on `main` is the release locator. Accepted in #18.
- The validator implements the needed Agent Plugins 1.0 manifest rules without a JSON Schema library. Accepted in #18.
- The plugin `README.md` is the user README: the marketplace description and the delegation guidance. The root `README.md` serves repository visitors and links to the plugin README. Accepted in #18.
- The validator reads every Markdown link form in the raw text, code examples included, without a Markdown parser. In plugin Markdown, it also reads URL attributes outside HTML tags. Thus a code example or a sentence that looks like a broken link gives a diagnostic. Rephrase it, or use an existing target or a full URL. Reason: in #18, each code-aware scanner let a link leave the installed plugin. Accepted in #18.
- `SKILL.md` repeats the `## Blockers` section of the Producer agent, and since 2.4.0 also its `## Delivery Rules` section. An agent that coordinates from the skill alone reads only `SKILL.md`, and a plugin cannot share one file between an agent and a skill. `eng/section-copy.mjs` requires one exact heading, a plain bullet list and identical lines for each section. The two files contain no HTML, and no code fence comes before the end of a section. Do not report the duplication. The check reads lines, not Markdown, and fails closed on the forms that a line-based reader cannot follow. It accepts false positives, as the link checks do. Like the link checks, it is no defense against deliberate obfuscation, for example look-alike characters. Accepted in #25; extended in 2.4.0.

## Recurring findings (check these first)

- Documentation that claims an install route or a client behavior without verification or a citation. Keep command-line interface (CLI) discovery, catalog installation and client compatibility as separate claims, each with the client version that was tested.
- An install route that was tested only in a fresh Copilot home. Also test the change from one marketplace source to another in a home that already has a registration. Verify a registration through a client UI apart from the runtime behavior of the plugin. See #26.
- Validator checks that compare names but not entry types, links, hard links or nested paths.
- Link extraction uses regular expressions on the raw text, not a Markdown or HTML parser. When it changes, test link forms in code, URL attributes outside well-formed tags, character references, backslash escapes and reference definitions in containers. Do not make plugin Markdown extraction skip code: a skip that differs from a client parser hides links. The fail-closed path checks (no parent-directory path and no root-relative target in plugin Markdown) keep a missed link inside the plugin root.
- A version change that is missing from `plugin.json` when the plugin root changes.
- Material from another repository without its license notice in the skill `NOTICE`. Installs never contain the root `LICENSE`.
- A `LICENSE` line above the permission notice that is not the title, not blank, and does not start with `Copyright`. In a test, GitHub then reported "Other" instead of MIT. The validator rejects it.
- Setup text that treats a named place as an approved release, resets a running budget, or accepts a spend number from another session. See #29.
- An approved setup action that crosses a later gate, for example an activation that publishes, or a copy-ready template that asserts a permission which its governing rule gives only conditionally. See #29.
- A license check that compares two editable copies. Equal copies can both be incomplete. The validator pins the MIT permission notice by SHA-256.
- Guidance that changes a state outside the repository files, for example a tracker item or the draft state of a pull request. It must say what allows the change. It must not deadlock with repository automation, for example checks or reviews that start only on ready pull requests, and it must not let merge automation act before the gates pass. Check each agent that acts alone too, for example QA with a configured bug tracker but no permission to write to it. See #27.

## Severity calibration

- A plugin-root file outside the allowlist, or a second copy of plugin content, is a BLOCKER.
- A weakened validator check without a stated reason is at least MAJOR.
- A link that the validator misses is MINOR when the fail-closed path checks still keep it inside the plugin root. A form that leaves the plugin root despite those checks is MAJOR. Exception: a form that needs deliberate obfuscation, for example escapes inside CSS or script, is MINOR. The checks find mistakes in reviewed pull requests. They are not a defense against a hostile author, who can write any instruction in plain text.

## Lens weighting

- Correctness of the package contract and Maintainability of documents and tests dominate. Security matters for secrets and personal data in records. Performance rarely applies.
- For a change to agent guidance, Security and Safety also covers authorization. Keep three decisions separate: the verification of evidence, the acceptance of equivalent evidence by the owner of the rule, and the authorization of a deployment. A guidance change needs a behavioral check of its scenarios, for example a blind-graded tabletop run.
- For credentials, keep the use of an existing credential apart from its creation, change or disclosure. An exemption for one kind, for example an authorized read, must not remove the approval for another. See #25.

## Architecture and drift watch

States: watch, escalate, resolved.

- `eng/validate.mjs` - growing file - about 850 lines after #19 (about 790 after #18). #25 split it by concern into `layout`, `report`, `payload`, `manifest`, `repository`, `license` and `links` modules, without a change to the output; `validate.mjs` keeps the frontmatter, single-copy and legacy checks and the run order, about 230 lines - **resolved**
- `eng/links.mjs` - the largest validator module, about 240 lines after #25 - **watch**
- Root `README.md` and plugin `README.md` - duplication cluster - the quick start prompts exist in both - **watch**
