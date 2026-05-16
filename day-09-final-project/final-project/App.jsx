import { useState } from "react";
import "./App.css";

const BLOCK_TYPES = ["heading", "paragraph", "image"];

export default function App() {
  const [blocks, setBlocks] = useState([
    { id: 1, type: "heading", content: "Welcome to my site!" },
    { id: 2, type: "paragraph", content: "Built with React + Vite — for the Wix interview prep course." },
  ]);

  const [type, setType] = useState("heading");
  const [content, setContent] = useState("");

  function addBlock(e) {
    e.preventDefault();
    const text = content.trim();
    if (!text) return;
    setBlocks(prev => [...prev, { id: Date.now(), type, content: text }]);
    setContent("");
  }

  function deleteBlock(id) {
    setBlocks(prev => prev.filter(b => b.id !== id));
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Add a block</h2>

        <form onSubmit={addBlock}>
          <label>
            Type
            <select value={type} onChange={e => setType(e.target.value)}>
              {BLOCK_TYPES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>

          <label>
            {type === "image" ? "Image URL" : "Content"}
            <input
              type="text"
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder={type === "image" ? "https://..." : "Type something..."}
            />
          </label>

          <button type="submit">Add block</button>
        </form>

        <h3>Blocks ({blocks.length})</h3>
        <ul className="block-list">
          {blocks.map(b => (
            <li key={b.id}>
              <span className="block-type">{b.type}</span>
              <span className="block-content">{b.content.slice(0, 30)}{b.content.length > 30 ? "..." : ""}</span>
              <button onClick={() => deleteBlock(b.id)}>×</button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="preview">
        <h2 className="preview-title">Live preview</h2>
        <div className="preview-content">
          {blocks.length === 0 && <p className="empty">No blocks yet — add some on the left.</p>}
          {blocks.map(b => <Block key={b.id} block={b} />)}
        </div>
      </main>
    </div>
  );
}

function Block({ block }) {
  if (block.type === "heading") {
    return <h1>{block.content}</h1>;
  }
  if (block.type === "paragraph") {
    return <p>{block.content}</p>;
  }
  if (block.type === "image") {
    return <img src={block.content} alt="" className="preview-image" />;
  }
  return null;
}
