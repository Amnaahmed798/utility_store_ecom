import { motion } from 'framer-motion';
import { FiClock, FiTag, FiShoppingCart } from 'react-icons/fi';
import { useStore } from '../context/StoreContext';
import { getProductsByStore } from '../data/products';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const DealsPage = () => {
  const { activeStore } = useStore();
  const products = getProductsByStore(activeStore);
  const { addToCart } = useCart();
  const { success } = useToast();
  
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });

  // Countdown timer
  useState(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 45, seconds: 30 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealProducts = products.filter(p => p.badge === 'Sale' || p.badge?.includes('%') || p.originalPrice > p.price);

  return (
    <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Hero Banner with Countdown */}
      <div className={`${activeStore === 'sports' ? 'bg-gradient-to-r from-red-600 via-orange-600 to-red-600' : 'bg-gradient-to-r from-red-500 via-orange-500 to-red-500'} text-white py-20 relative overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <FiTag size={40} />
              <h1 className="text-5xl md:text-7xl font-black uppercase">Deals of the Day</h1>
              <FiTag size={40} />
            </div>
            <p className="text-xl text-white/90 mb-8">
              Huge discounts ending soon! Grab them before they're gone!
            </p>

            {/* Countdown Timer */}
            <div className="flex justify-center gap-4 md:gap-6">
              {[
                { value: timeLeft.hours, label: 'Hours' },
                { value: timeLeft.minutes, label: 'Minutes' },
                { value: timeLeft.seconds, label: 'Seconds' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 min-w-[120px] md:min-w-[150px]"
                >
                  <span className="block text-4xl md:text-6xl font-black tabular-nums">
                    {String(item.value).padStart(2, '0')}
                  </span>
                  <span className="text-sm md:text-base font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {dealProducts.length === 0 ? (
          <div className={`text-center py-20 ${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-xl`}>
            <p className={`text-xl ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
              No deals available right now. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {dealProducts.map((product, index) => {
              const discount = Math.round((1 - product.price / product.originalPrice) * 100);
              
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className={`${activeStore === 'sports' ? 'bg-gray-900 hover:bg-gray-800' : 'bg-white hover:bg-gray-50'} rounded-3xl overflow-hidden shadow-xl relative group cursor-pointer`}
                >
                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full font-black text-lg shadow-lg">
                      -{discount}% OFF
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <button className="absolute top-4 right-4 z-10 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110 hover:bg-red-50">
                    <FiTag className="text-red-500" size={20} />
                  </button>

                  {/* Product Image */}
                  <div className={`${activeStore === 'sports' ? 'bg-gray-800' : 'bg-gray-100'} p-8 h-64 flex items-center justify-center overflow-hidden`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className={`font-bold text-xl mb-3 line-clamp-1 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                      {product.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className={`text-lg line-through ${activeStore === 'sports' ? 'text-gray-500' : 'text-gray-400'}`}>
                        Rs. {product.originalPrice?.toLocaleString()}
                      </span>
                      <span className="text-3xl font-bold text-gray-900">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    </div>

                    {/* Add to Cart */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                        success(`Added ${product.name} to cart!`);
                      }}
                      className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 ${
                        activeStore === 'sports'
                          ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/50'
                          : 'bg-primary-600 text-white hover:bg-primary-700'
                      }`}
                    >
                      <FiShoppingCart /> Add to Cart
                    </button>
                  </div>

                  {/* Timer Bar */}
                  <div className="h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-pulse"></div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className={`mt-16 ${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'} rounded-3xl p-12 shadow-xl`}
        >
          <h2 className={`text-3xl font-black text-center mb-8 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
            Why Shop Our Deals?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '💰', title: 'Best Prices', desc: 'Lowest prices guaranteed' },
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over ₹500' },
              { icon: '🔄', title: 'Easy Returns', desc: '30-day return policy' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className={`text-xl font-bold mb-2 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                  {item.title}
                </h3>
                <p className={activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DealsPage;
