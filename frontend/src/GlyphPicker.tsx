import { useEffect, useState } from "react";

type Glyph = { id: string };

export default function GlyphPicker({
  onSelect
}: {
  onSelect: (id: string) => void;
}) {
  const [glyphs, setGlyphs] = useState<Glyph[]>([]);

  useEffect(() => {
    fetch("https://localhost:7027/api/glyphs")
      .then(r => r.json())
      .then(setGlyphs);
  }, []);

  return (
    <>
      <h2>Glyphs</h2>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {glyphs.map(g => (
          <button key={g.id} onClick={() => onSelect(g.id)}>
            {g.id}
          </button>
        ))}
      </div>
    </>
  );
}
