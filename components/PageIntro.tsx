import Text from "./Text";

export default function PageIntro({ title, intro, eyebrow }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <header className="pageintro wrap">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {intro && (
        <p className="pageintro__text">
          <Text>{intro}</Text>
        </p>
      )}
    </header>
  );
}
