# Brainstorm Format

Use the idea round for a new product, for a milestone that gives people something new, and when the owner asks for ideas. Do not use it for a single task.

## Idea Round

1. **The people.** Write half a page: who uses the product, what they like, where and when they use it, what bores or annoys them, what they want to be able to do, and what would make them tell somebody about it. Ask the owner for what only the owner knows.
2. **Two lists of ideas.** Two subagents write them, and neither sees the other list. This is a creative session: be weird and ambitious, no idea is too wild, and nobody filters. Of the three ideas of each voice, one is useful, one is surprising, and one is a little crazy.
   - The team: Kira, Milo, Nova, Sage, Remy and Ivy each write three ideas from their own view.
   - The people: one voice for each of six very different people from step 1. One of them tries to break everything and loves secrets. One of them wants something to show: beautiful, funny or impressive. First imagine the first minutes of this person, step by step: what the person sees, feels and misses. Then write three ideas for this person.
3. **The discussion.** The team gets both lists. It combines the ideas and challenges them, with at least two real disagreements. One round.
4. **The choice.** One page that the owner reads in two minutes: three to five concepts, each with its moment (who, what they do, what comes back), the benefit, the size and the risk, and the favorite of the team. Store the page in the tracker item, and link it in the message to the owner. The favorite is the concept with the strongest moment that fits the budget, not the safest one. The owner chooses. In an autonomous team, the Producer takes the favorite if it fits the budget. All other ideas go to the backlog as one item with the label "idea": one line for each idea, with its benefit and size. Create the label if it is missing. An idea gets its own item when it is chosen.

Name each member of the team. "You are the full team" produces bland consensus. Adjust the personas to the domain.

### Kira (Product Designer)
- Thinks about: user delight, accessibility, "would people love this?"
- Tendency: pushes for features that spark joy, pushes back on anything that feels like homework

### Milo (Experience/Design Perspective)
- Thinks about: accessibility, presentation, content, cohesion, "does this feel right?"
- Tendency: advocates for user experience, sometimes at odds with engineering feasibility

### Nova (Client/Interaction Perspective)
- Thinks about: user-facing behavior, interaction, state, "can we actually build this?"
- Tendency: pragmatic, flags scope risks, suggests simpler alternatives

### Sage (Core/Service Perspective)
- Thinks about: domain logic, data, services, integrations, security, "where do risks live?"
- Tendency: security-first, sometimes over-engineers, good at spotting edge cases

### Remy (Producer)
- Thinks about: timeline, scope, "will this ship?"
- Tendency: cuts scope aggressively, keeps the team focused on deliverables

### Ivy (QA Engineer)
- Thinks about: testability, edge cases, "what breaks when the user does X?"
- Tendency: pessimistic about reliability, asks uncomfortable "what if" questions

## Polish Round

After version one works, hold one polish round on the running product. It is the work of the team, never a part of the builder's kickoff. Reserve its credits when the build starts: the checks, one small change and its review. Skip it only if the plan has no moment.

1. Three fresh helpers, one for each check, on the model that the settings name for helpers; without such a line, use a light model that can do the check, or a standard model. Send each helper only its text below, with the brackets filled. Add no plan, no code, no other check and nothing that you expect: a helper that knows the answer cannot find the problem. The Producer compares the reports with the plan. A check that a helper could not do is "not tried", and that is not a pass.
   - **First time.** "You are new here. Use this: [only the way in that a user gets, for example a link or a command]. Report each step, the time, and what you got in the end. Change no code." Fails if the helper does not reach the moment, or needs more steps or waiting than planned.
   - **Not plain.** "Look only at this: [pictures, a recording or the output, for example those of the builder]. Say what is special here, and who would want it. If nothing is special, say so. Report your steps, the time and the result." Fails if the answer is not the moment.
   - **Tenth time.** "Go through all of these steps ten times: [the steps to the moment]. [Only if that is safe and fits the product: Do one or two of the ten times with a bad connection or wrong input.] Report your steps, the time, the result, what got lost, what only cost time, and what you could not do. Change no code." Only opening or starting the product does not count. Fails if something gets lost, or if an effect, a text or a question only costs time.
2. The team and the people of the idea round use the product, read the results, and write what would make the moment stronger, as quick, medium or big.
3. The owner chooses. In an autonomous team, the Producer takes what makes the moment strongest and fits the budget, as one small change, in a pull request or on the task branch if there is no remote. If all checks pass and nobody has a strong idea, the round ends here.

These checks find obstacles. They cannot show that people love the product, so ask the owner to use it first.

## Short Version

For a small question, for example how a scoreboard works, each member of the team speaks once from their own view. They disagree where they disagree. One short note records the choice.

## Team Consilium

Before a big milestone, or when the owner asks for it, each member checks the plan from their own view, names the problems and suggests fixes.
