# Section 1: Capture a question

> **You'll have:** A page that remembers questions between visits.
> **Steps:** 3 · about 40 minutes
> **New:** Form submission, changing a page, browser storage.

First make it easy to record the question. Then show that it was captured. Finally, make the list survive closing the tab.

## Step 1.1: Make a place to type

- [ ] Done

**Part:** Capture form — Turns a typed thought into a single action from either keyboard or mouse.
**Concept:** Form semantics — A label identifies the field. A form gives both Enter and the button a common way to submit.
**Time:** 10 min
**Try first:** Your hands are on the keyboard when a question pops up. How would you capture it without reaching for the mouse?
**Guide:** Sketch one row. Put a visible label before a text input and a submit button beside it. Wire the label to the input. Try pressing Enter before adding JavaScript.

**Build:** Give the page a heading, a labeled text field and an Add button. Put them together in a form so someone mid-thought can submit with Enter.

**Where:** Create `index.html` in an empty project folder. Start with an ordinary HTML document and put the form inside its body.

**Check:** Open the file in a browser. Click the label. The cursor should land in the field. Type a question and press Enter. For now, a page reload is fine.

<details>
<summary>Why start with a form?</summary>

A click tells you which button was activated. The form’s submit event tells you that the form passed any built-in validation and is ready to send. Both the mouse and Enter can get you there.

</details>

<details>
<summary>Hint 1 · Nudge</summary>

What connects a label to a particular input?

</details>

<details>
<summary>Hint 2 · Approach</summary>

Give the input a unique ID. Use that same value in the label’s `for` attribute. Keep the submit button inside the form.

</details>

<details>
<summary>Hint 3 · Key syntax</summary>

Here’s how a different form connects a label to an email field.

```html
<label for="address">Email</label>
<input type="email" id="address">
```

</details>

## Step 1.2: Add the question to the page

- [ ] Done

**Part:** Question list — Shows each submitted question as a new row without leaving the page.
**Uses:** 1.1
**Concept:** Event handling — A submit event lets you intercept the form’s normal navigation and change the page in place.
**Time:** 15 min
**Try first:** Enter reloads the page. How could both the keyboard and the button add a question without losing the last one?
**Guide:** Start with a temporary message in the console when the form submits. Once both paths produce the same event, stop the reload. Check the text before appending a row.

**Build:** On submission, show one new list item without losing the earlier questions. Ignore blank submissions and clear the field after a successful addition.

**Where:** In `index.html`, put an empty list after the form and a script at the end of the body.

```flow
Type a question -> *Submit once -> Add a row
```

**Check:** Add two questions, one with the button and one with Enter. Both stay visible. A third submission containing only spaces leaves the list unchanged.

<details>
<summary>Hint 1 · Nudge</summary>

What action made the page reload on the previous step?

</details>

<details>
<summary>Hint 2 · Approach</summary>

Listen for the form’s submit event and cancel the default navigation. Trim the value, then create a list item and set its `textContent` so a question about an HTML tag stays readable.

</details>

<details>
<summary>Hint 3 · Key syntax</summary>

Here’s the start of a handler for a different form.

```js
searchForm.addEventListener("submit", event => {
  event.preventDefault()
  // Read the search term here.
})
```

</details>

## Step 1.3: Keep the list through a refresh

- [ ] Done

**Part:** Browser storage — Restores previously captured questions when the page opens.
**Uses:** 1.2
**Concept:** Serialization — JSON turns an array into text for storage and reconstructs the array when you load it.
**Time:** 15 min
**Try first:** Close the tab and open it again. Your questions have disappeared. How can the page remember them without a server?
**Guide:** Make an array the single record of the questions. Convert it to text whenever it changes. On startup, read that text back into the array, then draw each row once.

**Build:** Save the questions in this browser and restore them on page load. Someone coming back tomorrow should see the same list.

**Where:** Work in the existing script in `index.html`. Keep the list in one array and use the same display logic for new and restored questions.

**Check:** Add two questions, reload twice and confirm each appears exactly once in its original position. Add another and repeat. Use the same browser and file location with local storage enabled.

<details>
<summary>Where do the questions go?</summary>

Browser storage belongs to the page’s origin and browser profile. Local files can behave differently between browsers. If storage is unavailable for a file, try your editor’s local preview server and keep its URL stable. This is a practice project for non-sensitive questions.

</details>

<details>
<summary>Why does a refresh erase the list?</summary>

Refreshing starts the page’s script again. The questions you added lived in the previous page’s memory. The browser can remember how to load the page without remembering what you typed into it.

</details>

<details>
<summary>When would this need a server?</summary>

Imagine adding a question on your phone and expecting it on your laptop. Each browser has its own copy. A server could give both devices a shared list, but then you’d need a way to decide who can read it.

</details>

<details>
<summary>Hint 1 · Nudge</summary>

What type of data can `localStorage` hold?

</details>

<details>
<summary>Hint 2 · Approach</summary>

Use a project-specific storage key. Convert the array to JSON when saving and read it once on startup. Start with an empty array if the key is absent.

</details>

<details>
<summary>Hint 3 · Key syntax</summary>

Here’s a round trip for a list of colors.

```js
localStorage.setItem("palette", JSON.stringify(colors))
const saved = JSON.parse(localStorage.getItem("palette") ?? "[]")
```

</details>

## Recap: Your question queue

_Written when you finish this section._
