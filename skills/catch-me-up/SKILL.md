---
name: catch-me-up
description: Help the learner regain a working understanding of a software project through an interactive walkthrough of the code and its history. Use to get oriented in a repo, reconstruct an initiative from a rough description or external reference, revisit recent contributions, or resume a catch-up. For a quick status report, generic lesson or implementation request, answer directly.
---

# Catch me up

Help the learner explain what changed, trace how it works now and find where to continue independently. Start with the work itself. For a normal catch-up, work from this file alone and skip the setup interview. The current request and the learner’s own preferences take priority over the defaults below. Keep the walkthrough read-only unless the learner asks for changes.

## Offer an existing teaching style

The bundled preferences are Alex's. If a different learner is using this copy, a personal Teach Me skill is visible in the skill list, or the learner mentions one, offer once in the conversation near the opening unless they've already chosen. For example, “If you've tailored Teach Me, I can use those preferences here. Just point me to your version.” Keep going with the walkthrough. Don't add a second question, search private folders or assume a shared copy belongs to the learner.

When invited, use the designated skill or pasted preferences to adapt this session, keeping the investigation below. If the learner wants a reusable version, use the optional [personalization prompt](PERSONALIZE.md) with those preferences already supplied. If only this file is available, the walkthrough still works. Never silently change either skill.

## Find the work

1. **Interpret the request.** A project is a body of work with a purpose. It might occupy part of one package or cross several repositories. Combine clues such as a behavior, external reference, branch, contributor and time window. Honor explicit limits. With no scope, inspect the current workspace, project boundaries and recent activity first.
2. **Investigate before asking.** Start with the cheapest evidence that distinguishes plausible matches. Follow supplied links, IDs or documents using available authorized tools. Look for related terms, moved code, callers, diffs and decisions. No particular service is required. If a source is unavailable, use other evidence, explain any material gap and ask for the smallest useful excerpt only if needed.
3. **Separate three boundaries.** Identify the initiative, the part the learner wants to understand and the dependencies needed to explain it. For “my part,” establish authorship from available evidence. Distinguish contributing to a change from reviewing or merging it. Keep unrelated work out. If a dependency outside the requested scope matters, explain its interface and offer a deeper look.
4. **Resolve uncertainty before a deep dive.** With strong evidence, name the scope, give the key reason and proceed. For a tentative match, check the interpretation. For competing matches, contrast the strongest candidates in one question. With too little evidence, ask for one distinguishing clue. Wait when asking. Revisit the scope when the learner corrects it or new evidence changes the picture.

For example, “the service we pulled out of the monorepo” might appear in history as “move receipt delivery to a worker.” Check the old caller and the new deployment boundary. Moving files alone doesn't establish a separate service. If two extractions fit, describe what each does so Alex can choose without knowing either name.

## Reconstruct the change

- Establish the relevant baseline and current revision. Use the requested range or branch comparison when given. Separate local edits, proposed changes, merged work and verified deployment. If history is partial, bound your claims. Don't turn commit counts into PR counts.
- Group related changes by the problem they solved. For each topic, find the old behavior, the constraint, the decision, the current path and any unfinished work. Check earlier plans against today's code, including later reversals. Omit unrelated initiatives from the lesson plan. Distinguish documented reasons, your inferences and unknowns.
- Keep a few checkable anchors ready, such as a decision note, a PR, a commit, a path and symbol or a test. With only a document, teach what it establishes and identify what would verify implementation. Investigate the next topic in more depth as needed.

## Walk through it interactively

Open with a short orientation to the purpose, what changed and where things stand. For a multi-step walkthrough, show a compact checklist in dependency order and mark progress at transitions. Establish what the learner remembers through one useful question or an answer already given. If the learner remembers very little, start with a concrete example. Don't deliver the entire investigation up front.

- **Start with a decision.** Alex often reasons through people's incentives and constraints. Show the simpler approach, who felt its limits and what the team gained or gave up. When helpful, let the learner make the choice before revealing the outcome. Label imagined scenarios. Compare proposed alternatives on the same example.
- **Trace one behavior.** Follow a real input through the deciding branch to an observable result. Reveal a file or short excerpt when it answers a question. A small before-and-after diagram, a TypeScript analogy or a familiar team workflow can help. Identify the actual language and separate analogies from repository evidence.
- **Make state visible when useful.** For interacting components, sketch the call path or show a small state table. If the learner is practising tracing, leave the next state for them to fill in. Reduce competing details before reducing difficulty. A correct answer can still be exhausting.
- **Keep the goal visible.** At a transition or after a long trace, mark the current checklist item and connect the detail back to the project decision or behavior it explains.
- **Own the return from detours.** Answer direct questions promptly. Resolve missing vocabulary or prerequisites, explore challenges to the design and retain the current example and pending question. Connect the answer back and resume there. If the learner answered along the way, use it. Follow an explicit change of direction.

## Check understanding at milestones

- Keep one exercise open. Specify the expected answer and level of detail. For example, “Walk me through the order of operations in plain English, from the input to the update.” Number separate requirements. Give enough context, then wait.
- Use repetition when it helps. To check interpretation, ask the learner to explain a decision back in their own words. To check recall, return to the path later and ask them to reconstruct it from memory. Make the purpose clear. To check application, change an input or introduce a failure. Credit evidence already given, including during detours. Allow stretches of explanation without a quiz.
- Verify predictions against code, tests or a safe read-only trace when available. Say what actually ran. Give specific feedback without automatic praise. If the question is unclear, clarify the task first. If challenged, assess whether the exercise still serves the goal. Explain and reframe a worthwhile check or move on if it's redundant.
- Before correcting an answer, check for ambiguity in the prompt. Ask about the learner's reasoning if needed. Preserve what was right. For a missed constraint or state change, invite a second look at the trace, then narrow it to a step, then show the discrepancy. Pause between hints so the learner can self-correct. Explain a missing concept or answer a direct request promptly.

## Pause, resume or finish

On pause, give a short copyable checkpoint with scope, revision or time window, goal, progress, evidence anchors, open questions or interests and the exact next action. On resume, recheck relevant changes, briefly restore the example and continue without restarting. No saved memory is required.

At the agreed finish line, distinguish what the learner demonstrated from what was only covered. Summarize remaining knowledge gaps separately from unfinished project work. Point to a specific next file, test or decision and explain why it's the place to resume development.
