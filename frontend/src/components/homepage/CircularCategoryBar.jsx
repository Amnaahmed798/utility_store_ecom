import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CircularCategoryBar = () => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const categories = [
    { name: 'All', emoji: '🌟', color: 'bg-gray-800', path: '/products' },
    { name: 'Phones', emoji: '📱', color: 'bg-blue-500', path: '/category/phones' },
    { name: 'Laptops', emoji: '💻', color: 'bg-purple-500', path: '/category/laptops' },
    { name: 'Fashion', emoji: '👕', color: 'bg-pink-500', path: '/category/fashion' },
    { name: 'Shoes', emoji: '👟', color: 'bg-orange-500', path: '/category/shoes' },
    { name: 'Watches', emoji: '⌚', color: 'bg-yellow-600', path: '/category/watches' },
    { name: 'Cameras', emoji: '📷', color: 'bg-green-500', path: '/category/cameras' },
    { name: 'Gaming', emoji: '🎮', color: 'bg-indigo-500', path: '/category/gaming' },
    { name: 'Home', emoji: '🏠', color: 'bg-teal-500', path: '/category/home' },
    { name: 'Beauty', emoji: '💄', color: 'bg-red-500', path: '/category/beauty' },
    { name: 'Sports', emoji: '⚽', color: 'bg-emerald-500', path: '/category/sports' },
    { name: 'Books', emoji: '📚', color: 'bg-amber-600', path: '/category/books' },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth / 2;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setShowLeftArrow(scrollRef.current.scrollLeft > 0);
      setShowRightArrow(
        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      );
    }
  };

  return (
    <div className="relative py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Shop by Category</h2>

        <div className="relative flex items-center">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors hidden md:flex"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Categories Scrollable Container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <Link
                  to={category.path}
                  className="flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-2xl hover:shadow-lg transition-all bg-white border border-gray-200 hover:border-primary-200"
                >
                  <div className={`${category.color} text-white rounded-full p-4 text-2xl`}>
                    {category.emoji}
                  </div>
                  <span className="text-xs font-medium text-gray-700 text-center whitespace-nowrap">
                    {category.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors hidden md:flex"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Hide scrollbar styles */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default CircularCategoryBar;
