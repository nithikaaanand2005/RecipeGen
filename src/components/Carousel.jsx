import Slider from "react-slick";
import "./Carousel.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';

const slides = [
  { 
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Discover World Flavors" 
  },
  { 
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Cook with Passion" 
  },
  { 
    src: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Delicious Home Cooking" 
  },
  { 
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Spice Up Your Kitchen" 
  },
  { 
    src: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Fresh & Healthy Meals" 
  },
  { 
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Fresh Ingredients" 
  },
  { 
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&h=1080&fit=crop&crop=center", 
    caption: "Artisan Baking" 
  },
];

export default function Carousel() {
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 900,
    pauseOnHover: true,
    fade: true,
    adaptiveHeight: true,
    accessibility: true,
    swipeToSlide: true,
    touchThreshold: 5,
  };
  return (
    <div style={{ position: 'relative' }}>
      <Slider {...settings} className="hero-slider pro-slider">
        {slides.map((slide, i) => (
          <div key={i} className="pro-slide">
            <img src={slide.src} alt="" />
            <div className="slide-overlay">
              <div className="carousel-caption-bg"></div>
              <div className="slide-caption">
                <span>{slide.caption}</span>
              </div>
              <Link to="/recipe/52772" className="carousel-btn">Explore Recipes</Link>
            </div>
          </div>
        ))}
      </Slider>
      <div 
        className="scroll-indicator"
        onClick={() => {
          const homeElement = document.querySelector('.home');
          if (homeElement) {
            homeElement.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        title="Scroll down to explore"
      ></div>
    </div>
  );
}
