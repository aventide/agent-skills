# agent-skills

My custom skills for AI coding agents. Each skill is a folder with a `SKILL.md` (a name, a description that tells the agent when to use it, and instructions), plus any scripts, references or assets it needs.

## Skills

| Skill | What it does | Works with |
| --- | --- | --- |
| [build-booklet](skills/build-booklet/) | Creates a guided tutorial you build by hand, with an offline reader, expandable explanations, hints and section reviews. | Codex and Claude Code |
| [catch-me-up](skills/catch-me-up/) | Reconstructs a project from code and history, then walks you through the decisions and changes you need to understand to resume work. | Codex (tested), other `SKILL.md` agents untested |
| [problem-solving-practice](skills/problem-solving-practice/) | Offers interactive practice with logic, quantitative, programming and computer problems. | Codex and Claude Code |
| [teach-me](skills/teach-me/) | Teaches a topic or codebase through short, interactive lessons and helps you return to the main question after a detour. | Codex (tested), other `SKILL.md` agents untested |

### Make Problem-Solving Practice your own

[Personalize Problem-Solving Practice](skills/problem-solving-practice/README.md#make-your-own) to suit your problem topics, pacing and feedback preferences with the [standalone setup prompt](skills/problem-solving-practice/PERSONALIZE.md).

### Make Catch Me Up your own

[Personalize Catch Me Up](skills/catch-me-up/README.md#make-your-own) using your own Teach Me preferences or start fresh. The [standalone setup prompt](skills/catch-me-up/PERSONALIZE.md) works in chat without installing either skill.

### Make Teach Me your own

The included version is tailored to Alex. [Create your own Teach Me skill](skills/teach-me/README.md#make-your-own) through a short interview and teaching experiments. You can also [copy the setup prompt](skills/teach-me/PERSONALIZE.md) into a chat without installing the repo.

## Install

Symlink a skill into your Claude Code skills folder, so edits here take effect right away:

```sh
./install.sh                 # every skill
./install.sh build-booklet   # just one
```

This links `skills/<name>` to `~/.claude/skills/<name>`. If a real folder (not a link) already exists at the destination, the script skips it.

## Layout

```text
skills/<name>/
  SKILL.md        the skill itself (required)
  README.md       notes for humans
  PERSONALIZE.md  optional prompt for creating a personal version
  references/     docs the agent reads when needed
  scripts/        code the agent runs
  assets/         templates and files used in output
  evals/          test prompts and pass/fail checks
```

## License

MIT. See [LICENSE](LICENSE).
