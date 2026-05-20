export default function RatingStars({ rating = 5 }) {
  return (
    <p className="flex gap-1 text-amber-400" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>{star <= rating ? "★" : "☆"}</span>
      ))}
    </p>
  );
}
