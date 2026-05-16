import React from "react";

function Greeting({ name }) {
  return (
    <h1 style={{ color: "#2563eb", fontFamily: "system-ui, sans-serif" }}>
      Hello, {name}!
    </h1>
  );
}

export default function App() {
  return (
    <div style={{ padding: 32 }}>
      <Greeting name="Tal" />
      <Greeting name="Chen" />
      <Greeting name="World" />
    </div>
  );
}
