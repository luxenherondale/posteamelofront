import React, { useState, useEffect, useRef } from 'react';

/**
 * Reusable Carousel component for displaying slideshows
 * @param {Array} slides - Array of slide objects with content and optional caption
 * @param {boolean} autoPlay - Whether to automatically advance slides
 * @param {number} interval - Time between slides in ms when autoPlay is true
 * @param {boolean} showIndicators - Whether to show slide indicators
 * @param {boolean} showArrows - Whether to show navigation arrows
 * @param {boolean} showCaptions - Whether to show slide captions
 * @param {string} className - Additional CSS classes
 */
const Carousel = ({
  slides = [],
  autoPlay = false,
  interval = 5000,
  showIndicators = true,
  showArrows = true,
  showCaptions = true,
  className = '',
  ...props
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef(null);
  const totalSlides = slides.length;

  // Handle next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  // Handle previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Set up autoplay
  useEffect(() => {
    if (autoPlay && !isPaused) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, interval);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, interval, isPaused, totalSlides]);

  // Pause autoplay on hover
  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  // Resume autoplay on mouse leave
  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  // Don't render if no slides
  if (!slides || slides.length === 0) {
    return null;
  }

  return (
    <div 
      className={`carousel ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`carousel-item ${index === currentSlide ? 'active' : ''}`}
            aria-hidden={index !== currentSlide}
          >
            {typeof slide === 'string' ? (
              // If slide is just a string (image URL)
              <img 
                src={slide} 
                alt={`Slide ${index + 1}`} 
                className="carousel-image"
              />
            ) : (
              // If slide is an object with content and caption
              <>
                <div className="carousel-content">
                  {slide.content}
                </div>
                {showCaptions && slide.caption && (
                  <div className="carousel-caption">
                    {slide.caption}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      {showArrows && totalSlides > 1 && (
        <>
          <button 
            className="carousel-control carousel-control-prev" 
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <span className="carousel-control-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </span>
          </button>
          <button 
            className="carousel-control carousel-control-next" 
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <span className="carousel-control-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
          </button>
        </>
      )}

      {/* Slide indicators */}
      {showIndicators && totalSlides > 1 && (
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`carousel-indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
