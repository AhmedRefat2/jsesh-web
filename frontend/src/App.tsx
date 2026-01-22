import { useEffect, useState } from "react";
import GlyphPicker from "./GlyphPicker";
import Editor from "./Editor";

export default function App() {
  const [glyphs, setGlyphs] = useState<string[]>([]);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const text = e.clipboardData?.getData("text/plain");
      if (!text) return;

      const ids = text
        .split(" ")
        .map(t => t.trim())
        .filter(Boolean);

      if (ids.length > 0) {
        setGlyphs(ids);
      }
    };

    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>JSesh-style SVG Web Editor (MVP)</h1>

      <p>
        Click glyphs to add them.  
        Use <b>Copy Small / Copy Large</b>.  
        You can also <b>Paste</b> a glyph sequence like: <code>A1 D36 G17</code>
      </p>

      {}
      <GlyphPicker
        onSelect={id => setGlyphs(g => [...g, id])}
      />

      {}
      <Editor glyphs={glyphs} />

      {}
      <div style={{ marginTop: 20, color: "#666" }}>
        <strong>Current sequence:</strong>{" "}
        {glyphs.length > 0 ? glyphs.join(" ") : "(empty)"}
      </div>
    </div>
  );
}
