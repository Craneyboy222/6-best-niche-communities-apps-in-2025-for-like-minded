import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  count: number;
  onRatingChange: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ count, onRatingChange }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRatingChange(rate);
  };

  return (
    <div className="flex">
      {[...Array(count)].map((_, i) => (
        <FaStar
          key={i}
          onClick={() => handleRating(i + 1)}
          className={`cursor-pointer ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          aria-label={`Rate ${i + 1} out of ${count}`}
        />
      ))}
    </div>
  );
};

export default Rating;