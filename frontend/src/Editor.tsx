import { buildSvg } from "./svgUtils";

export default function Editor({ glyphs }: { glyphs: string[] }) {
  const copy = async (scale: number) => {
    const svg = await buildSvg(glyphs, scale);

    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": new Blob([svg], { type: "text/html" }),
        "text/plain": new Blob([glyphs.join(" ")], { type: "text/plain" })
      })
    ]);

    alert("SVG copied!");
  };

  return (
    <>
      <h2>Editor</h2>

      <div
        dangerouslySetInnerHTML={{
          __html: `<svg>${glyphs
            .map(
              (g, i) =>
                `<image href="https://localhost:7027/api/glyphs/${g}.svg" x="${
                  i * 120
                }" width="100" />`
            )
            .join("")}</svg>`
        }}
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={() => copy(0.5)}>Copy Small</button>
        <button onClick={() => copy(1)}>Copy Large</button>
      </div>
    </>
  );
}
