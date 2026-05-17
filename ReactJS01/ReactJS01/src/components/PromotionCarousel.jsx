import { useEffect, useState } from 'react';

const PromotionCarousel = ({ promotions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % promotions.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [promotions.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + promotions.length) % promotions.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % promotions.length);
  };

  if (!promotions || promotions.length === 0) return null;

  return (
    <div className="relative w-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Main carousel */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <div className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {promotions.map((promo) => (
            <div
              key={promo.id}
              className="min-w-full h-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600"
            >
              <img
                src={promo.image}
                alt={promo.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center text-white text-center px-4">
                <h2 className="text-2xl md:text-4xl font-bold mb-2">{promo.title}</h2>
                <p className="text-base md:text-lg mb-4">{promo.description}</p>
                {promo.discount && (
                  <span className="bg-red-500 text-white px-6 py-2 rounded-full text-lg font-bold">
                    {promo.discount}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-100 text-gray-800 rounded-full p-2 transition-all z-10"
        >
          ‹
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-100 text-gray-800 rounded-full p-2 transition-all z-10"
        >
          ›
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 py-4 bg-gray-100">
        {promotions.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-blue-600 w-8'
                : 'bg-gray-400 w-2 hover:bg-gray-600'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PromotionCarousel;
