# FAQ Accordion

## Table of contents

- [Animation](#animation)
  - [Preparation on tsx](#preparation-on-tsx)
  - [CSS (SCSS)](#css-scss)
- [Open/close logic for the accordion](#openclose-logic-for-the-accordion)
  - [Goal](#goal)
  - [Solution](#solution)
  - [Accessibility](#accessibility)
- [Unit tests](#unit-tests)
  - [Parent component (App.tsx)](#parent-component-apptsx)
  - [Child component (Accordion.tsx)](#child-component-accordiontsx)

## Animation

### Preparation on tsx

```tsx
// Acordion.tsx
{
  isOpen && <p>{answer}</p>; // This won't make animation work
}
```

- If you conditionally render like this, React removes the <p> from the DOM instantly, so CSS has nothing to animate.

- To animate, the element must stay in the DOM, and you animate its state, not its existence.

```tsx
// Accordion.tsx
<article className={isOpen ? "open" : ""}>
  <p>{answer}</p>
</article>
```

### CSS (SCSS)

```scss
// Accordion.scss
p {
  @include text-preset-regular;
  font-size: 14px;

  max-height: 0; // makes it visually “closed”
  overflow: hidden;
  opacity: 0; // gives a fade‑in effect when opening
  transform: translateY(-8px); // Moves the text slightly upward (−8px)
  transition:
    max-height 0.15s ease,
    // smooth height expansion
    opacity 0.15s ease,
    // fade in
    transform 0.15s ease; // slide down
}

&.open p {
  max-height: 200px; // large enough to fit content
  opacity: 1; // Animates from 0 → 1 (fade‑in)
  transform: translateY(
    -0
  ); // Moves the text back to its natural position; Animates from −8px → 0px (slide‑down)
  padding-top: 24px;
}
```

## Open/close logic for the accordion

### Goal

- Only one accordion open at a time

- Clicking a different one closes the previous

- Clicking the same one again closes it

### Solution

Instead of having each `<Accordion>` manage its own `isOpen` state, which unables them to know about each other, lift the accordion state up to the parent so that the parent knows which accordion is open.

```tsx
// App.tsx
const [openIndex, setOpenIndex] = (useState < number) | (null > null);

<section>
  {faqs.map((item, index) => (
    <div key={index} className="accordion-container">
      <Accordion
        {...item}
        isOpen={openIndex === index}
        onToggle={() => setOpenIndex(openIndex === index ? null : index)}
      />
      {index < faqs.length - 1 && <hr />}
    </div>
  ))}
</section>;
```

```tsx
// Accordion.tsx
<article className={isOpen ? "open" : ""}>
  <button
    className="accordion-heading"
    onClick={onToggle}
    aria-expanded={isOpen}
    aria-controls={`panel-${question}`}
    id={`accordion-${question}`}
  >
    <h2>{question}</h2>
    <img
      src={`${basePath}/assets/images/icon-${isOpen ? "minus" : "plus"}.svg`}
      alt=""
      aria-hidden="true"
    />
  </button>
  <p
    id={`panel-${question}`}
    role="region"
    aria-labelledby={`accordion-${question}`}
    className="accordion-content"
  >
    {answer}
  </p>
</article>
```

- `openIndex` stores which accordion is open

- Clicking the same one → closes it (`null`)

- Clicking a different one → opens that one and closes the previous

### Accessibility

In the above `Accordion.tsx`,

- `aria-expanded` tells screen readers the open/closed state

- `aria-controls` links the button to the content

- `role="region"` gives the content a landmark

- `aria-labelledby` ties the region to the heading

- The icon has `alt=""` and `aria-hidden="true"` because it’s decorative

Other a11y features include:

- Semantic `<main>`, `<section>`, and `<footer>`

- Using `<picture>` with responsive sources

- Meaningful `alt` text

- Keyboard‑friendly button - add back focus outline as I intentionally removed defalt browser styles

```scss
// Accordion.scss
button {
  all: unset; // Removes default browser styles
  cursor: pointer;

  // only shows the outline for keyboard users
  &:focus-visible {
    outline: 2px solid $violet;
    outline-offset: 4px;
    border-radius: 2px;
  }
}
```

## Unit tests

I implemented unit tests using **Jest** and **React Testing Library**.

### Parent component (App.tsx)

Unit tests check if

- Clicking one accordion opens it

- Clicking another closes the previous one

- Clicking an open one closes it

### Child component (Accordion.tsx)

Unit tests check if

- It renders the question and answer

- It calls `onToggle` when clicked

- It reflects the `isOpen`state via:
  1. `aria-expanded`
  2. CSS class (`open`)
  3. visibility of the answer text
