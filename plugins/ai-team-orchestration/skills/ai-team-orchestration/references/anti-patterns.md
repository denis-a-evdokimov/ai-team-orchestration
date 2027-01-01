# Anti-Patterns

| Avoid | Prefer | Why |
|---|---|---|
| One agent owns planning, implementation, testing, and approval | Keep Producer, Dev, and optional QA responsibilities distinct | Independent perspectives reduce blind spots without requiring ceremony for every change. |
| Hardcoded tool or model allowlists | Inherit the developer's enabled tools and selected model | Extensions and MCP tools remain available without plugin updates. |
| A mandatory process for every change | Scale planning, review, and QA to risk | Small changes stay fast; high-impact changes receive more scrutiny. |
| Universal Git command recipes | Follow repository contribution and branch policy | Projects use different remotes, protections, and merge strategies. |
| Rewriting shared history or discarding unknown work | Preserve work and coordinate destructive actions | Parallel sessions and contributors may depend on existing state. |
| Large plans that duplicate project documentation | Record only outcomes, constraints, decisions, and next actions | Concise context is easier to maintain and recover. |
| Bugs and decisions kept only in chat | Record them where the project's planning and tracking section says | Future sessions can discover them. |
| Progress notes and handovers in repository files that parallel sessions share | One status note where the planning and tracking section says; handovers in pull requests | A file on one branch is stale on the others, and edits conflict. |
| A long coordinator chat as project memory | The status note and the tracker; one session for each task, and a new coordinator session when the old one answers from outdated context | A long chat costs more on each turn, and compaction loses detail. |
| A green test list as a demo | One real use of the finished change, or one real input with the output before and after | Tests show that the code works, not that the change is good to use. |
| A third and fourth fix by the same builder | A stronger model with the specification, the diff and the failures | Repeated fixes cost more than one change of model. |
| Progress messages, polling, and scheduled check-ins | One report from each worker: done or blocked | Each message costs a turn and interrupts the owner. |
| QA fixes application source | QA reports behavior; Dev implements fixes | Separation preserves independent verification. |
| A subagent without a named model and effort | Name both each time | It takes over those of the chat that starts it. One question to an expert cost 218 credits instead of about 25. |
| A hard credit limit for one worker | Give the expected cost; only the budget of the project stops work | Estimates are often wrong. Two sessions that built this plugin stopped before their last checks. |
| Treating every automated suggestion as a requirement | Assess relevance, confidence, scope, and practical risk | Review should improve the product, not expand scope without limit. |

## Role responsibilities (Do / Don't)

- Producer
  - Do: Clarify outcome, constraints, acceptance criteria, and explicit exclusions; coordinate reviewers and merge policy.
  - Don't: Implement or ship code changes that should be reviewed by Dev.

- Dev
  - Do: Implement the smallest complete solution, run listed verification, include tests, and prepare the PR with verification steps.
  - Don't: Merge without required checks, failing tests, or without documenting risks and decisions.

- QA (optional)
  - Do: Independently verify behavior, file reproducible issues, and confirm fixes after Dev applies them.
  - Don't: Modify application source as a shortcut for failing verification — report and hand back to Dev.

## Decision logging guidance

- Record each decision in its pull request. Record a significant decision where the project's planning and tracking section says, with: title, date, owner, decision summary (1 line), rationale, and link to related PR/issue.
- Keep entries short and searchable; record the next action when a decision defers work.
