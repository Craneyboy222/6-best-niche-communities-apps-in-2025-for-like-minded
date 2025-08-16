import React from 'react';

interface ReviewProps {
  rating: number;
  maxRating?: number;
  onRate: (rating: number) => void;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5, onRate }) => {
  const stars = Array.from({ length: maxRating }, (_, index) => index + 1);

  return (
    <div className="flex items-center" role="group" aria-label="Rating">
      {stars.map(star => (
        <button
          key={star}
          onClick={() => onRate(star)}
          className={
            star <= rating ? 'text-yellow-500' : 'text-gray-400'
          }
          aria-label={`Rate ${star} stars`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Review;