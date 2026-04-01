import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiMenu, FiLogIn, FiPackage, FiMapPin, FiShoppingBag } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../../context/AuthContext';
import { useStore } from '../../../context/StoreContext';
import { useLocation } from '../../../context/LocationContext';
import { getProductsByStore } from '../../../data/products';

const MainHeader = ({ onMobileMenuToggle, mobileMenuOpen }) => {
  const { user, isAuthenticated } = useAuth();
  const { activeStore, setStore } = useStore();
  const { userLocation } = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef(null);

  const products = getProductsByStore(activeStore);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered);
    setShowSearchResults(true);
  };

  const handleSearchResultClick = (productId) => {
    navigate(`/product/${productId}`);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  const stores = [
    { id: 'general', name: 'All Store', icon: '🛒' },
    { id: 'grocery', name: 'FreshMart', icon: '🥬' },
    { id: 'sports', name: 'SportsZone', icon: '⚽' },
    { id: 'stationery', name: 'StationeryHub', icon: '📚' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-md">
      {/* Top Bar - E-commerce Style with Moving Text */}
      <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 text-gray-800 py-2 overflow-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden flex-1">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-2">
              <span className="text-xs sm:text-sm font-semibold">🚚 Free Delivery on orders over Rs. 1500</span>
              <span className="text-xs sm:text-sm font-semibold">•</span>
              <span className="text-xs sm:text-sm font-semibold">📦 Same Day Delivery Available</span>
              <span className="text-xs sm:text-sm font-semibold">•</span>
              <span className="text-xs sm:text-sm font-semibold">💳 Cash on Delivery Available</span>
              <span className="text-xs sm:text-sm font-semibold">•</span>
              <span className="text-xs sm:text-sm font-semibold">🚚 Free Delivery on orders over Rs. 1500</span>
              <span className="text-xs sm:text-sm font-semibold">•</span>
              <span className="text-xs sm:text-sm font-semibold">📦 Same Day Delivery Available</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs ml-4 flex-shrink-0">
            <a href="/track-order" className="hover:underline whitespace-nowrap">Track Order</a>
            <span>|</span>
            <a href="/contact" className="hover:underline whitespace-nowrap">Help</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3">
        <div className="flex items-center justify-between gap-3">

          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2 flex-shrink-0">
            <img src="/assets/logo1.png" alt="Easy Mart" className="w-14 h-14 sm:w-20 sm:h-20 object-contain" />
            <div className="hidden sm:block">
              <h1 className="text-lg sm:text-xl font-black text-orange-600 leading-none">Easy Mart</h1>
              <p className="text-[10px] text-gray-500 font-medium">Your Neighborhood Store</p>
            </div>
          </Link>

          {/* Search Bar - Imtiaz Style */}
          <div className="flex-1 max-w-xl hidden sm:block" ref={searchRef}>
            <form onSubmit={handleSearch} className="flex items-center border-2 border-orange-200 rounded-full overflow-hidden focus-within:border-orange-500 transition-colors bg-gray-50">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.length > 0 && setShowSearchResults(true)}
                className="flex-1 px-4 py-2.5 text-sm outline-none text-gray-700 placeholder:text-gray-400 bg-transparent"
              />
              <button type="submit" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 font-bold text-sm hover:from-orange-600 hover:to-orange-700 transition-all flex items-center gap-2">
                <FiSearch size={16} />
                Search
              </button>
            </form>

            {/* Search Results Dropdown */}
            <AnimatePresence>
              {showSearchResults && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-full max-w-md bg-white shadow-2xl border border-gray-200 rounded-lg py-2 z-[99999] max-h-96 overflow-y-auto"
                >
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-500">Search Results ({searchResults.length})</p>
                  </div>
                  {searchResults.slice(0, 8).map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleSearchResultClick(product.id)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                      <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-orange-600 font-bold">Rs. {product.price.toLocaleString()}</p>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Search Toggle */}
            <button className="sm:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg">
              <FiSearch size={20} />
            </button>

            {/* Login Button */}
            {isAuthenticated && user ? (
              <Link to="/account" className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-sm font-medium">{user.name || 'Account'}</span>
              </Link>
            ) : (
              <Link to="/login" className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-4 py-2 rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg">
                <FiLogIn size={16} />
                Login
              </Link>
            )}

            {/* Cart Button */}
            <Link to="/cart" className="flex items-center gap-2 bg-orange-100 hover:bg-orange-200 text-orange-600 px-3 sm:px-4 py-2 rounded-full font-bold text-sm transition-all">
              <FiShoppingCart size={18} />
              <span className="hidden sm:block font-medium">Cart</span>
              <span className="bg-orange-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">0</span>
            </Link>

            {/* Shops Link */}
            <Link to="/shops" className="hidden sm:flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-600 px-4 py-2 rounded-full font-bold text-sm transition-all">
              <FiShoppingBag size={18} />
              <span className="font-medium">Shops</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="sm:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => onMobileMenuToggle(!mobileMenuOpen)}
            >
              <FiMenu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="sm:hidden mt-0" ref={searchRef}>
          <form onSubmit={handleSearch} className="flex items-center border-2 border-orange-200 rounded-full overflow-hidden focus-within:border-orange-500 transition-colors bg-gray-50">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.length > 0 && setShowSearchResults(true)}
              className="flex-1 px-4 py-2.5 text-sm outline-none text-gray-700 placeholder:text-gray-400 bg-transparent"
            />
            <button type="submit" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2.5 font-bold text-sm">
              <FiSearch size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Location Display - Below Top Bar */}
      {userLocation && (
        <div className="bg-orange-50 border-b border-orange-100">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2">
            <button
              onClick={() => navigate('/location-permission', { state: { isChange: true } })}
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-orange-600 transition-colors"
            >
              <FiMapPin className="w-4 h-4 text-orange-600 flex-shrink-0" />
              <span className="font-medium truncate">
                {userLocation.address}
              </span>
              <span className="text-orange-600 font-bold">·</span>
              <span className="text-gray-500 truncate hidden sm:inline">
                {userLocation.landmark}
              </span>
              <span className="text-xs text-orange-600 font-semibold ml-2 whitespace-nowrap">
                Change
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Store Selector Tabs - Imtiaz Style */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-2 min-w-max">
            {stores.map((store) => (
              <button
                key={store.id}
                onClick={() => setStore(store.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm transition-all border-2 ${
                  activeStore === store.id
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white border-orange-500 shadow-md'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-orange-300 hover:bg-orange-50'
                }`}
              >
                <span className="text-lg">{store.icon}</span>
                <span>{store.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default MainHeader;
