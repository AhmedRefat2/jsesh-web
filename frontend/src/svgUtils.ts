export async function buildSvg(glyphs: string[], scale: number) {
  const images = glyphs
    .map(
      (g, i) => `
      <image 
        href="https://localhost:7027/api/glyphs/${g}.svg"
        x="${i * 180 * scale}"
        width="${180 * scale}"
      />`
    )
    .join("");

  return `
  <svg xmlns="http://www.w3.org/2000/svg">
    ${images}
  </svg>`;
}
