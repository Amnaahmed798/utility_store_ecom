import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import { useStore } from '../../context/StoreContext';

const HeroSlider = () => {
  const { activeStore } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const isSportsZone = activeStore === 'sports';
  const isStationeryHub = activeStore === 'stationery';

  // Slider data based on store
  const slides = isSportsZone
    ? [
        {
          id: 1,
          title: 'Premium Cricket Gear',
          subtitle: 'Professional Quality Equipment',
          description: 'Elevate your game with our premium collection of cricket bats, balls, and protective gear.',
          cta: 'Shop Cricket',
          link: '/category/cricket',
          image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-green-600/90 via-emerald-700/80 to-teal-800/90',
          highlight: 'Up to 40% OFF',
        },
        {
          id: 2,
          title: 'Sports Shoes Collection',
          subtitle: 'Performance Meets Style',
          description: 'Step up your game with our range of athletic footwear designed for champions.',
          cta: 'Explore Shoes',
          link: '/category/sports-shoes',
          image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-blue-600/90 via-indigo-700/80 to-purple-800/90',
          highlight: 'New Arrivals',
        },
        {
          id: 3,
          title: 'Fitness Equipment',
          subtitle: 'Train Like a Pro',
          description: 'Complete range of fitness gear for your home gym and professional training.',
          cta: 'Shop Fitness',
          link: '/category/fitness',
          image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-orange-600/90 via-red-700/80 to-rose-800/90',
          highlight: 'Free Shipping',
        },
        {
          id: 4,
          title: 'Team Sports Essentials',
          subtitle: 'Football, Basketball & More',
          description: 'Everything you need for team sports - from balls to jerseys and accessories.',
          cta: 'View Collection',
          link: '/products',
          image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-cyan-600/90 via-blue-700/80 to-indigo-800/90',
          highlight: 'Best Sellers',
        },
      ]
    : isStationeryHub
    ? [
        {
          id: 1,
          title: 'Premium Notebooks',
          subtitle: 'Write Your Story',
          description: 'Discover our collection of premium notebooks and journals for every purpose.',
          cta: 'Shop Notebooks',
          link: '/category/notebooks',
          image: 'https://images.unsplash.com/photo-1531346878377-a513bc95ba0d?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-blue-600/90 via-indigo-700/80 to-purple-800/90',
          highlight: 'Buy 2 Get 1',
        },
        {
          id: 2,
          title: 'Art & Craft Supplies',
          subtitle: 'Unleash Your Creativity',
          description: 'Professional-grade art supplies for artists, students, and hobbyists.',
          cta: 'Explore Art',
          link: '/category/art-supplies',
          image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-pink-600/90 via-rose-700/80 to-red-800/90',
          highlight: 'Up to 50% OFF',
        },
        {
          id: 3,
          title: 'Office Essentials',
          subtitle: 'Productivity Redefined',
          description: 'Everything you need for a productive workspace - from pens to organizers.',
          cta: 'Shop Office',
          link: '/category/office',
          image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-emerald-600/90 via-teal-700/80 to-cyan-800/90',
          highlight: 'Bulk Discounts',
        },
        {
          id: 4,
          title: 'Writing Instruments',
          subtitle: 'Precision in Every Stroke',
          description: 'Premium pens, pencils, and markers for writing and drawing enthusiasts.',
          cta: 'View Pens',
          link: '/category/pens',
          image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-amber-600/90 via-orange-700/80 to-red-800/90',
          highlight: 'Premium Collection',
        },
      ]
    : [
        {
          id: 1,
          title: 'Sports & Stationery',
          subtitle: 'Quality Products, Best Prices',
          description: 'Your one-stop shop for premium sports gear and stationery items.',
          cta: 'Shop Now',
          link: '/products',
          image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-[#1e40af]/90 via-blue-700/80 to-[#1e3a8a]/90',
          highlight: 'Mega Sale',
        },
        {
          id: 2,
          title: 'Cricket Collection',
          subtitle: 'For the Love of the Game',
          description: 'Complete cricket gear for players of all levels.',
          cta: 'Explore Cricket',
          link: '/category/cricket',
          image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-green-600/90 via-emerald-700/80 to-teal-800/90',
          highlight: 'Pro Gear',
        },
        {
          id: 3,
          title: 'Student Essentials',
          subtitle: 'Everything for School',
          description: 'Notebooks, pens, bags - all you need for academic success.',
          cta: 'Shop Student',
          link: '/category/stationery',
          image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=1920&q=80',
          gradient: 'from-purple-600/90 via-pink-700/80 to-rose-800/90',
          highlight: 'Back to School',
        },
      ];

  // Auto-advance slides
  useEffect(() => {
    if (isHovering) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isHovering, slides.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length]);

  // Touch handlers for swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    } else if (isRightSwipe) {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section
      className="relative w-full h-[500px] sm:h-[550px] lg:h-[600px] overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[currentSlide].image})`,
            }}
          >
            {/* Overlay Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient}`}></div>
            
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }}></div>
            </div>
          </div>

          {/* Content Container */}
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-white space-y-6"
              >
                {/* Highlight Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
                    isSportsZone
                      ? 'bg-green-500/20 border border-green-400/50 text-green-300'
                      : isStationeryHub
                      ? 'bg-blue-500/20 border border-blue-400/50 text-blue-300'
                      : 'bg-[#ff3e1d]/20 border border-[#ff3e1d]/50 text-[#ff3e1d]'
                  } backdrop-blur-sm`}
                >
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
                  {slides[currentSlide].highlight}
                </motion.div>

                {/* Title */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight">
                  {slides[currentSlide].title}
                </h1>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-xl sm:text-2xl lg:text-3xl font-bold text-white/90"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed"
                >
                  {slides[currentSlide].description}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <Link
                    to={slides[currentSlide].link}
                    className={`group inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl ${
                      isSportsZone
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white shadow-green-500/30'
                        : isStationeryHub
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 text-white shadow-blue-500/30'
                        : 'bg-white hover:bg-gray-100 text-gray-900 shadow-white/30'
                    }`}
                  >
                    {slides[currentSlide].cta}
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={22} />
                  </Link>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg border-2 border-white/50 hover:bg-white/10 hover:border-white transition-all duration-300 text-white backdrop-blur-sm"
                  >
                    View All
                  </Link>
                </motion.div>
              </motion.div>

              {/* Decorative Elements - Right Side */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="hidden lg:flex justify-end items-center"
              >
                <div className="relative w-80 h-80">
                  {/* Animated Circles */}
                  <motion.div
                    animate={{
                      rotate: 360,
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute inset-0 border-2 border-white/20 rounded-full"
                  ></motion.div>
                  <motion.div
                    animate={{
                      rotate: -360,
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute inset-8 border-2 border-white/15 rounded-full"
                  ></motion.div>
                  <motion.div
                    animate={{
                      rotate: 360,
                      scale: [1, 1.15, 1],
                    }}
                    transition={{
                      rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute inset-16 border-2 border-white/10 rounded-full"
                  ></motion.div>
                  
                  {/* Center Glow */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 p-3 lg:p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white transition-all duration-300 hover:scale-110 group"
        aria-label="Previous slide"
      >
        <FiChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 p-3 lg:p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white transition-all duration-300 hover:scale-110 group"
        aria-label="Next slide"
      >
        <FiChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </motion.button>

      {/* Slide Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            className="group flex items-center gap-2"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentSlide
                  ? 'w-12 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
            ></div>
            {index === currentSlide && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="text-white text-sm font-bold overflow-hidden whitespace-nowrap"
              >
                {index + 1}
              </motion.span>
            )}
          </button>
        ))}
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20"
      >
        <motion.div
          key={currentSlide}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 6, ease: 'linear' }}
          className={`h-full ${
            isSportsZone
              ? 'bg-gradient-to-r from-green-400 to-emerald-400'
              : isStationeryHub
              ? 'bg-gradient-to-r from-blue-400 to-indigo-400'
              : 'bg-gradient-to-r from-[#ff3e1d] to-orange-400'
          }`}
        ></motion.div>
      </motion.div>

      {/* Slide Counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="absolute top-6 right-6 z-20 text-white/60 text-sm font-bold"
      >
        <span className="text-white text-lg">{String(currentSlide + 1).padStart(2, '0')}</span>
        <span className="mx-2">/</span>
        <span>{String(slides.length).padStart(2, '0')}</span>
      </motion.div>
    </section>
  );
};

export default HeroSlider;
