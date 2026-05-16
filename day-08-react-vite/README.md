# Day 8 — React with Vite (Bonus)

🎯 React is what powers most modern websites — including parts of Wix. You don't need to be an expert; you need to understand:
- What a component is
- Props vs state
- `useState`, `useEffect`
- How to render a list

**Time:** ~2.5 hours.

---

## 1. What is React?

React is a **library** for building user interfaces out of **components**. A component is a JS function that returns HTML (well, JSX — looks like HTML).

```jsx
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```

That's a component. Use it like an HTML tag:
```jsx
<Welcome name="Tal" />
```

---

## 2. Create a React app with Vite (Windows)

We use **Vite** because it's fast, modern, and what every new project uses in 2026.

Open PowerShell, `cd` to your work folder, then:

```powershell
npm create vite@latest my-first-react -- --template react
cd my-first-react
npm install
npm run dev
```

You'll see something like:
```
  VITE v5.x.x  ready in 200 ms
  ➜ Local:  http://localhost:5173/
```

Open that URL in your browser. You should see a spinning React logo. 🎉

To stop the server: press `Ctrl + C` in the terminal.

> The exercises in this folder are individual `.jsx` files for studying.
> The FULL working React project is in **Day 9**.

---

## 3. JSX

JSX = JavaScript with HTML-like syntax. A few rules:
- Components return **one** root element (wrap in `<div>` or `<>...</>` if you need multiple).
- Use `className` (not `class`) — `class` is a JS keyword.
- JS expressions go inside `{}`: `<p>{user.name}</p>`.
- Self-close tags that don't have content: `<br />`, `<img />`.

```jsx
function Profile() {
  const name = "Tal";
  const age = 22;
  return (
    <div className="profile">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      {age >= 18 && <span>Adult</span>}     {/* conditional */}
      <span>{age >= 18 ? "Adult" : "Minor"}</span>  {/* ternary */}
    </div>
  );
}
```

---

## 4. Props (parent → child data)

```jsx
function Greet({ name, emoji }) {
  return <h1>Hello {name} {emoji}</h1>;
}

function App() {
  return (
    <>
      <Greet name="Tal" emoji="👋" />
      <Greet name="Chen" emoji="🤘" />
    </>
  );
}
```

Props are **read-only** in the child. The child cannot change them.

---

## 5. State (`useState`)

State = data the component owns and can change. Changing state re-renders the component.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}
```

**Rules:**
- `useState` returns `[currentValue, setterFunction]`.
- Always use the setter (`setCount(...)`) — don't mutate `count` directly.
- For state based on the previous value, use the updater form:
  `setCount(prev => prev + 1)`.

---

## 6. Effects (`useEffect`)

`useEffect` runs side effects (fetching data, setting timers, subscribing). Runs AFTER render.

```jsx
import { useState, useEffect } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id); // cleanup runs before next effect or unmount
  }, []); // empty deps = run ONCE on mount

  return <p>It's {now.toLocaleTimeString()}</p>;
}
```

The **dependency array** controls when the effect runs:
- `[]` → once when the component mounts
- `[someVar]` → whenever `someVar` changes
- no array → after EVERY render (rarely what you want)

---

## 7. Lists with `.map`

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

> ⚠️ **Each item in a list MUST have a unique `key` prop.** React uses it to track which item changed. Don't use the array index unless the list never reorders.

---

## 8. Handling forms

```jsx
function NameForm() {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Hello " + name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

This is called a **controlled input** — React owns the value, not the DOM.

---

## 9. Common interview questions

**Q: What's the difference between props and state?**
Props come from a parent (read-only). State is owned by the component (mutable via setter).

**Q: Why do you need a `key` in lists?**
For React to efficiently track which items added/removed/reordered.

**Q: What happens when you call `setState`?**
React schedules a re-render. The component function runs again with the new state.

**Q: Difference between `useState` and `useEffect`?**
`useState` holds data. `useEffect` runs side effects (timers, fetches, subscriptions) after the DOM updates.

---

## Exercises

Each exercise is a `.jsx` file you'll drop into a Vite project to run. To run any of them:

1. In your `my-first-react` project, replace `src/App.jsx` with the exercise file contents.
2. Save. The dev server hot-reloads.

Exercises:
1. `01-greeting.jsx` — your first component with props
2. `02-counter.jsx` — useState
3. `03-todo-list.jsx` — putting it all together

Solutions in `solutions/`.
