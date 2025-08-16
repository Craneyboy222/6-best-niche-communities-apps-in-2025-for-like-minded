import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

interface CarouselProps {
  items: React.ReactNode[];
}

const Carousel: React.FC<CarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-center">
        <button onClick={goToPrev} aria-label="Previous">
          <FaArrowLeft />
        </button>
        <div className="mx-4">
          {items[currentIndex]}
        </div>
        <button onClick={goToNext} aria-label="Next">
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Carousel;