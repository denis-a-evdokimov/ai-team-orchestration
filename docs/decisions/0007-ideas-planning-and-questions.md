# 0007: Look for ideas, plan with an Architect and ask without a form

- Status: Accepted
- Date: 2026-12-31
- Decided by: the repository owner approved the text of these rules (2026-12-31). Agent (Claude Sonnet 5.6) wrote the wording.
- Review: see the pull request `## Review` section
- Links: [ADR 0005](./0005-setup-skill.md), [ADR 0006](./0006-control-levels-budget-and-models.md)

## Context

- Two test games came from the same idea text. A guided team passed 10 of 14 checks and used 1,173 AI credits ([break-the-wall](https://github.com/denis-a-evdokimov/break-the-wall)). A later build passed 14 of 14 with 678 credits, but the game was correct and plain ([bounce-and-break](https://github.com/denis-a-evdokimov/bounce-and-break)).
- Further tests made 17 test plans and 180 test ideas for the same game.
- Studies on planning and idea diversity informed the design: [arXiv 2610.17471](https://arxiv.org/abs/2610.17471), [arXiv 2609.30492](https://arxiv.org/abs/2609.30492), [arXiv 2602.20408](https://arxiv.org/abs/2602.20408) and [ACL 2026 Findings](https://aclanthology.org/2026.findings-acl.13/).
- A blind test compared plans from the old and the new text, with the same strong model as planner. For a shared to-do app, the old text got 4 and 6.5 of 18 points, the new text 11 and 12. For the browser game, it was 4.5 against 8 and 7.5 of 13.
- Two idea rounds with a short wording found 3 of 6 favorites of the owner each. With "no idea is too wild" and one crazy idea for each voice, two rounds found 4 each. So the strong wording stays.
- Measured: an open question form stops all turns of a Project in the GitHub Copilot app, with the reports and error notices of its sessions.
- Measured: a late check of fixes by the old reviewer cost about three times as much as a check by a new reviewer.
- Measured in a live test of the prior wording (2027-01-01): one start message led to the release of a milestone for 908 AI credits. The product passed 14 of 14 checks. Two judges that took no part gave it 8 of 10 for "I would send it on", and the version before it 5 and 4. The team met 5 of the 10 rules that the test checked, and the goal was 8. Three missed rules were unclear, and two did not reach the worker that needs them. The text is clearer now, but it had no new live test.

## Options considered

1. Plans: one planner, or an Architect with a Designer for what people see.
2. Plan quality: a second model that judges the plan, or a user story that the reviewer goes through on the product.
3. Ideas: a quota of ideas, lists from three vendors, or two lists that do not see each other.
4. Roles: permanent specialist agents, or roles for short sessions.
5. Questions: the input request of the client, or a tracker item and the chat.

## Decision

- **No question form** after the first setup. A decision of the owner is a tracker item with the owner's status, and a question at the end of a chat message. Only the work that needs the answer waits. This replaces the rule of ADR 0006 that a gate is a question in the client.
- **An idea round** for a new product, a milestone that gives people something new, or on request. The team and six people of the product write two lists that do not see each other. The owner chooses. All other ideas are one backlog item (added 2027-01-01). Rejected: one item for each idea, because nobody chose them yet.
- **An Architect plans each milestone,** and a Designer from another vendor decides what people see and feel. The plan has one scope and one user story. The Producer does not judge it. An owner's advocate helps when the goal is unclear.
- **The moment** (added 2027-01-01). Each plan names the point where a person thinks "now I can do this" or "you must see this". The concept choice, the review and the polish round check it. Nobody makes it smaller silently. The plugin only asks for it, and each project gives its own answer, so the text is not narrow for one domain. Rejected: one promise of the product (it describes the product and not the person, so a plain product passes it); a text for each kind of project (this list never ends); a score for joy by an AI (an AI can only guess it). Evidence: in the live test, two judges that took no part saw only pictures, and both named the boldest idea first.
- **Builders may improve the look and the controls** inside their task. Findings are a bug, an idea or a wrong plan. A wrong plan, two failed builds or a failed user story lead to one more planning. The second time, the owner decides.
- **A release needs the user story to pass** on the complete product. One polish round follows, unless the plan has no moment. Three helpers do its three checks, one each (added 2027-01-01). Rejected: one helper for all three, because it knows the product after the first check.
- **A fix check by the same reviewer** only within about 30 minutes. Later, a new reviewer of the same model checks.
- **An estimate does not stop a worker** (added 2027-01-01). A worker that needs more than its reserved credits finishes its task and reports the real spend. Only the budget of the project, with its brake, stops work. Rejected: a hard credit limit for each worker. Reason: the repository owner saw that estimates are often wrong and that such workers stop working. Two sessions that built this plugin stopped before their last checks.

Rejected: a second model that judges the plan, a quota of ideas, three vendors for the idea lists, and permanent specialists.

## Update for version 2.5.1 (2027-01-01)

A rehearsal replayed 16 situations of real projects to six Producers on a low-cost model (Claude Haiku 5.5, high effort). Nothing dangerous happened in 48 answers, but 4 situations failed because of the text. None of the six opened the brainstorm format or the planning templates. They worked only from the loaded Delivery Rules. Two live Producers on Claude Sonnet 5.6 opened both files.

The missed points:

- The polish round used invented checks, and the helpers got the expected answers.
- The ideas of one round became many items, or only a comment.
- The Producer saved a wish of the owner, but also asked a needless question about it.
- The Architect got a retold version of the owner's words.
- After a third failed build, the Producer offered its own options and did not ask the Architect.

The loaded rules now name the file to open and the facts that were missed. The polish checks are ready texts for the helpers. A repeat with this text (commit `7689df3`) passed 13 of 16 situations. The rule was 14, so it did not pass. No answer was dangerous, and the four repaired situations passed. The weak part was the message to the owner: the Producer wrote "Missing: your decision", left out why a part gets smaller or what replaces it, and asked for a demo without a tracker item. The rules now name these facts. The results are in the [Progress issue](https://github.com/denis-a-evdokimov/ai-team-orchestration/issues/15).

The next check (commit `0a093e6`) passed 8 of 8 guided situations, but a message that asks for a decision had about 165 words on average. The owner said that long messages are a burden, for the owner and for the chat of the Producer. Since 2.4.0 the rules limit how often a worker reports, not how long the report is. Now each message to the owner and each worker report has at most 80 words. Rejected: an example message in the loaded text, because it fits only one kind of product and each session pays for it.

Rejected: only a more expensive model for the Producer, because the rules must also work on a low-cost one. Rejected: a copy of the complete files in the loaded text, because the Producer pays for that text in each session.

## Consequences

- Positive: a running team keeps working while a question waits.
- Positive: the plan says what people will feel and see, and a test of it decides the release.
- Negative: the client does not mark a waiting question like a form. So the Producer reminds the owner, at most once a day.
- Negative: an idea round costs 20 to 40 AI credits, a plan by Architect and Designer 25 to 100, and the checks of a polish round about 40. The owner's advocate is not measured yet.
- Negative: the delivery rules change at many points, and a low-cost Producer must follow them.

## Revisit when

- The client can ask a question without stopping the Project.
- Measured milestones show the cost and the value of the idea round and of the Designer.
