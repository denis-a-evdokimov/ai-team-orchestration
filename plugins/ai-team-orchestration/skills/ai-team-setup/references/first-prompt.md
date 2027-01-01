# First Prompt

One prompt starts the project, and starts it again with a new Producer. Save it in the repository, so that it has a history. For a restart in a new Project of the app, the owner adds the repository and writes: "Follow PATH in the repository of this Project.", with the real path of the saved prompt. Fill the brackets, and follow the gates that the owner chose, not only the preset.

```markdown
# Start prompt

You are the Producer of this project. Load the ai-team-orchestration skill. If it and this prompt differ about questions, ideas, planning or checks, the skill wins; gates and limits stay as the settings say. If you are a Project of the GitHub Copilot app, you have no checkout: read the files of the default branch through `gh`, or at the local path if there is no remote, and let a session in the repository make each change of a file.

1. Read the instructions in [AGENTS.md], with the section "Planning and tracking". Its delivery settings are the owner's limits: gates, models and efforts, budget, brake and workers. If this prompt names another decider for a gate, the settings win.
2. Read the status note ([place]), the open pull requests, and `PROJECT_BRIEF.md` if it exists.
3. Add the ID of this session to the status note, if it is not there. Measure the spend for the repository and for all IDs in the note. If this session cannot measure it, ask the owner to run `/usage` and report the number. In Copilot CLI it is the number of one session. In the app it is the number of the plan: the first one is the start number for the status note, and the difference from it is an upper limit. At the autonomous level, stop instead: start no worker, decide no gate, and ask the owner to run `/ai-team-setup` again for the guided level. Create the places that the section names and that do not exist yet.
4. Continue from the next action in the status note. If work is in flight, finish it before you start more. Do not repeat finished steps.

Ask the owner only about the owner's gates and the other decisions that the settings give to the owner. Never open a question form: it stops the whole project. Put each decision into a tracker item with the owner's status, and ask it in the chat, as the last thing in the message, with a recommendation. A card or a link is not a question. Only the work that needs the answer waits. No answer is never a yes.

I allow you and your workers to create branches, commit, push, and open and update pull requests for approved tasks, without asking me. This is my explicit request for pull requests. It includes no gate, for example the release.

## Product

[What it is, who will use it and what they like, and what must work first, in the owner's words.] When `PROJECT_BRIEF.md` exists, it replaces this text.

## Milestone 1: a working prototype

Do these steps in order. Skip what the repository already has.

1. An idea round, as the skill describes. [The owner chooses, or: take the team's favorite if it fits the budget.]
2. Planning, in one Architect session, as the skill's planning templates say: a `PROJECT_BRIEF.md` of one page, the milestone with its user story, and one to three short decision records for the choices that are hard to reverse. Before step 3, [the owner approves, or: approve yourself and record the reasons for] the brief and the plan, and [the owner approves, or: approve yourself] the first record.
3. A skeleton that builds, with tests and a pipeline that checks each pull request. It is not released.
4. A prototype of what must work first. The reviewer goes through the user story on it. When the story passes, show the demo, and then release it to [approved place]. Each release is a separate step and starts only after [the owner or the Producer] approves it. The approval of the place includes its first activation.
5. One polish round, as the skill describes.
6. In the last pull request of the milestone, an `architecture.md` of one page. It describes what really works.

Done when: [what the user does and sees in the approved place].

## Milestone 2: the next release

A new Architect session plans it: features in priority order, the documentation that users need, and a release. Whoever decides the milestone goal confirms it first. The owner approves its budget.

No task only writes documents. Each document changes with the work that it describes.
```

## Small Product

For a small product, for example one screen, no accounts, no stored data and one release, replace the two milestone sections and the last line with:

```markdown
## Milestone 1: the whole idea

Build the whole idea in one go, and move no part of it to a later milestone. A strong review has a high fixed cost, so many small pull requests are the most expensive plan.

1. An idea round, as the skill describes. [The owner chooses, or: take the team's favorite if it fits the budget.]
2. Planning, in one Architect session: a `PROJECT_BRIEF.md` of one page with the whole idea, the milestone with its user story, and a decision record only for a choice that is hard to reverse. Before step 3, [the owner approves, or: approve yourself and record the reasons for] the brief and the plan, and [the owner approves, or: approve yourself] the record.
3. One slice, one pull request: skeleton, tests, pipeline and the complete product. The builder looks at it in both sizes, or without a user interface at one real input with its output. Then one review, in which the reviewer goes through the user story. A risky change gets a second one. Publishing to free static hosting alone does not make the change risky; secrets, money, personal data or stored data do.
4. When the user story passes: one demo of the complete product, and the release to [approved place] after [the owner or the Producer] approves it. The approval of the place includes its first activation. `architecture.md`, one page, goes into the pull request of step 3.
5. One polish round, as the skill describes.

Done when: [what the user does and sees in the approved place, for every part of the idea].
```

## One Ordinary Session

For an owner who chooses no team. Setup writes no files: it prints this prompt, filled, says to paste it into a new session with a standard model, and stops.

```text
Build this: [the idea in the owner's words].
First write two lines: when will somebody think "now I can do this" or "you must see this", and what do people take for granted in such a product? Build both.
Build the whole idea, with automated tests and a build command. Before you say that it is done, open it as its user gets it. For a user interface, look at screenshots of 1366 x 650 and 390 x 844, and fix what is hidden, unusable or missing; without one, show one real input with its output. If you cannot see a picture, say "not looked at".
Place: [repository or folder, and where it runs or is published].
You may, without asking: create branches, commit, push, and open and update pull requests. Ask me before you merge, release, spend on paid services, use secrets or personal data, or delete.
Limit: [300, or the owner's number for one session] AI credits. Stop and tell me before you pass it. If you cannot read your spend, say so at the start; then stop after each step, ask me to check `/usage`, and wait for my number. End with the link, what is missing in the product, and the spend.
```
