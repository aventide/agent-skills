# Section 2: Revisit what matters

> **You'll have:** A list you can narrow to the questions you still care about.
> **Steps:** 3 · about 40 minutes
> **New:** Data modeling, filtering and derived state.

Your list remembers everything. After a week, answered questions make it hard to spot the ones that still matter. Give the reader a way to set those aside without losing them.

## Step 2.1: Mark an answer without losing it

- [ ] Done

**Part:** Answer state — Remembers whether each question has been answered.
**Uses:** 1.2, 1.3
**Concept:** Data modeling — An object keeps the question and its status together even when two rows have the same text.
**Time:** 15 min
**Try first:** Add the same question twice. Can you mark just the second one answered and still tell them apart after a refresh?
**Guide:** Try the shape of one record on paper. Keep the text and a yes-or-no value together. Read old strings as unanswered records. Let each checkbox change its own record, then save.

**Build:** Add one checkbox per row. Make answered questions visually distinct and keep the existing questions from Section 1.

**Where:** In the script in `index.html`, update loading, row creation and saving together.

**Check:** After upgrading, your original questions still appear. Add two identical entries, mark only the second one, refresh, and confirm only that row stays checked. Uncheck it again.

<details>
<summary>Why worry about old data already?</summary>

The file changed, but the browser still has the previous array of strings. Being able to open yesterday’s list is part of the feature.

</details>

<details>
<summary>Hint 1 · Nudge</summary>

A question’s text is for reading. What would let a checkbox refer to one specific record?

</details>

<details>
<summary>Hint 2 · Approach</summary>

Give each row’s change handler a reference to its own object. Convert strings to objects once, as you load them.

</details>

<details>
<summary>Hint 3 · Key syntax</summary>

A playlist could upgrade its older entries with a JavaScript expression like this.

```js
typeof item === "string" ? { song: item, liked: false } : item
```

</details>

## Step 2.2: Hide the answered questions

- [ ] Done

**Part:** Open filter — Selects the rows to show while keeping the full collection intact.
**Uses:** 2.1
**Concept:** Filtering — A filtered array is a view of the collection. The original records can still be used to draw every row.
**Time:** 15 min
**Try first:** You have ten minutes for reading. Can you hide the answered questions, then bring them back in the same order?
**Guide:** Introduce one control for open questions only. Start each redraw from the full collection. Choose which rows to display before creating elements. Try switching the filter on and off twice.

**Build:** Add a “Show open only” control. When it is active, answering a question should remove that row from view immediately.

**Where:** Add the control above the list in `index.html`. Reuse the row builder from Step 2.1.

```flow
All records -> *Open only -> Visible rows
```

**Check:** Mark one of three questions answered. Toggle the filter twice. You should see two rows with it on and three with it off. Reload with the filter off and confirm that no records were lost.

<details>
<summary>Hint 1 · Nudge</summary>

Which list belongs in storage, the full collection or the visible rows?

</details>

<details>
<summary>Hint 2 · Approach</summary>

Keep the filter flag separate from the saved records. Rebuild the visible rows when either the flag or a record changes.

</details>

<details>
<summary>Hint 3 · Key syntax</summary>

Here’s how JavaScript selects only available books.

```js
const available = books.filter(book => !book.borrowed)
```

</details>

## Step 2.3: Keep the count honest

- [ ] Done

**Part:** Open count — Shows how many questions still need attention, regardless of which rows are visible.
**Uses:** 2.1, 2.2
**Concept:** Derived state — Computing a total from the records keeps it consistent with the list.
**Time:** 10 min
**Try first:** With all three rows visible and one answered, the heading should say “2 open”. How can you keep that number correct without remembering to update a second saved value?
**Guide:** Write down every action that changes the list. Find the place they all reach before the page is redrawn. Calculate the count there, using the same condition as the filter.

**Build:** Show the open count beside the list. Give an empty filtered list a short, clear message so it never looks broken.

**Where:** Update the heading and the redraw logic in `index.html`.

**Check:** Add, answer and reopen a question. Confirm the count goes up, down and up. Answer every question and turn the filter on. You should see “0 open” and an empty-state message. Reload, turn the filter off and find your entire history.

<details>
<summary>Hint 1 · Nudge</summary>

Does changing the filter change how many questions are unanswered?

</details>

<details>
<summary>Hint 2 · Approach</summary>

Count the records matching the open condition before choosing what to display.

</details>

<details>
<summary>Hint 3 · Key syntax</summary>

A JavaScript array already exposes a count. For example, `available.length` counts the filtered books.

</details>

## Recap: A queue you can come back to

_Written when you finish this section._
