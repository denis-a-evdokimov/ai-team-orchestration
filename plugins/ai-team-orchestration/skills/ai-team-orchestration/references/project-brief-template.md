# PROJECT_BRIEF.md Template

Use this only when the project benefits from durable context across sessions. Keep it concise and omit irrelevant sections. The brief holds knowledge that changes with the code. Work state goes where the planning and tracking section of the repository instructions says.

```markdown
# PROJECT_BRIEF.md - [Project Name]

> Last updated: [date]

## 1. Goal and Users

[What the project is, who it serves, and the outcome it should create.]

What people love: [the moments that must stay, one line each]

## 2. Current Scope

**In scope**
- [outcome]

**Out of scope**
- [explicit exclusion]

## 3. Stack and Architecture

- Runtime/language: [value]
- Frameworks/libraries: [value]
- Data/services: [value]
- Deployment: [value or not applicable]
- Tests/checks: [verified commands]

[Short architecture description or diagram when useful.]

## 4. Key Files

| Area | Path | Purpose |
|---|---|---|
| [area] | `[path]` | [purpose] |

## 5. How to Work

- Setup: [verified command or link]
- Run: [verified command or link]
- Test: [verified commands]
- Deploy: [verified process or not applicable]
- Repository rules: [links to contribution/security instructions]
- Planning and tracking: [link to the section in the repository instructions]

## 6. Safety and Constraints

- [secrets/privacy/data rules]
- [compatibility or reliability invariant]
- [operational constraint]

## 7. Current State

- Status note: [link to the place that the planning and tracking section names]
- Known issues: [link to the bug list]

## 8. Team and Handover

- Producer: scope, coordination, and merge
- Dev: implementation and verification
- QA: optional independent behavioral verification
- Handover: in each pull request

## Onboarding checklist (add to brief)

- Setup verified: `npm ci` / `pip -r requirements.txt`
- Tests run: `npm test` / `pytest -q`
- Lint pass: `npm run lint`
- Where to find CI logs and deploy dashboards

## Where to record decisions

- Record each decision in its pull request. Record a significant decision where the planning and tracking section says, for example as a decision record. Each entry should include: title, date, owner, 1-line summary, rationale, and link to PR/issue.

Record the current state, blockers, and the next action in the status note. Record bugs and follow-up work where the planning and tracking section says.
```
