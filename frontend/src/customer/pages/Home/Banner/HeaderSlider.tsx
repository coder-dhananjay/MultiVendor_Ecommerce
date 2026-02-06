import { useState, useEffect } from "react";
import { images } from "../../../../assets/images";
import { useNavigate } from "react-router-dom";

const HeaderSlider = () => {
  const sliderData = [
    {
      id: 1,
      title: "Experience Pure Sound - Your Perfect Headphones Awaits!",
      offer: "Limited Time Offer 30% Off",
      buttonText1: "Buy now",
      buttonText2: "Find more",
      imgSrc: images.headerHeadphone,
      targetCategoryId: "gaming_accessories",
    },
    {
      id: 2,
      title: "Next-Level Gaming Starts Here - Discover PlayStation 5 Today!",
      offer: "Hurry up only few lefts!",
      buttonText1: "Shop Now",
      buttonText2: "Explore Deals",
      imgSrc: images.headerPlaystation,
      targetCategoryId: "gaming_accessories",
    },
    {
      id: 3,
      title: "Power Meets Elegance - Apple MacBook Pro is Here for you!",
      offer: "Exclusive Deal 40% Off",
      buttonText1: "Order Now",
      buttonText2: "Learn More",
      imgSrc: images.headerMacbook,
      targetCategoryId: "gaming_accessories",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const handleCtaClick = (categoryId: string) => {
    navigate(`/products/${categoryId}`);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [sliderData.length]);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {sliderData.map((slide) => (
          <div
            key={slide.id}
            className="
              min-w-full
              bg-[#E6E9F2]
              rounded-xl
              mt-6

              px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20
              py-8 sm:py-10 md:py-12

              min-h-[200px]
              sm:min-h-[240px]
              md:min-h-[300px]

              flex
              items-center
              justify-between
              gap-6
            "
          >
            {/* TEXT */}
            <div className="flex-1 max-w-[60%]">
              <p className="text-[#FF4646] text-sm md:text-base pb-1 max-[488px]:text-xs font-bold">
                {slide.offer}
              </p>

              <h1
                className="
                  text-xl
                  sm:text-2xl
                  md:text-3xl
                  lg:text-5xl
                  font-semibold
                  leading-tight
                  text-[#374151]
                  max-[488px]:text-base
                  max-[488px]:leading-snug
                "
              >
                {slide.title}
              </h1>

              {/* BUTTONS */}
              <div className="flex items-center gap-4 mt-5 max-[488px]:mt-3 max-[440px]:flex-col max-[440px]:items-start">
                <button
                  className="
                    bg-[#00927c] 
                    rounded-full
                    text-white
                    font-medium

                    px-6 py-2.5 text-sm
                    md:px-8 md:py-3 md:text-base

                    max-[488px]:px-4
                    max-[488px]:py-1.5
                    max-[488px]:text-xs
                  "
                  onClick={() => handleCtaClick(slide.targetCategoryId)}
                >
                  {slide.buttonText1}
                </button>

                <button
                  className="
                    flex items-center gap-2
                    text-sm md:text-base font-medium
                    max-[488px]:text-xs

                    max-[440px]:w-full
                    max-[440px]:justify-start
                  "
                  onClick={() => handleCtaClick(slide.targetCategoryId)}
                >
                  {slide.buttonText2}
                  <img
                    src={images.arrowIcon}
                    alt="arrow"
                    className="w-4 h-4 max-[488px]:w-3 max-[488px]:h-3"
                  />
                </button>
              </div>
            </div>

            {/* IMAGE */}
            <div className="flex-shrink-0 flex items-end">
              <img
                src={slide.imgSrc}
                alt={slide.title}
                className="
                  w-32
                  sm:w-40
                  md:w-52
                  lg:w-64
                  xl:w-72
                  object-contain
                "
              />
            </div>
          </div>
        ))}
      </div>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-6">
        {sliderData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 w-2 rounded-full ${
              currentSlide === index ? "bg-[#00927c]" : "bg-gray-400/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeaderSlider;
