# 0005: Set up a project with a second skill

- Status: Accepted
- Date: 2026-12-30
- Decided by: the repository owner approved the plan of the setup skill, its questions, its outputs and its limits (2026-12-29). Agent (Claude Opus 5.6) designed the package, the files and the tests.
- Review: see the pull request `## Review` section
- Links: [ADR 0004](./0004-project-planning-and-tracking.md); control levels and budget: [ADR 0006](./0006-control-levels-budget-and-models.md); ideas, planning and questions: [ADR 0007](./0007-ideas-planning-and-questions.md)

## Context

- Since version 2.4.0, a project names its places, gates, model policy, budget and number of workers in a "Planning and tracking" section. A new user must write this section alone and must know which values are safe.
- Lessons from a private project show that the values differ for each environment: the available models, the budget, the merge rules and the time that the owner wants to spend.
- A user also needs a first prompt. The same prompt must start the project again when a new Producer continues it.
- Each session of the Producer pays for the text of the orchestration skill. A user needs the setup text only once.
- Copilot has a built-in `/init` command that writes repository instructions from existing code.

## Options considered

1. A longer README with manual steps. The user must read, choose and copy. Nothing tests the result.
2. A setup chapter in the `ai-team-orchestration` skill. It is one skill, but each Producer session loads text that it does not need.
3. A second skill, `ai-team-setup`, with its own references. The package gets four more files, and the validator must know two skills.
4. A setup agent. A fourth agent ID is a stable public name, and an agent is not necessary for a procedure that runs once.
5. A script or a configuration file. The plugin has no executable code, and no client reads such a file.

## Decision

We chose option 3.

- `/ai-team-setup` looks at the repository, asks at most six questions, shows one diff, and writes after one approval. A first setup uses the input request of the client, because no team runs yet. A change in a running project asks in the chat.
- It writes three things: the "Planning and tracking" section with the delivery settings, the status note, and the first prompt. The first prompt is a file in the repository, so that it is stable and has a history.
- The control question has three answers: one ordinary session, a guided team, or an autonomous team. For a choice of one ordinary session, setup writes no files. It prints one prompt and stops. After the first live test, the owner asked for this (2026-12-30).
- Setup lists the owner's own skills that fit a job of the team. The approval shows which skill does which job and how many reviewers each review round has, and the settings record it.
- It does not start workers (the setup session of a Project is not a worker), create cloud resources, change repository settings, schedule work, write architecture documents or invent model names.
- It does not replace `/init`. If existing code has no instructions, it asks the user to run `/init` first.
- In the GitHub Copilot app, the recommended way is one new Project. It does the setup and then becomes the Producer. The repository owner asked for this, because a separate repository session, a second Project and a copied prompt are more steps. A repository session and Copilot CLI stay possible.
- A Project has no checkout and must not change the checkout of the user. So the approval names one setup session, which writes exactly the approved files and reports once. A repository without a commit has no base for a new worktree, so this session then uses the current checkout.
- The approval of the files does not start the work. The owner says "start". The first prompt stays in the repository for a restart with a new Project.
- The user can run it again to change the settings.
- The template of the section moves from the planning templates to the setup skill. Thus there is one copy. This replaces the last point of the decision in ADR 0004. The other points stay.
- `eng/layout.mjs` lists the skills and their references. The validator checks the name and the frontmatter of each skill.
- The setup skill contains no material from another repository, so its folder has no `NOTICE`.

```mermaid
flowchart LR
    User["Owner"] -->|"runs once"| Setup["/ai-team-setup"]
    Setup -->|"reads"| Repo["Repository, models, spend"]
    Setup -->|"at most 6 questions, 1 approval"| User
    Setup -->|"writes"| Settings["Delivery settings"]
    Setup -->|"writes"| Note["Status note"]
    Setup -->|"writes"| Prompt["First prompt"]
    Prompt -->|"starts and restarts"| Producer["Producer"]
    Settings -->|"limit"| Producer
    Note -->|"next action"| Producer
```

## Consequences

- Positive: a new user gets a project that can start, with limits that the owner approved.
- Positive: the orchestration skill stays short. It only names the setup skill.
- Negative: a user who installs only the orchestration skill folder does not have the template of the section. The delivery rules still name each part of the section, so an agent can propose one.
- Negative: the setup depends on facts that the clients do not promise, for example the visible model list and the local usage table. The skill tests both and says what it could not verify.
- Negative: the Project keeps the setup conversation in its context when it becomes the Producer. A new Project can continue from the first prompt and the status note.
- Follow-up: the evidence before the first release is a small tabletop check and a smoke test. A test run on a small public project comes before the merge.

## Revisit when

- The clients get their own project setup, or settings that a project can give to a plugin.
- The setup skill needs more than six questions or more than one approval.
