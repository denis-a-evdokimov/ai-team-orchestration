# Budget and Model Rules

The plugin names no model. Setup writes the real names into the project after the owner confirms them.

## Sort the Models

1. Take the models that this client offers. Do not add others.
2. Read the category and the price of each model on [GitHub's price page](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing). Strong is Powerful, standard is Versatile, light is Lightweight.
3. Compare the prices at the context size that the work uses. Some models cost more above a prompt size. A long Producer session can pass that size.
4. In one category, compare input, cached input and output prices. A category does not give a price: a model can be Powerful and cheap.

If the page is not available, ask the owner for the vendor and the category. They are enough to assign the roles. An unknown price does not stop the setup: write "price not checked" in the plan, and do not guess a price.

## Assign the Roles

| Role | Tier | Effort |
|---|---|---|
| Architect, once for each milestone | Strong | High |
| Designer, for what people see and feel; also the owner's advocate and idea subagents | Standard, from another vendor than the Architect | Medium |
| Builder | Standard | Low; medium for fixes and user interfaces |
| Reviewer | Strong, from another vendor than the builder | High, at every budget |
| Helpers of the polish round, one for each check | Light, if it can use the product and see pictures; otherwise standard | Medium |
| Producer | Standard; for a large project, also offer a strong one | Medium; low with a small budget |
| Rescue | Strong, from the vendor of the builder, so that the reviewer stays independent | Medium |

- The builder decides the vendors that can review, so choose the two as a pair. The cheapest builder can force the most expensive reviewer. For each pair, add the prices of both, and take the cheaper pair within the same tiers.
- A light builder is not a default. The owner can try one.
- Never use the maximum effort by default.
- With two or more models, the reviewer is never the model that wrote the change. After a rescue by the reviewer's model, another model reviews.
- If all available models are from one vendor, the Designer and the reviewer are another model of that vendor, preferably a strong reviewer. Each pull request records "not independent: same vendor". The Producer still merges, but a risky change waits for the owner. Tell the owner that a model from another vendor removes this limit.
- If there is only one model, it reviews in a new subagent. The record says "no second model", and a risky change waits for the owner. There is no rescue: after one build and one fix, the task goes to the owner as blocked.
- In both cases, the owner's approval of a risky change replaces the second review by another model family.
- The owner can choose automatic model selection, for example Auto or Fusion. It is not the default, because nobody can guarantee the vendor of the reviewer. Never use it for the independent review.

## Budget Bands for a Milestone

| Band | AI credits | Difference |
|---|---|---|
| Small | Under 8,000 | The Architect works only on the brief, the plan and the hard-to-reverse choices. Producer at low effort. |
| Normal | 8,000 to 25,000 | The roles as above |
| Large | Over 25,000 | A strong builder is possible for hard tasks. Also offer a strong Producer. |

The bands only guide the choice of models. A small budget is normal for a small product. The number of parallel workers does not depend on the band. Up to three workers can run as soon as there are independent tasks. In a new project, the first tasks depend on each other: brief, skeleton, pipeline, prototype. A small product instead has one delivery task for the skeleton, the pipeline and the complete product.

## Write the Spending Plan

Show the model names, efforts, number of workers and numbers. Mark all numbers as estimates. The shares are fixed, and the price of a task depends on the project:

| Item | Share | Small new project, 1,500 credits | Large codebase or strong builder, 10,000 credits |
|---|---|---|---|
| Ideas, planning and polish | 13% | 195 | 1,300 |
| Tasks: build, review, one fix | 40% | three of about 200: 600 | five of about 800: 4,000 |
| Producer | 17% | 255 | 1,700 |
| One rescue by a stronger model | 10% | 150 | 1,000 |
| Reserve | 20% | 300 | 2,000 |

- Measured in small projects: an idea round 20 to 40, a plan by Architect and Designer 25 to 100, a build 20 to 85 in a new project and 230 to 350 for a milestone that gives people something new in a live product, a strong review 20 to 125, depending on the model, the checks of a polish round about 40, and the setup itself about 90. In two such milestones, the Producer used about 30% of the spend, more than its share in the table: after a wait of more than a few minutes, each wake-up loads its whole chat again. The owner's advocate is not measured yet. A review has a high fixed cost, because the reviewer loads its instructions and tools first. Thus plan few, big tasks.
- Estimate the price of one task from the project: about 150 to 250 credits in a small new project with a standard builder, about 330 to 470 for something new in a small live product, and about 500 to 1,500 in a large codebase or with a strong builder.
- The first finished task calibrates the plan. From then on, the measured cost replaces the estimate. If it is higher, plan fewer tasks.
- The budget is a limit, not a target. Keep the proposal of question 3, also if the tasks need less.
- The planned work without the reserve is 80% of the budget. When the last task starts, a part of the Producer's share is still unspent, so the sum is below the brake at 80%. The brake uses the measured numbers, not this plan.
- Tell the owner: the local data shows list prices, and the usage page of a plan can show a different number. The budget uses the list-price number that the query returns.
- The estimate of a task includes its review and one fix. Reserve all of it before the build starts, so that a finished build does not wait for a review that has no budget. A skill that starts several agents counts all of them. An estimate can be wrong. A worker that needs more finishes its task; only the budget of the project stops work.
- For "I don't know", use the proposal of question 3. No worker starts before the owner approves the plan.

## Measure the Spend

In the GitHub Copilot app and Copilot CLI, an agent can have a read-only query tool for the local session data, for example `session_store_sql` with the source `local`. This table is not documented and can change, so test it:

```sql
SELECT ROUND(SUM(u.total_nano_aiu) / 1e9, 1) AS ai_credits
FROM assistant_usage_events u JOIN sessions s ON s.id = u.session_id
WHERE (s.repository = 'OWNER/REPO' OR s.id IN ('SESSION-ID'))
  AND julianday(u.created_at) >= julianday('START-TIME-UTC')
```

- Test it first for this session alone: use only the condition `s.id = 'SESSION-ID'`, with a start time before this session. The result must be above zero. With the repository condition, another session can give the number. Directly after the start time of the budget, an empty result means that there is no spend yet.
- The spend of a subagent is in the session that started it.
- A session without a repository, for example a Project of the app, does not match the repository. Count it by its session ID. The status note lists these IDs.
- The table has only the sessions of this computer. It has no cloud agents and no work on other computers. Thus the project does not use them, unless the owner reports their spend.
- `/usage` is a command for the user. An agent cannot run it. If the query does not work, the owner runs it and reports the number:
  - In Copilot CLI, it shows the current session. Add the numbers of all sessions of the project.
  - In the GitHub Copilot app, it shows the usage of the plan. The first number that the owner reports is the start number, and the status note keeps it. No worker starts before it. The difference from it is an upper limit, because it counts other work too. It can differ from list prices. Tell the owner that the brake uses this number. Record the date of each number and the date when the billing period starts again. If a new period started since the last number, or a number is lower, the spend between the two numbers is not known. Start no worker until the owner decides which spend counts from here.

These limits help, but they do not replace the brake:

- Copilot CLI has `--max-ai-credits`. It is a [soft limit](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit) for one session, not for a project. The command reference says that it starts again with each user message.
- In Copilot CLI, `/autopilot OBJECTIVE --max-ai-credits NUMBER` caps the spend of [one objective](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), and autopilot pauses at the cap. The documentation does not say that it counts other sessions.
- The app has no limit for one project.
