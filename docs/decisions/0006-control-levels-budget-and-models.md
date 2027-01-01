# 0006: Offer two control levels, a budget brake and model tiers

- Status: Accepted
- Date: 2026-12-30
- Decided by: the repository owner approved the control levels, the budget brake, the model tiers and the number of workers (2026-12-29). Agent (Claude Opus 5.6) wrote the wording and verified the facts about the clients.
- Review: see the pull request `## Review` section
- Links: [ADR 0004](./0004-project-planning-and-tracking.md), [ADR 0005](./0005-setup-skill.md)

## Context

- An owner wants to choose how much he decides himself, and what a milestone may cost.
- Agents usually act through the owner's account. GitHub does not let the author approve his own pull request, and it does not notify the owner about comments from his own account. Thus required approvals and mentions do not reach the owner.- The GitHub Copilot app has no limit for one project. Copilot CLI has a [soft limit](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit) for one session. On 2026-12-30, that page described a limit for the session, but the [command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) said that the limit starts again with each user message. The same reference has a cap for one autopilot objective. An [AI credits budget](https://docs.github.com/en/billing/how-tos/set-up-budgets) works for the whole account.
- The local session data of the app and the CLI has the AI credits of each model call. An agent can read it with a read-only query. The table is not documented.
- Model names and prices change often. GitHub's [price page](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing) gives a category and a price for each model. Some models cost more above a prompt size. A category does not give a price.

## Options considered

1. Control: a free list of gates, one fixed level, or two presets with single changes. A free list needs many questions. One fixed level does not fit all owners.
2. Gates: required approvals on GitHub, or questions to the owner. The first option does not work when the agents use the owner's account.
3. Budget: only the limit of the client, or a brake that the Producer applies before each new worker. The client limits do not cover a project.
4. Models: fixed names in the plugin, automatic selection, or tiers that setup fills with real names. Fixed names become old. Automatic selection cannot guarantee a reviewer from another vendor.
5. Workers: a number for each budget band, or one limit for all budgets. The dependencies between tasks limit parallel work, not the budget. The brake already limits the spend.

## Decision

- **Two presets, guided and autonomous.** Guided is the default. The owner can change each gate. In both presets, more budget, paid services, secrets, personal data, deletion and a new public place stay with the owner.
- **A gate is a question to the owner,** not a required approval on GitHub. [ADR 0007](./0007-ideas-planning-and-questions.md) records how to ask it. An owner can skip a demo, and the record says so. At most three demos wait.
- **A brake at 80, 90 and 100% of the milestone budget.** The Producer measures the spend before each new worker, and reserves the credits for its review and one fix. If an agent cannot measure it, setup refuses the autonomous level.
- **Fixed shares, no fixed price for a task.** The shares of the budget are 13% ideas, planning and polish, 40% tasks, 17% Producer, 10% rescue and 20% reserve. Setup estimates the price of a task from the project, and the first finished task replaces the estimate. In one public test, an ordinary session with a standard model at medium effort built and published a small browser game, with tests and a deployment, in 26 model calls for about 100 AI credits. A task in a large codebase or with a strong builder can cost ten times as much.
- **Setup says when a team is too much.** The control question has three answers: one ordinary session, guided team, autonomous team. For a small product, setup recommends one ordinary session. See [the first live test](#the-first-live-test).
- **Tiers, no names.** The plugin names tiers and efforts. Setup writes the names that the owner confirms into the project. A strong model plans, a standard model builds, and a strong model from another vendor reviews at every budget. Without a second vendor, another model of the same vendor reviews, the pull request records that the review is not independent, and a risky change waits for the owner. The Producer still merges.
- **Up to three workers at any budget,** for independent tasks. Heavy checks on the owner's computer have their own limit.
- **Lanes and demos in the delivery rules.** The Producer names a lane for each task: small, normal, or risky and uncertain.
- **A new coordinator when it is necessary,** not at each milestone: when the old one answers from outdated context, or when its setup must change.

ADR 0004 says that the plugin names no models and no numbers. The plugin still names no model. The setup skill now proposes numbers, and the owner approves them.

## The first live test

The same small browser game was built twice from the same idea text. A guided team with this plugin ([break-the-wall](https://github.com/denis-a-evdokimov/break-the-wall)) used 1,173 AI credits: setup 87, planning 87, Producers 145, building 227, reviews 605, previews and release 21. A blind check by another model gave 10 of 14. One ordinary session with a standard model ([break-the-wall-solo](https://github.com/denis-a-evdokimov/break-the-wall-solo)) used 130 credits and got 14 of 14.

- All four failed checks had one cause: the setup moved pause to a second milestone.
- In a laptop window of 1366 x 650, the paddle of the team's game was not visible without scrolling. Automated tests passed in such a window, and five reviews did not notice it. No agent of the team looked at a picture. The single session looked at 8 screenshots.
- The two games had different standard models as builders, so a part of the difference can come from the model.
- A strong review cost about 70 to 100 credits, also for a small change, because each reviewer first loads about 50,000 tokens of instructions and tools. About 800 lines in three pull requests cost 249 credits of reviews and 80 of builds. Later, with another strong model at half the list price, two reviews with their rechecks cost 21 and 38. Thus the price of a review depends on the model, and its fixed start cost stays.
- The gates, the restart with a new Producer, the separate task for new scope and the budget brake worked.

The owner approved these changes on 2026-12-30:

- The builder looks at the product before the review.
- For a small product, milestone 1 is the whole idea, in one pull request with one review and one demo.
- The control question offers one ordinary session, and setup then writes no files.
- Setup lists the owner's own skills.
- Each request to the owner is a question in the client. [ADR 0007](./0007-ideas-planning-and-questions.md) later replaced this.
- The settings give a standing permission for branches, commits, pushes and pull requests. It includes no gate.
- The budget proposal is 1,500 credits for a small product and 5,000 for one with stored data or accounts.
- The status note lists open items and running sessions with links, and the last message gives the words that continue the work.
- Heavy check limits apply only to the owner's computer, the worker kickoff is one short paragraph, a preview stops after its demo, an approved place includes its first activation, and the price examples are measured.

A review of this text before the next test added:

- The settings give the number of reviewers in each review round, one by default. A skill of the owner says how to review, but it does not start more reviewers. Otherwise, one pull request with a whole small product starts one reviewer for each topic of the skill.
- Publishing to free static hosting alone does not make a small product risky. Secrets, money, personal data or stored data do.
- Setup chooses the builder and the reviewer as a pair, by the sum of their prices.
- Screenshots are not committed.

Rejected:

- A cheaper reviewer for each pull request: the review gets weaker.
- No review for small tasks: each review in the test found something real.
- A lower review effort: thinking was only about 8% of the review cost.

## Consequences

- Positive: the owner chooses his involvement once, and can change it. The number of open questions and waiting demos has a limit.
- Positive: the policy survives a change of models and prices.
- Negative: the brake is an instruction, not a technical limit. A running worker can pass its estimate. The reserve covers a part of this risk, and the account budget is the hard limit.
- Negative: the usage table can change without notice, and it has only the sessions of one computer. Setup tests it. Without it, the owner reports `/usage`, and only the guided level is available. In Copilot CLI, that number is for one session. In the app, it is for the plan, so the difference between two readings is only an upper limit.
- Negative: the usage data has list prices. The usage page of a plan can show a different number.
- Negative: the budget bands and shares are estimates from few projects. They stay fixed until measured milestones show better values. Only the price of a task changes after the first finished task.
- Negative: the delivery rules are longer. A Producer pays for them in each session.

## Revisit when

- The app gets a budget for a project, or the usage data gets a documented interface.
- Agents get their own identity on GitHub, so that the owner can approve their pull requests.
- Measured milestones show that the bands or the shares are wrong.
