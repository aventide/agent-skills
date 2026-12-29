# Build Booklet

Build a small project or feature yourself, one step at a time. The agent writes a guided tutorial and reviews your work. The browser shows the instructions and your editor is where you build.

## Try the reader

From this skill directory, generate the included three-step tutorial on building a question queue.

```sh
python3 scripts/render_booklet.py evals/example --out /tmp/question-queue.html --open
```

Use the sample for a preview. For a real build, have the agent make a booklet in your project so it can check your code and write the recap there.

## Start a project

Ask a coding agent with the skill loaded and access to Python 3 and your repo.

- “Use build-booklet to help me build a CLI habit tracker in Rust. I know TypeScript.”
- “Turn the next feature in our existing plan into a tutorial. Let me choose the layout.”
- “I want to build the blog myself. Make a feature booklet for this site.”

Open the resulting `booklet/view.html`. A single feature gets its own `booklet/features/<name>/view.html`.

## Read and build

Use **Preview** to see the result and **Start building** to enter the first section. The sidebar button hides the contents on desktop and opens them on mobile. Use the arrow keys or Back and Next to turn pages. A page URL includes its position, so you can bookmark a step.

Each step gives you a goal, a place to work and a concrete check. Expand a “Why” question for context. If you get stuck, open one hint at a time. You can visit a reference page and return without losing your open hints in that tab.

Tick **I've done this** after the check. Orange progress is your own, kept in this browser when storage is available. Green progress comes from verified Markdown ticks. The cover resumes at the next unfinished step or section review. At the end of a section, copy the review request into your agent.

| Message | Result |
| --- | --- |
| `next` | Find the next step using the booklet and code. |
| `hint 1.2` | Get one more hint. |
| `check 1.2` | Check one step without giving away the fix. |
| `check section 1` | Review the section, mark passing steps and write a recap once everything passes. |
| `stop using the booklet` | Remove the optional coaching note from project instructions and keep your booklet. |

## Updating older booklets

Regenerate the view from the existing Markdown. The original section and step links still work. Reopen the file at the same path to retain browser progress.

```sh
python3 scripts/render_booklet.py /path/to/project/booklet
```

The generated HTML includes the reader and [Marked 15.0.12](https://github.com/markedjs/marked/releases/tag/v15.0.12) under its [MIT license](assets/vendor/marked.LICENSE.md). Reading, progress, hints and navigation work offline. Mermaid diagrams load the renderer on demand from jsDelivr and show their source if unavailable. Linked pages and external images may still require a connection.

## Maintenance

- [Agent instructions](SKILL.md) and [Markdown templates](references/booklet-format.md)
- [Viewer template](assets/viewer.html), [styles](assets/viewer.css) and [behavior](assets/viewer.js)
- [Coaching scenarios](evals/evals.json) and [sample booklet](evals/example/)
- Run `python3 -m unittest discover -s evals` to check rendering and compatibility.
