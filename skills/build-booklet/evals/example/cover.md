# The question queue

> Build a tiny page that catches interesting questions while you stay with the task at hand.

You’re halfway through a tutorial when another idea grabs you. Try **Explore later** in this booklet. You’ll build your own version of that interaction.

In one HTML file, use JavaScript to connect what you type, what you see and what survives a refresh. Then filter the list without losing a single entry.

## Preview

You’re reading about GraphQL when you start wondering about caching. Type your question and press Enter. The field clears and you’re ready to keep going.

```text
Questions for later
──────────────────────────────────
[ How does the cache work? ] [Add]

 [✓] Why do teams choose GraphQL?
 [ ] How does the cache work?

 [Show open only]    1 open
```

Mark the first question answered. Reload the page, then filter to the open questions. Only the cache question remains visible. Clear the filter and both return.

## Parts & tools

- **Text editor** to write one file called `index.html`.
- **Browser** to open that file, try the form and check your results.
- **JavaScript** to turn a form submission into a new list item.

**Done for you** — The brief and manual checks are ready. No package installation is needed.

**New to you** — Start with events and browser storage. Then use the same records to build two different views.

## The sections

| # | Section | You'll have | Status |
|---|---|---|---|
| 1 | Capture a question | A working list that survives a refresh | In Progress |
| 2 | Revisit what matters | A filterable list with a count of unanswered questions | Upcoming |

## How to build with me

Use an empty folder for your project. Check each result yourself and tick the step in this reader. When you finish, ask your coding assistant to review the section with `check section 1`. Share the project and this booklet’s Markdown files with it. You can also keep going on your own using the checks and summaries.


## Builder notes

- **Goal:** Understand how an interface reflects changing state.
- **Starting point:** Some familiarity with HTML. New to storing and updating data in a browser.
- **Time:** Two sittings of roughly 40 minutes each.
