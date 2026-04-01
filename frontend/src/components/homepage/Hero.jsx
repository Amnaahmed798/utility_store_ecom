import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, ArrowRight, Flame, Zap } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Banner slides for Flash Sales / Black Friday
  const slides = [
    {
      id: 1,
      title: 'Flash Sale',
      subtitle: 'Up to 50% off on electronics',
      cta: 'Shop Now',
      link: '/deals',
      gradient: 'from-red-500 to-orange-500',
      icon: '⚡',
    },
    {
      id: 2,
      title: 'Black Friday',
      subtitle: 'Biggest sale of the year',
      cta: 'Explore Deals',
      link: '/deals',
      gradient: 'from-purple-600 to-pink-600',
      icon: '🔥',
    },
    {
      id: 3,
      title: 'Summer Collection',
      subtitle: 'New arrivals with free shipping',
      cta: 'View Collection',
      link: '/products',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '🌞',
    },
  ];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Flash sale countdown
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Sponsored / New Arrival products
  const newArrivals = [
    {
      id: 1,
      name: 'Wireless Earbuds Pro',
      price: 79.99,
      originalPrice: 129.99,
      image: '🎧',
      sold: 85,
      total: 100,
    },
    {
      id: 2,
      name: 'Smart Watch Series 5',
      price: 299.99,
      originalPrice: 399.99,
      image: '⌚',
      sold: 120,
      total: 150,
    },
    {
      id: 3,
      name: '4K Action Camera',
      price: 199.99,
      originalPrice: 299.99,
      image: '📷',
      sold: 45,
      total: 80,
    },
  ];

  return (
    <section className="bg-white py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar - Already separate component, but for this Hero we assume Sidebar is placed elsewhere in parent */}

          {/* Center Image Slider */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg" style={{ minHeight: '400px' }}>
              <AnimatePresence mode="wait">
                {slides.map(
                  (slide, index) =>
                    index === currentSlide && (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.6 }}
                        className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}
                      >
                        <div className="h-full flex flex-col justify-center items-start px-8 lg:px-16 text-white">
                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                          >
                            <div className="text-6xl mb-4">{slide.icon}</div>
                            <h2 className="text-3xl lg:text-5xl font-bold mb-4">{slide.title}</h2>
                            <p className="text-lg lg:text-xl mb-8 text-white/90 max-w-lg">
                              {slide.subtitle}
                            </p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                          >
                            <Link
                              to={slide.link}
                              className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transform transition-all duration-300 shadow-lg"
                            >
                              {slide.cta}
                              <ArrowRight size={20} />
                            </Link>
                          </motion.div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
                          <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                          <div className="absolute bottom-20 right-40 w-48 h-48 bg-white rounded-full blur-2xl"></div>
                        </div>
                      </motion.div>
                    )
                  )}
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white p-2 rounded-full transition-all hidden md:block"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white p-2 rounded-full transition-all hidden md:block"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar (Grid) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {/* Flash Sale Timer Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-2 mb-4">
                <Flame className="text-2xl" />
                <h3 className="font-bold text-lg">Flash Sale</h3>
              </div>
              <p className="mb-4 text-white/90 text-sm">Ends in:</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs text-white/80">H</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs text-white/80">M</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs text-white/80">S</div>
                </div>
              </div>
              <Link
                to="/deals"
                className="block w-full text-center bg-white text-red-600 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Shop Deals
              </Link>
            </motion.div>

            {/* New Arrivals / Sponsored Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 flex-1 overflow-auto"
            >
              <div className="flex items-center gap-2 mb-4">
                <Zap className="text-yellow-500" size={20} />
                <h3 className="font-bold text-gray-900 text-lg">New Arrivals</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Just landed! Check out these latest products.</p>

              <div className="space-y-4">
                {newArrivals.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="flex gap-3 p-3 bg-gray-50 rounded-xl hover:bg-primary-50 hover:shadow-md transition-all group"
                  >
                    <div className="bg-white rounded-lg p-3 text-4xl shadow-sm flex-shrink-0">
                      {product.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1 truncate group-hover:text-primary-600 transition-colors">
                        {product.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-base font-bold text-red-600">${product.price}</span>
                        <span className="text-xs text-gray-500 line-through">${product.originalPrice}</span>
                      </div>
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-orange-500 h-1.5 rounded-full"
                          style={{ width: `${(product.sold / product.total) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {product.sold}/{product.total} sold
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/products"
                className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
              >
                View All <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
