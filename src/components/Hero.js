import React, { useState, useEffect } from 'react';
import './Hero.css';
import hero1 from '../assests/hero1.jpeg';
import hero2 from '../assests/hero2.jpeg';
import hero3 from '../assests/hero3.jpeg';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: hero1,
      title: 'Welcome to Elysium',
      subtitle: 'Where Luxury Meets Atmosphere'
    },
    {
      image: hero2,
      title: 'Craft Cocktails',
      subtitle: 'Expertly Mixed by Our Master Bartenders'
    },
    {
      image: hero3,
      title: 'Live Entertainment',
      subtitle: 'Music That Sets the Perfect Mood'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero-container">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-content">
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <button className="cta-button">Book Your Table</button>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-navigation">
        <button className="nav-button prev" onClick={prevSlide}>
          ‹
        </button>
        <button className="nav-button next" onClick={nextSlide}>
          ›
        </button>
      </div>

      <div className="slide-indicator">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
