# Section 1: Capture a question

> **You'll have:** A page for thoughts you want to revisit.
> **Steps:** 3 · about 35 minutes
> **New:** Form submission, changing a page, browser storage.

First make it easy to record the question. Then show that it was captured. Finally, make the list survive closing the tab.

## Step 1.1: Make a place to type

- [ ] Done

**Build:** Give the page a heading, a labeled text field and an Add button. Put them together in a form so someone mid-thought can submit with Enter.

**Where:** Create `index.html` in an empty project folder. Start with an ordinary HTML document and put the form inside its body.

**Check:** Open the file in a browser. Click the label. The cursor should land in the field. Type a question and press Enter. For now, a page reload is fine.

<details>
<summary>Why start with a form?</summary>

A button alone gives you a click. A form gives you a single submission event that works for both the button and the keyboard. That’s one less interaction to implement in the next step.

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

**Build:** On submission, show one new list item without losing the earlier questions. Ignore blank submissions and clear the field after a successful addition.

**Where:** In `index.html`, put an empty list after the form and a script at the end of the body.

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

**Build:** Save the questions in this browser and restore them on page load. Someone coming back tomorrow should see the same list.

**Where:** Work in the existing script in `index.html`. Keep the list in one array and use the same display logic for new and restored questions.

**Check:** Add two questions, reload twice and confirm each appears exactly once in its original position. Add another and repeat. Use the same browser and file location with local storage enabled.

<details>
<summary>Where do the questions go?</summary>

Browser storage belongs to the page’s origin and browser profile. Local files can behave differently between browsers. If storage is unavailable for a file, try your editor’s local preview server and keep its URL stable. This is a practice project for non-sensitive questions.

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
