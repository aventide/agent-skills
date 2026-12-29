# Build Booklet

**Learn by building something you choose.**

Build a small project or feature yourself, one step at a time. The agent writes a guided tutorial and reviews your work. The browser shows the instructions and your editor is where you build.

## Try the reader

From this skill directory, generate the included six-step tutorial on building a question queue.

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

## How the tutorial works

Start with what you want to learn and what you want to make. For example, “Teach me browser state by helping me build a question queue.” The first section should produce something you can use on its own.

If your experience is unclear, the agent asks one short question at a time before writing the booklet. Select an option in a supported terminal, type a letter, or answer in your own words. “Somewhere between B and C, mostly with AI” works too. The agent uses your answer to tailor the steps, guidance and curiosity questions.

| Guidance | What you see |
| --- | --- |
| Guided | A short walkthrough with an intermediate observation, plus the Standard brief. |
| Standard | A situation to reason through, a goal, where to work and how to verify it. |
| Challenge | The problem and acceptance check. Hints remain available if needed. |

Switch per step. The goal stays the same. Choose **Build map** to inspect the pieces, switch the highlighted part and follow its connections to other steps. **Concepts** groups related practice across the tutorial. Explored means you completed a related step. You can revisit any idea.

**Explore later** keeps questions attached to their original pages. **Session → Save & pause** keeps your latest summary and return point. You can download Markdown notes for another agent or machine. Notes, choices and self-checks stay in browser storage at this file location when permitted. Moving a file or clearing browser data can lose them. The agent only receives information you give it.

## Read and build

Use **Preview** to see the result and **Start building** to enter the first section. The sidebar button hides the contents on desktop and opens them on mobile. Use the arrow keys or Back and Next to turn pages. A page URL includes its position, so you can bookmark a step.

Each step gives you a goal, a place to work and a concrete check. Expand a curiosity question for context. The agent chooses these questions as it writes each step, based on your experience and interests. Some steps have none. Others explore several alternatives or trade-offs. If you get stuck, open one hint at a time. You can visit a reference page and return without losing your open hints in that tab.

Tick **I've done this** after the check. Orange progress is your own, kept in this browser when storage is available. Green progress comes from verified Markdown ticks. The cover resumes from your saved session or the next unfinished step. At the end of a section, copy the review request into your agent.

| Message | Result |
| --- | --- |
| `next` | Find the next step using the booklet and code. |
| `hint 1.2` | Get one more hint. |
| `check 1.2` | Check one step without giving away the fix. |
| `check section 1` | Review the section, mark passing steps and write a recap once everything passes. |
| `stop using the booklet` | Remove the optional coaching note from project instructions and keep your booklet. |

## Updating a booklet

Edit the Markdown and regenerate the view. The [lesson fields](references/booklet-format.md) power the build map, concept index and three guidance levels. Keep section and step numbers stable so bookmarks still work. Reopen the file at the same path to retain browser progress.

```sh
python3 scripts/render_booklet.py /path/to/project/booklet
```

The generated HTML includes the reader and [Marked 15.0.12](https://github.com/markedjs/marked/releases/tag/v15.0.12) under its [MIT license](assets/vendor/marked.LICENSE.md). Reading, progress, hints, build maps, flow diagrams and navigation work offline. Mermaid diagrams load the renderer on demand from jsDelivr and show their source if unavailable. Linked pages and external images may still require a connection.

## Maintenance

- [Agent instructions](SKILL.md) and [Markdown templates](references/booklet-format.md)
- [Viewer template](assets/viewer.html), [styles](assets/viewer.css) and [behavior](assets/viewer.js)
- [Tutorial interactions](assets/guide.js) and [tutorial styles](assets/guide.css)
- [Coaching scenarios](evals/evals.json) and [sample booklet](evals/example/)
- Run `python3 -m unittest discover -s evals` to check rendering and compatibility.
- Optional offline interaction tests use Node with `playwright-core` and a Chromium-based browser. Run `BROWSER=/path/to/browser node evals/test_viewer.cjs`. These tools are only for development.
