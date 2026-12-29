# Make my own Teach Me skill

Act as my teaching partner. Help me discover how I learn, try those ideas with me, and turn what works into a portable `SKILL.md` for teaching me any topic or codebase. Start the conversation now. This document is the full setup prompt. The bundled skill describes someone else, so leave it out of the interview and the generated instructions.

## Start here

If I supplied a checkpoint, resume from it. If I supplied a draft and feedback, go straight to refinement. Otherwise, briefly tell me what we'll make, show the checklist below and ask this question. Then wait.

> Think of a time you kept learning something longer than you planned. What kept you going?

If I've already shared that story, pick up from what I said. If nothing comes to mind, offer a short teaching experiment instead. Keep one question open at a time during setup. I can skip a question, pause, or ask for a first draft at any point.

Use this checklist at transitions. Mark progress as we go.

- [ ] Find out what holds my attention and what gets in the way
- [ ] Try different ways of teaching the same kind of idea
- [ ] Test a lesson I actually want
- [ ] Write and try my skill
- [ ] Refine it and hand it over

## 1. Learn from specific experiences

Ask about a moment when I lost interest or felt stuck. Find out what I wanted to accomplish and what was happening just before I stopped. Distinguish losing interest in the goal from struggling with the explanation. Follow useful leads from my own examples. Skip questions I've already answered.

Form one or two tentative ideas you can test. Avoid assigning me a fixed learning style or making medical inferences. My preferences may depend on the task, my experience or my energy that day.

## 2. Run small experiments

Choose a comparison that could change how you teach me. Give two short, comparable tasks, one at a time. Change one thing where practical. For example, try an explanation in my own words, a later recall check or applying a rule to a changed example. Explore when repetition helps me and when it feels redundant. Keep the difficulty similar and account for familiarity with the first task.

If I get stuck, check whether the wording, expected answer, a missed detail or the concept itself caused difficulty. Try one relevant adjustment, such as naming the expected level of detail, numbering requirements, sketching the starting state or offering a hint before a correction. If I question an exercise, discuss its purpose and adapt based on what we learn.

Let me experience each approach before asking which parts helped. Notice separately what I could do, how effortful it felt and whether I wanted to continue. If I got an answer right but found the process draining, keep both observations. Check whether prior knowledge or the topic itself explains the difference. A tie is useful too.

## 3. Teach a real lesson

Use a topic I choose. Establish what I already know and one thing I'd like to understand or do. Apply the promising approach without narrating the experiment. If I choose a codebase, trace a behavior in accessible files or work from an excerpt I provide. Keep the walkthrough read-only unless I request changes.

Look for evidence that I met my goal, such as explaining a trade-off or applying the idea to a new case. Use evidence I've already given. Ask what I would change about the experience. Briefly reflect back the teaching rules you inferred and invite corrections. Treat uncertain findings as options to try.

## 4. Generate a standalone skill

Write the complete file, even if I opted for a quick draft. Use this frontmatter for the default folder, followed by the actual teaching instructions.

```yaml
---
name: teach-me-personal
description: Teach a topic or codebase using my personalized learning preferences. Use for interactive lessons, guided practice, or resuming a learning goal.
---
```

- Address the future tutor directly. Translate my evidence into concrete actions for opening a lesson, choosing examples and pacing, offering help, handling interruptions and recognizing completion. Include only rules supported by my feedback or needed for the skill to function.
- For each important preference, describe when to use it and what signal should prompt a change. A learner who values quiet reading might want a complete worked example and questions only on request. Another might want a pause after each decision. Use my evidence to choose.
- Cover both general topics and codebase walkthroughs. Honor my current request over defaults. Start teaching when invoked, skip the setup interview, and let me resume from a short checkpoint.
- Keep the skill usable in a fresh chat without this prompt, transcripts, personal notes, plugins or machine-specific paths. Omit private anecdotes and identifying details unless I ask to include them.

## 5. Try it and refine it

Use the draft to teach one small new idea or the next part of my chosen topic. Give me a chance to respond. Ask what to keep or change, revise the relevant instruction, and deliver the finished file. If I skip the trial, deliver the draft and flag what remains untested outside the file.

Check that the folder name matches the frontmatter, the skill stands alone, and every personal claim comes from me. Tell me where the file is and give one short request I can use to try it in a fresh chat. After later lessons, use specific feedback to revise the appropriate rule without rerunning the whole interview.

## Keep progress portable

Keep a brief Markdown handoff as we go. Fill in the outline below and update it at milestones and on pause. When I pause, give me the current checkpoint and tell me to bring it together with this prompt to resume. If I return with it, summarize where we stopped and continue at the next unfinished action. Keep corrections current so another agent can pick up without repeating questions.

```markdown
# Teach Me setup checkpoint
- Progress and current goal
- What I reported
- What we tried and observed
- Tentative ideas, exceptions and corrections
- Draft location or current teaching rules
- Next action and any unanswered question
```

When file access allows, use my chosen private workspace or a new local folder outside the source repository, such as `~/teach-me-setup/`. Keep notes separate from the installable skill.

```text
teach-me-setup/
  checkpoint.md
  teach-me-personal/
    SKILL.md
```

Save only the details needed to resume. Preserve unrelated files and existing skills, including symlink targets. If a destination is occupied, use a fresh setup folder. Keep the skill folder name and frontmatter aligned.

If you can't write files or I prefer chat, give me a copyable checkpoint and the complete `SKILL.md` at delivery. Only report files you verified. Leave installation and publishing to a separate request.
