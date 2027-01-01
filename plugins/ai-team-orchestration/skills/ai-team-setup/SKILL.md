---
name: ai-team-setup
description: 'Set up a repository for the AI team, or change its settings: control level, budget, models and effort, parallel workers, and where to track progress. Writes the delivery settings, a status note and the first prompt after one approval. Use when the user asks to set up or configure the AI team, or to change its budget, models or control level.'
---

# AI Team Setup

Run this once for a repository, and again to change the settings. The result is a project that a Producer can start, continue and stop within limits that the owner approved.

You can run it in a new Project of the GitHub Copilot app (recommended there), in a session of the repository, or in Copilot CLI. Text after the command is the owner's idea. It answers question 1, or a part of it.

Setup writes only the settings, the status note and the first prompt. It does not:

- start workers or reviewers, or schedule work. The one setup session of a Project is not a worker. The owner's approval is the review of the setup files;
- create cloud resources or change repository settings;
- write a brief, an architecture document or decision records;
- invent a model name, a price or a measured number.

## In a Project of the App

A Project coordinates sessions and has no checkout. After the setup, the same Project becomes the Producer. These rules change the steps below:

- **Look:** read the repository through `gh`, and through its local path if the app gives one. Never write to that path. If the Project has no repository, or more than one, ask in question 1 which one to use.
- **Write:** the approval also names one setup session with the title "AI team setup", its branch and its workspace. After the approval, create the status note yourself if it is an issue. Then start the session in the repository. Give it the exact approved files, the branch and this limit: write only these files, commit, push if there is a remote, open the pull request if the approval names one, and report once. It is a part of the setup, not a worker. Give it the builder's model and effort.
- **Empty repository:** without a commit, a new worktree has no base. Use the current checkout for this one session, and say so in the approval.
- **Test:** read the files on GitHub, or at the local path if there is no remote, and compare them with the approved text.
- **Change of settings:** write only what the diff of the change names. Do not create or edit the status note for it.
- **Spend:** the usage data has no repository for a Project. Write the ID of this Project session into the status note and into the query of the settings.
- **Start:** the approval of the files does not start the work. Wait until the owner says "start".

## 1. Look

Read first, and ask nothing yet. Use read-only commands.

- Code, languages, and the commands for build, test and run.
- Continuous integration, deployment, visibility and the default branch.
- Instruction files, and the tracker in use.
- Merge rules: for a GitHub repository, run `gh api repos/OWNER/REPO/rules/branches/BRANCH`, and `gh api repos/OWNER/REPO/branches/BRANCH --jq .protected` for classic protection. HTTP 403 with the text "Upgrade to GitHub Pro or make this repository public" means that the plan has no merge rules. Any other error means "not known", not "no rules".
- Questions, for a first setup: check if your client has an input request tool. If not, ask in the chat.
- Models and efforts: read them from your own tool list, for example from the model values of the tool that starts subagents. If it shows none, the list is not visible.
- Spend: run the check in [Measure the spend](./references/spending-plan.md#measure-the-spend) now, because the control level depends on it.
- Skills: list the skills of your client that are not from this plugin and that fit a job of the team: planning, design, review, tests, records or release.

If the repository has code but no instructions, stop. Ask the user to run the built-in `/init` first. Do not write those instructions yourself.

If the settings exist already, this is a change: ask in the chat; a form stops a running team. Show the current values, ask only about the ones that the user wants to change, and keep the others. The diff has only the lines that change, and lines that your look proves wrong, for example the merge rules. Ask question 6. If a gate changes, the diff also has the lines of the first prompt that name its decider. If the first prompt comes from an older version, the diff also updates it. Do not rewrite the rest of the first prompt or the status note, and skip step 5: say only when the change takes effect. Keep the start time of a running budget too: a new one deletes the measured spend, so set it only for a new milestone budget that the owner approves.

## 2. Ask

Ask at most six questions. In a first setup, use the client's input request: no team runs yet. Ask questions 1 to 5 in one batch, each with its default. If you do not know the product yet, ask question 1 alone first. Skip a question that the user or the repository already answered.

1. **Product.** What do you build, who will use it and what do they like, and what must work first? Default: your guess from the README, the name or the code. Without a clue, recommend one small result that a person can try in one sitting. If there is no repository: public or private? Default: private. Say that merge rules and free hosting can need a public repository or a paid plan.
2. **Control.** One ordinary session, guided team or autonomous team? Offer all three. For a small product, for example one screen, no accounts, no stored data and one release, recommend one ordinary session and say: "In a test, one ordinary session built a small browser game for 130 AI credits and passed 14 of 14 checks; a guided team spent 1,173 and passed 10." Otherwise, recommend the guided team. A team pays off with several features, reviews and releases over time, or work that must continue without one long chat. If an agent cannot measure the spend, offer no autonomous team, and say why. Explain the two team levels with the [control levels](./references/settings-template.md#control-levels).
3. **Budget.** What may the first milestone cost, in AI credits? One credit is USD 0.01. Propose 1,500 for a small product and 5,000 for one with stored data or accounts. For a larger one, split it into milestones and propose a number for the first. "I don't know" gets the same proposal.
4. **Place.** Where will it run, may it use paid services, and where do heavy checks run: on GitHub or on this PC? Default: local or free static hosting, no paid services, GitHub.
5. **Tracking.** Where do tasks and status live? Default: what the repository already uses, else GitHub issues with one pinned status issue for a GitHub repository, and files in `docs/` for others. If the model list is not visible, do not ask this question. Propose the default in the diff, and ask instead: which models does your model picker show, with the vendor and the category (Powerful, Versatile or Lightweight) of each? Recommend at least one strong and one standard model, from two vendors.
6. **Approval.** Ask this in step 3, with the spending plan and the files. Recommend an answer: approve, or change a value that you name. Ask nothing else with it, and nothing after it.

**If the owner chooses one ordinary session,** write no files and start no session. Fill the [ordinary session prompt](./references/first-prompt.md#one-ordinary-session), print it, and stop.

## 3. Show and Write

1. Make the spending plan from the [budget and model rules](./references/spending-plan.md).
2. Fill the [settings template](./references/settings-template.md) and the [first prompt](./references/first-prompt.md).
3. Show the spending plan and one diff of all files, and ask question 6: do you approve? State what the approval covers: these files, the status note, their branch, a new repository if none exists, the standing permission for branches, commits, pushes and pull requests (no gate), the approved place with its first activation, the reviewers per round, and which skill of the owner does which job. He can remove one. For a public repository, say that everyone can read the settings, the budget and the status note. Write nothing before the approval.
4. After the approval, take the current UTC time as the start of a new budget, and write:
   - the settings into the active instruction file. Use the file that the repository already has. Without one, use `AGENTS.md`. Keep all existing content. If an existing rule conflicts with a setting, show the conflict in the diff and let the owner choose;
   - the status note, in the place that the owner chose;
   - the first prompt, in `docs/start-prompt.md` or the documentation folder of the project.
5. Commit the files. In a new, empty repository, commit to the default branch. In other repositories, use a branch and a pull request that the owner merges. Without a remote, there are no pull requests: recommend a GitHub repository, because the handovers and the reviews need them. If the owner declines, commit to the branch that the approval names, and name the places for handovers, decisions and reviews in the settings. New sessions see the files only after they are on the default branch.

Refuse the autonomous level if an agent cannot measure the spend: no brake could stop the work while the owner is away. Propose the guided level in question 6, where the owner reports the numbers of `/usage`, which are [different in the CLI and the app](./references/spending-plan.md#measure-the-spend). Work then waits when he is away.

## 4. Test

- **Spend:** the check must return a number above zero for this session alone, and the query of the settings must run without an error. Record the route, or how the owner reports `/usage`.
- **Questions:** the team asks in the tracker and the chat, so the owner gets no signal when a question waits. For Copilot CLI, `/remote on` brings a session to the phone.
- **Files:** read each written file again. No placeholder stays.

Report a failed test, and correct the settings that depend on it.

## 5. Hand Over

Say how the work starts. In a Project, do not print the first prompt. Else print it in full, with the path of its file.

- **This Project:** tell the owner in one numbered list: merge the setup pull request, if there is one; select the Producer's model and effort for this Project, if they differ from the settings; then write "start". Add the sentence for a restart in a new Project, with the real path: "Follow PATH in the repository of this Project." After "start", check that the files are on the default branch, read the first prompt there, and follow it.
- **GitHub Copilot app, after a repository session:** create a new Project with this repository. Select the Producer's model and effort from the settings, and paste the prompt.
- **Copilot CLI:** in the repository folder, run `copilot --agent ai-team-orchestration:ai-team-producer --model NAME --effort LEVEL` with the values from the settings, and paste the prompt. If you know only the name that a model picker shows, tell the user to select the model with `/model` instead of `--model`.

Also recommend one account limit that setup cannot set: an [AI credits budget](https://docs.github.com/en/billing/how-tos/set-up-budgets) of USD 0 with **Stop usage when budget limit is reached**. It blocks spending beyond the plan for the whole account.
