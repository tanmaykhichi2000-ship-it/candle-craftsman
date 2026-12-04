/* Text in [square brackets] is information still to be supplied; it is highlighted so it can't be missed. */
export default function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <mark key={i} className="tbc">
        {part.slice(1, -1)}
      </mark>
    ) : (
      part
    ),
  );
}

export function Paragraphs({ text }: { text: string }) {
  return text
    .split(/\n{2,}/)
    .filter(Boolean)
    .map((p, i) => (
      <p key={i}>
        <Text>{p}</Text>
      </p>
    ));
}
