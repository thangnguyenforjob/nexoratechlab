export default function RatingBadge({ rating }: { rating: number }) {
  return (
    <p className="big-score">
      <b>{rating.toFixed(1)}</b>
      <span>Nexoratech Score, out of 10</span>
    </p>
  );
}
