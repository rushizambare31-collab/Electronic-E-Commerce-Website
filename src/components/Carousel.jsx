


import { useDispatch, useSelector } from "react-redux";
import { nextSlide, prevSlide, goToSlide } from "../redux/carouselSlice";
import { useEffect } from "react";

const Carousel = () => {
  const dispatch = useDispatch();

  const { slides, currentIndex } = useSelector(
    (state) => state.carousel
  );

  /* ✅ AUTO SLIDE EVERY 5 SEC */
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(nextSlide());
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <div className="relative w-screen h-[calc(100vh-64px)] overflow-hidden">

      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 relative">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-screen h-screen object-cover"
            />

            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h2 className="text-white text-5xl font-bold">
                {slide.title}
              </h2>
            </div>

          </div>
        ))}
      </div>

      {/* Left Button */}
      <button
        onClick={() => dispatch(prevSlide())}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full"
      >
        ◀
      </button>

      {/* Right Button */}
      <button
        onClick={() => dispatch(nextSlide())}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full"
      >
        ▶
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => dispatch(goToSlide(index))}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              currentIndex === index
                ? "bg-white"
                : "bg-gray-400"
            }`}
          />
        ))}
      </div>

    </div>
  );
};

export default Carousel;
