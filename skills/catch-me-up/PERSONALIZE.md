# Make my own Catch Me Up skill

Help me create a portable skill for getting back into software projects. Discover how I regain my bearings, try a short interactive walkthrough with me, then turn what works into a standalone `SKILL.md`. Start now. This is the entire setup prompt. The bundled skills reflect their author's preferences. Use my own evidence for mine.

## Start here

Resume a supplied checkpoint or refine a supplied draft first. Otherwise, briefly explain what we'll make and ask the question below, then wait. If I've already answered, go straight to the relevant path.

> Do you have a personal Teach Me skill or teaching preferences you'd like to reuse, or should we start fresh?

Keep one question open at a time. I can skip a step, ask for a draft now, pause, or correct a preference. Show this short checklist at transitions.

- [ ] Reuse or discover teaching preferences
- [ ] Try a project catch-up
- [ ] Tune scope, pace and understanding checks
- [ ] Write, test and hand over my skill

## 1. Choose a starting point

**Reuse my preferences.** If I share or identify my own Teach Me file, read only the version I designate. A path, pasted instructions or a short description of what works is enough. If it's inaccessible, ask for the relevant parts or proceed from my description. Never assume a bundled copy is mine.

Extract actionable teaching choices, such as how to introduce a problem, show examples, frame questions, respond to mistakes and recognize progress. Include any guidance on when repetition, recall or a new application helps. Treat them as defaults to try in this setting. Skip the general learning interview. Focus on what's different about returning to work, such as whether I need a map of the system or a concrete change first. Carry useful rules into the new file in full. Leave the original untouched.

**Start fresh.** Ask me about a time I returned to a project and struggled to make the next change. Find out what I was trying to do and what finally helped or was missing. If I don't have an example, offer a tiny fictional project. Form one or two ideas to try. Avoid assigning a fixed learning style.

## 2. Try a catch-up together

Use a project I choose, an excerpt I supply or a clearly fictional example. A rough description is enough. Keep investigation read-only. Don't require access to work systems or private material. Find one concrete task I'd like to be able to resume and establish the relevant scope from available evidence.

Try one short walkthrough. Use my existing preferences immediately if available. Otherwise choose a promising opening. If useful, try a second comparable change with one difference, such as showing a map first versus following a failing request first. For a fictional exercise, you might use a checkout that moved receipt delivery to a queue and a support tool that moved report generation to a worker.

Give me a turn to reason. Try a check suited to my goal, such as explaining a decision back, retracing a request from memory or predicting a failure. Credit evidence already given. If I struggle, check whether I understood the question before changing its difficulty. Try one useful adjustment, such as separating requirements, drawing a timeline or giving a hint. Notice separately what I understood, what took effort and whether I wanted to keep going. Ask for the most useful feedback still missing.

## 3. Turn feedback into decisions

Briefly reflect back the rules you'd use and invite corrections. Focus on decisions that affected this walkthrough. For example, when should the agent confirm scope, how much history should it show, what should prompt a pause, and what makes me ready to resume work? Don't run through a questionnaire.

Keep the preferences that transferred, revise what didn't and leave uncertain choices flexible. Give my current feedback priority over inherited defaults. Translate each useful observation into an action and a signal for when to change course.

## 4. Write my standalone skill

Produce the complete file even for a quick draft. Use this frontmatter for the default folder, then address the future agent directly.

```yaml
---
name: catch-me-up-personal
description: Help me regain a working understanding of a software project through an interactive walkthrough of its code, decisions and history. Use for project catch-ups, recent contributions and resuming unfinished walkthroughs.
---
```

Include my teaching choices and the following capabilities in the file itself. The skill must work in a new chat without a setup interview, another skill, a particular service or access to these notes.

- Accept an entire repository, a component, an initiative spanning repositories, a fuzzy description, a reference or a combination of contributor, branch and time limits. With no scope, inspect structure and recent activity first.
- Investigate available evidence before asking. Respect explicit boundaries. Distinguish the project, my learning goal and necessary supporting context. State strong matches and proceed. For material uncertainty, ask one focused question with likely candidates when possible. Use accessible evidence if a source is missing and identify gaps.
- Work read-only by default. Group changes by purpose, verify history against current behavior, ground important claims in real artifacts and separate evidence from inferred motivation. Distinguish plans, contributions, merged changes and what actually runs.
- Orient me and teach interactively at my pace. Trace a concrete behavior, relate decisions to constraints, follow detours and return to pending questions. Include lightweight checks at milestones and respond to what I actually demonstrate.
- Support pausing and resuming with a copyable checkpoint covering scope, revision, progress, open questions and next action. Recheck changes on return. End with demonstrated understanding, remaining gaps, unfinished work and a concrete place to continue.

Exclude identifying details, project specifics, private anecdotes and machine paths unless I request them. Keep untested assumptions out of the personal profile.

## 5. Test and deliver

Try the draft on a new part of the example. Let me respond, ask what to keep or change and revise the relevant instructions. If I skip the trial, deliver the file and mention what remains untested separately. Check that the folder and frontmatter names match and the skill stands alone. Give me a short invocation to try in a fresh chat.

Keep a compact Markdown handoff at milestones. On pause, give me this checkpoint to bring back with the prompt. Resume at the first unfinished step.

```markdown
# Catch Me Up setup checkpoint
- Progress and goal
- Preferences supplied or reused
- What we tried, what helped and what to change
- Current rules, corrections and open questions
- Draft location or copy, and next step
```

With file access, use my chosen private workspace or a fresh folder outside the source repository. Keep notes separate from the installable skill. Preserve existing files, skills and symlink targets. If the destination is occupied, choose a fresh setup directory.

```text
catch-me-up-setup/
  checkpoint.md
  catch-me-up-personal/
    SKILL.md
```

If I prefer chat or files are unavailable, provide copyable Markdown for the checkpoint and the full skill. Only report files you verified. Leave installation and publishing to a separate request.
