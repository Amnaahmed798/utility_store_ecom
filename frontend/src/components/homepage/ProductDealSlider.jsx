import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useStore } from '../../context/StoreContext';

const ProductDealSlider = () => {
  const { activeStore } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);

  // Ads folder se images
  const slides = [
    '/assets/ads/ad1.png',
    '/assets/ads/ad2.png',
    '/assets/ads/ad3.png',
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className={`py-16 ${activeStore === 'sports' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className={`${activeStore === 'sports' ? 'text-green-400' : 'text-primary-600'} font-bold text-sm uppercase tracking-widest block mb-2`}>
            Special Offers
          </span>
          <h2 className={`text-4xl font-black ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
            Deal of the <span className={activeStore === 'sports' ? 'text-green-400' : 'text-primary-600'}>Day</span>
          </h2>
        </motion.div>

        {/* Image Slider */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <img
                src={slides[activeSlide]}
                alt={`Deal Slide ${activeSlide + 1}`}
                className="w-full h-[400px] md:h-[500px] object-cover"
                onError={(e) => {
                  // Fallback agar image na mile
                  e.target.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80';
                }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white transition-all hover:scale-110 z-20"
          >
            <FiChevronLeft size={24} className="text-gray-900" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white transition-all hover:scale-110 z-20"
          >
            <FiChevronRight size={24} className="text-gray-900" />
          </button>

          {/* Navigation Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === activeSlide
                    ? 'w-8 h-3 bg-white'
                    : 'w-3 h-3 bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDealSlider;
