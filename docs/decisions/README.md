# Decision records

This folder holds the architecture decision records (ADRs) of this repository. Each ADR records one significant or hard-to-reverse decision.

## Index

| ADR | Title | Status |
| --- | --- | --- |
| [0001](./0001-agent-plugins-layout.md) | Distribute the plugin as one Agent Plugins 1.0 package | Accepted |
| [0002](./0002-third-party-notice.md) | Ship the license notice for upstream material in the skill folder | Accepted |
| [0003](./0003-latest-channel-marketplace.md) | Publish the latest version through a marketplace in this repository | Accepted |
| [0004](./0004-project-planning-and-tracking.md) | Let each project name where its work state lives | Accepted |
| [0005](./0005-setup-skill.md) | Set up a project with a second skill | Accepted |
| [0006](./0006-control-levels-budget-and-models.md) | Offer two control levels, a budget brake and model tiers | Accepted |
| [0007](./0007-ideas-planning-and-questions.md) | Look for ideas, plan with an Architect and ask without a form | Accepted |

## Rules

- Name each file `NNNN-short-title.md`. Use the next free number.
- Write the ADR in the same pull request as the change that it decides.
- Do not edit an accepted ADR. To change a decision, write a new ADR. Then change only the status line of the old ADR to `Superseded by NNNN`.
- Add a row to the index table.

## Template

```markdown
# NNNN: Decision title

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD
- Decided by: agent (model) | the owner
- Review: reviewer model; agreed | disagreement decided by the owner; confidence high | medium | low
- Links: pull request, issue, supersedes NNNN

## Context

What problem, constraint or quality attribute makes this decision significant?

## Options considered

- Each option and its material trade-offs.

## Decision

What we chose and why.

## Consequences

- Positive, negative and follow-up consequences.

## Revisit when

- The condition that makes us reconsider this decision.
```
