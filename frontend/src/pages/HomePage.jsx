import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTruck, FiShield, FiHeadphones } from 'react-icons/fi';
import { useStore } from '../context/StoreContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { getProductsByStore, storeCategories } from '../data/products.js';
import ProductCard from '../components/ui/ProductCard.jsx';
import FeaturedShops from '../components/homepage/FeaturedShops.jsx';

const HomePage = () => {
  const { activeStore } = useStore();
  const { addToCart } = useCart();
  const { success } = useToast();
  const navigate = useNavigate();

  const isGrocery = activeStore === 'grocery';
  const isSportsZone = activeStore === 'sports';
  const isStationeryHub = activeStore === 'stationery';

  const filteredProducts = getProductsByStore(activeStore);
  const dynamicCategories = storeCategories[activeStore] || storeCategories.general;

  const getThemeColors = () => {
    if (isGrocery) return {
      primary: 'from-green-500 to-green-600',
      secondary: 'from-emerald-400 to-emerald-500',
      bg: 'bg-green-50',
      text: 'text-green-600',
      border: 'border-green-200'
    };
    if (isSportsZone) return {
      primary: 'from-green-600 to-green-700',
      secondary: 'from-emerald-500 to-emerald-600',
      bg: 'bg-green-50',
      text: 'text-green-600',
      border: 'border-green-200'
    };
    if (isStationeryHub) return {
      primary: 'from-blue-600 to-blue-700',
      secondary: 'from-indigo-500 to-indigo-600',
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      border: 'border-blue-200'
    };
    return {
      primary: 'from-orange-500 to-orange-600',
      secondary: 'from-amber-400 to-amber-500',
      bg: 'bg-orange-50',
      text: 'text-orange-600',
      border: 'border-orange-200'
    };
  };

  const theme = getThemeColors();

  const handleAddToCart = (product) => {
    addToCart(product);
    success(`Added ${product.name} to cart!`);
  };

  // Promo banners data
  const promoBanners = [
    {
      id: 1,
      title: 'Fresh Groceries',
      subtitle: 'Up to 30% OFF',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
      bg: 'from-green-500 to-emerald-600',
      link: '/category/grocery'
    },
    {
      id: 2,
      title: 'Sports Equipment',
      subtitle: 'Best Prices',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80',
      bg: 'from-green-600 to-green-800',
      link: '/category/sports'
    },
    {
      id: 3,
      title: 'Stationery Sale',
      subtitle: 'Buy 2 Get 1 FREE',
      image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80',
      bg: 'from-blue-600 to-indigo-700',
      link: '/category/stationery'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Slider - Imtiaz Style */}
      <section className="bg-white py-4">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {promoBanners.map((banner, idx) => (
              <Link
                key={banner.id}
                to={banner.link}
                className={`relative h-40 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br ${banner.bg} group`}
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="relative z-10 p-4 sm:p-6 h-full flex flex-col justify-end">
                  <h3 className="text-white text-xl sm:text-3xl font-black uppercase drop-shadow-lg">{banner.title}</h3>
                  <p className="text-white/90 text-sm sm:text-lg font-bold mt-1">{banner.subtitle}</p>
                  <div className="flex items-center gap-2 text-white text-sm font-bold mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop Now <FiArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* USP Features */}
      <section className="bg-white border-b border-gray-100 py-4 sticky top-[140px] z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {[
              { icon: FiTruck, title: 'Free Delivery', desc: 'Orders over Rs. 1500', color: 'text-orange-600', bg: 'bg-orange-100' },
              { icon: FiShield, title: 'Secure Payment', desc: '100% secure', color: 'text-blue-600', bg: 'bg-blue-100' },
              { icon: FiHeadphones, title: '24/7 Support', desc: 'Dedicated support', color: 'text-green-600', bg: 'bg-green-100' },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl bg-gray-50 hover:bg-white transition-colors">
                <div className={`${feature.bg} p-2 sm:p-2.5 rounded-full flex-shrink-0`}>
                  <feature.icon className={`${feature.color}`} size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-gray-900">{feature.title}</h4>
                  <p className="text-[10px] sm:text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid - Imtiaz Style */}
      <section className="py-6 sm:py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-2xl font-black text-gray-900">Shop by Category</h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">Browse our popular categories</p>
            </div>
            <Link to="/categories" className={`text-sm font-bold ${theme.text} flex items-center gap-1 hover:underline`}>
              View All <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
            {dynamicCategories.slice(0, 8).map((cat, index) => (
              <Link
                key={index}
                to={cat.link}
                className="group flex flex-col items-center p-3 sm:p-4 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-orange-200"
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${cat.color} rounded-full flex items-center justify-center text-2xl sm:text-3xl mb-2 sm:mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-[10px] sm:text-xs text-center text-gray-700 group-hover:text-orange-600 transition-colors line-clamp-2">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className={`bg-gradient-to-r ${theme.primary} rounded-2xl sm:rounded-3xl p-4 sm:p-8 relative overflow-hidden`}
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-white text-center md:text-left">
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold uppercase inline-flex items-center gap-2">
                  🔥 Flash Sale
                </span>
                <h2 className="text-2xl sm:text-4xl font-black mt-2 mb-1 drop-shadow-lg">MEGA SALE</h2>
                <p className="text-white/90 text-sm sm:text-lg font-medium">Up to 50% OFF on Selected Items</p>
              </div>
              <Link to="/products" className="bg-white text-orange-600 px-6 sm:px-8 py-3 rounded-full font-black uppercase text-sm sm:text-base hover:scale-105 transition-transform shadow-lg whitespace-nowrap">
                Shop Now →
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-24 -mb-24 blur-2xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-6 sm:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-2xl font-black text-gray-900">Best Sellers</h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">Our most popular products</p>
            </div>
            <Link to="/products" className={`text-sm font-bold ${theme.text} flex items-center gap-1 hover:underline`}>
              View All <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {filteredProducts.slice(0, 10).map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(`/product/${product.id}`)}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Shops Section */}
      <FeaturedShops />

      {/* Download App Banner */}
      <section className="py-6 sm:py-8">
        <div className="max-w-4xl mx-auto px-3 sm:px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-10 relative overflow-hidden"
          >
            <div className="relative z-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Download Our App</h2>
              <p className="text-gray-300 text-sm sm:text-base mb-4">Get exclusive deals and shop on the go!</p>
              <div className="flex items-center justify-center gap-3">
                <button className="bg-white text-gray-900 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2">
                  📱 Android
                </button>
                <button className="bg-white text-gray-900 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2">
                  🍎 iOS
                </button>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/20 rounded-full -mr-24 -mt-24 blur-3xl"></div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
