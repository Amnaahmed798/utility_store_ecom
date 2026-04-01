import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { useStore } from '../../context/StoreContext';

const InteractiveTestimonials = () => {
  const { activeStore } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      role: 'Professional Cricketer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      review: 'Amazing quality cricket gear! The bat I purchased has excellent balance and the shoes provide perfect grip. Highly recommended for serious players.',
    },
    {
      id: 2,
      name: 'Priya Patel',
      role: 'Fitness Trainer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      review: 'Best fitness equipment I have ever purchased. The yoga mats are durable and the resistance bands are perfect for home workouts. Great value for money!',
    },
    {
      id: 3,
      name: 'Arjun Verma',
      role: 'Student',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      review: 'Excellent stationery collection! The notebooks are premium quality and the pens write smoothly. Perfect for college. Fast delivery too!',
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      role: 'Artist',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      review: 'As a professional artist, I am very particular about art supplies. The color pencils and brushes from NB Sports are top-notch. Absolutely love them!',
    },
    {
      id: 5,
      name: 'Vikram Singh',
      role: 'Football Coach',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      review: 'Bought footballs for my academy. Excellent quality, perfect size and weight. The students love playing with these. Will definitely order again!',
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className={`py-16 ${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Column - Big Review Card */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className={`${activeStore === 'sports' ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-8 md:p-12 shadow-2xl border-2 ${activeStore === 'sports' ? 'border-gray-700' : 'border-gray-100'}`}
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={28} />
                  ))}
                </div>

                <blockquote className={`text-1xl md:text-1xl font-medium leading-relaxed mb-8 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                  "{testimonials[activeIndex].review}"
                </blockquote>

                <div className={`border-t ${activeStore === 'sports' ? 'border-gray-700' : 'border-gray-200'} mb-8`}></div>

                <div className="flex items-center gap-4">
                  <motion.img
                    key={`avatar-${activeIndex}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-primary-600"
                  />
                  <div>
                    <motion.h4
                      key={`name-${activeIndex}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className={`text-xl font-bold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}
                    >
                      {testimonials[activeIndex].name}
                    </motion.h4>
                    <motion.p
                      key={`role-${activeIndex}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className={`${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                      {testimonials[activeIndex].role}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column - Text Content + Thumbnails */}
          <div className="order-1 lg:order-2">
            <div className="flex flex-col gap-6">
              
              {/* Section Heading */}
              <div className="text-left">
                <span className={`${activeStore === 'sports' ? 'text-green-400' : 'text-primary-600'} font-bold text-sm uppercase tracking-widest block mb-2`}>
                  Testimonials
                </span>
                <h3 className={`text-5xl font-black leading-tight ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                  What Our <span className={activeStore === 'sports' ? 'text-green-400' : 'text-primary-600'}>Customers</span> Say
                </h3>
              </div>

              {/* Text Content */}
              <div className="text-left">
                <p className={`text-sm leading-relaxed ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry`s standard dummy text ever since the 1500s.
                </p>
              </div>

              {/* Navigation & Thumbnails */}
              <div className="flex flex-col gap-4">
                {/* Navigation Arrows */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={prevTestimonial}
                    className={`p-4 rounded-full ${activeStore === 'sports' ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'} shadow-lg transition-all hover:scale-110`}
                  >
                    <FiChevronLeft size={24} />
                  </button>
                  <span className={`text-sm font-semibold ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {activeIndex + 1} / {testimonials.length}
                  </span>
                  <button
                    onClick={nextTestimonial}
                    className={`p-4 rounded-full ${activeStore === 'sports' ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'} shadow-lg transition-all hover:scale-110`}
                  >
                    <FiChevronRight size={24} />
                  </button>
                </div>

                {/* Horizontal Thumbnails */}
                <div className="flex items-center gap-4 flex-wrap justify-start">
                  {testimonials.map((testimonial, index) => (
                    <motion.button
                      key={testimonial.id}
                      onClick={() => setActiveIndex(index)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`relative transition-all duration-300 ${
                        activeIndex === index
                          ? 'ring-4 ring-primary-600 ring-offset-4'
                          : 'ring-2 ring-gray-300 ring-offset-2 hover:ring-primary-400'
                      } rounded-full`}
                    >
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className={`w-16 h-16 rounded-full object-cover transition-all duration-300 ${
                          activeIndex === index ? 'scale-110' : 'scale-100 opacity-70 hover:opacity-100'
                        }`}
                      />
                      {activeIndex === index && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center"
                        >
                          <FiStar className="text-white" size={12} />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InteractiveTestimonials;
