# Day 7 — HTML & CSS (Bonus)

🎯 You don't need to become a designer. You need to:
- Know what tags exist and which to use when.
- Be able to lay things out with **Flexbox** (covers 90% of layouts).
- Be able to talk about CSS confidently.

**Time:** ~2 hours.

---

## HTML in 5 minutes

HTML is a tree of **elements**. Each element has an opening tag, content, and a closing tag.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tal's page</title>
  </head>
  <body>
    <h1>Hello</h1>
    <p>I'm Tal.</p>
  </body>
</html>
```

### The tags you should know

| Tag | Use for |
|---|---|
| `<h1>` … `<h6>` | Headings, h1 is biggest |
| `<p>` | Paragraph |
| `<a href="...">` | Link |
| `<img src="..." alt="..." />` | Image (self-closing) |
| `<ul>`, `<ol>`, `<li>` | Lists (unordered, ordered, list item) |
| `<div>` | Generic container (block) |
| `<span>` | Generic container (inline) |
| `<button>` | Button |
| `<input type="text" />` | Text input |
| `<form>` | Form wrapper |
| `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>` | **Semantic** containers — prefer these over plain `<div>` |

> **Semantic = says what it MEANS, not how it looks.** Interviewers like this.

### Attributes you should know

```html
<a href="https://wix.com" target="_blank">Wix</a>
<img src="cat.jpg" alt="A cat" />        <!-- alt is REQUIRED for accessibility -->
<button type="button" onclick="alert('hi')">Click</button>
<input type="email" placeholder="email" required />
<div class="card" id="welcome">...</div>  <!-- class for styling, id for unique reference -->
```

---

## CSS in 10 minutes

CSS = "this selector → these style rules".

```css
/* Element selector */
h1 { color: navy; font-size: 32px; }

/* Class selector */
.card { padding: 16px; border: 1px solid #ddd; border-radius: 8px; }

/* ID selector */
#welcome { background: yellow; }

/* Descendant */
.card p { color: gray; }

/* State */
button:hover { background: #eee; }
```

### Inline vs block vs inline-block

- **Block** (`<div>`, `<p>`, `<h1>`): takes full width, line break before/after.
- **Inline** (`<span>`, `<a>`): only as wide as its content, sits inline with text.
- **Inline-block**: looks inline, but accepts width/height like block.

You can override with `display: ...`.

### The box model

Every element is a **box**: content → padding → border → margin.

```css
.card {
  padding: 16px;     /* space INSIDE the border */
  border: 1px solid; /* the line itself */
  margin: 24px;      /* space OUTSIDE the border */
  box-sizing: border-box; /* makes width INCLUDE padding+border (saner) */
}
```

> `box-sizing: border-box` should be set globally. Standard line in every modern stylesheet.

---

## Flexbox — the only layout you need today

Turn a container into a flex container, and its children become "flex items".

```css
.container {
  display: flex;
  flex-direction: row;        /* row (default) | column */
  justify-content: center;    /* main axis alignment */
  align-items: center;        /* cross axis alignment */
  gap: 16px;                  /* space between items */
  flex-wrap: wrap;            /* wrap to next line if needed */
}
```

| `justify-content` | What |
|---|---|
| `flex-start` | left (or top if column) |
| `center` | center |
| `flex-end` | right |
| `space-between` | items spread to edges |
| `space-around` | even space around each |

| `align-items` | What |
|---|---|
| `flex-start` | top |
| `center` | center vertically |
| `flex-end` | bottom |
| `stretch` | fill height (default) |

On individual items:
```css
.item {
  flex: 1;             /* take 1 share of free space */
  flex: 0 0 200px;     /* don't grow, don't shrink, fixed 200px */
}
```

---

## Common interview questions

**Q: What's the difference between `==` `===` in CSS?**
Trick — that's JS. CSS doesn't have `===`.

**Q: How do you center a `<div>` both horizontally and vertically?**
```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

**Q: What's the difference between `padding` and `margin`?**
Padding is inside the border, margin is outside.

**Q: What does `box-sizing: border-box` do?**
Makes `width` include padding and border, so a `width: 100px` element is actually 100px wide regardless of padding.

**Q: What is the difference between `id` and `class`?**
`id` is unique (only ONE element on the page); `class` can be reused. In CSS, IDs have higher specificity.

---

## Exercises

Three small exercises. They're HTML + CSS files — open the HTML file in your browser to see the result.

1. `01-personal-card.html` — build a profile card
2. `02-navbar.html` — flex navbar
3. `03-grid-gallery.html` — image grid

Solutions in `solutions/`.

### How to run

Just open the `.html` file in your browser:
- In VS Code, right-click the file → "Open in Default Browser"
- OR install the "Live Server" extension, click "Go Live" in the bottom bar.
- OR just drag the file onto a Chrome window.
