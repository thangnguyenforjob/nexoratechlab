// Shown when an article has no photo yet.
export default function PlaceholderImage({ gradient, emoji }: { gradient: [string, string]; emoji: string }) {
  return (
    <span
      className="placeholder"
      style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
      aria-hidden="true"
    >
      {emoji}
    </span>
  );
}
