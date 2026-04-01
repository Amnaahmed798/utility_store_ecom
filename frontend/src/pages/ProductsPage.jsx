import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiFilter, FiGrid, FiList, FiSearch, FiX, FiShoppingCart } from 'react-icons/fi';
import { useStore } from '../context/StoreContext';
import { getProductsByStore } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ui/ProductCard';

const ProductsPage = () => {
  const { activeStore } = useStore();
  const { addToCart } = useCart();
  const { success } = useToast();
  const navigate = useNavigate();
  const products = getProductsByStore(activeStore);
  
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  // Filter and sort products
  const filteredProducts = products
    .filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Header Banner */}
      <div className={`${activeStore === 'sports' ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600' : 'bg-gradient-to-r from-primary-600 to-primary-500'} text-white py-12`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              {activeStore === 'sports' && 'Sports Collection'}
              {activeStore === 'stationery' && 'Stationery Essentials'}
              {activeStore === 'general' && 'All Products'}
            </h1>
            <p className={`text-lg ${activeStore === 'sports' ? 'text-green-100' : 'text-white/90'}`}>
              Discover our premium range of {activeStore === 'sports' ? 'sports equipment' : activeStore === 'stationery' ? 'stationery items' : 'products'}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-8 p-6 rounded-2xl ${activeStore === 'sports' ? 'bg-gray-900 border border-gray-800' : 'bg-white shadow-lg'}`}
        >
          <div className="flex flex-wrap gap-4 justify-between items-center">
            {/* Search */}
            <div className="flex-1 min-w-[250px]">
              <div className="relative">
                <FiSearch className={`absolute left-4 top-1/2 -translate-y-1/2 ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl ${
                    activeStore === 'sports' 
                      ? 'bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500' 
                      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                  } border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                />
              </div>
            </div>

            {/* Filters & View Toggle */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeStore === 'sports'
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FiFilter /> Filters
              </button>
              <div className={`flex rounded-xl overflow-hidden border ${activeStore === 'sports' ? 'border-gray-700' : 'border-gray-200'}`}>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 transition-all ${
                    viewMode === 'grid'
                      ? activeStore === 'sports' ? 'bg-green-600 text-white' : 'bg-primary-600 text-white'
                      : activeStore === 'sports' ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-600'
                  }`}
                >
                  <FiGrid />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 transition-all ${
                    viewMode === 'list'
                      ? activeStore === 'sports' ? 'bg-green-600 text-white' : 'bg-primary-600 text-white'
                      : activeStore === 'sports' ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-600'
                  }`}
                >
                  <FiList />
                </button>
              </div>
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="mt-4 flex items-center gap-3">
            <span className={`text-sm font-medium ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-4 py-2 rounded-lg ${
                activeStore === 'sports'
                  ? 'bg-gray-800 text-gray-300 border-gray-700'
                  : 'bg-white text-gray-700 border-gray-200'
              } border focus:outline-none focus:ring-2 focus:ring-primary-500`}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name: A-Z</option>
            </select>
            <span className={`text-sm ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredProducts.length} products found
            </span>
          </div>
        </motion.div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`mb-8 p-6 rounded-2xl ${activeStore === 'sports' ? 'bg-gray-900 border border-gray-800' : 'bg-white shadow-lg'}`}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className={`text-lg font-bold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>Filters</h3>
              <button onClick={() => setShowFilters(false)} className={activeStore === 'sports' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}>
                <FiX size={20} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Price Range */}
              <div>
                <h4 className={`text-sm font-semibold mb-3 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>Price Range</h4>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className={`w-full px-3 py-2 rounded-lg ${activeStore === 'sports' ? 'bg-gray-800 text-gray-300 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border`}
                    placeholder="Min"
                  />
                  <span className={activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}>to</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className={`w-full px-3 py-2 rounded-lg ${activeStore === 'sports' ? 'bg-gray-800 text-gray-300 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border`}
                    placeholder="Max"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className={`text-center py-20 rounded-2xl ${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'}`}>
            <p className={`text-lg ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`}>No products found.</p>
            <button
              onClick={() => { setSearchQuery(''); setPriceRange([0, 10000]); setSortBy('default'); }}
              className="mt-4 text-primary-600 hover:text-primary-700 font-semibold"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6' : 'space-y-4'}>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                {viewMode === 'grid' ? (
                  <ProductCard
                    product={product}
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                ) : (
                  <div
                    onClick={() => navigate(`/product/${product.id}`)}
                    className={`${activeStore === 'sports' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border rounded-xl p-4 flex gap-4 cursor-pointer hover:shadow-lg transition-all`}
                  >
                    <div className="bg-gray-100 p-4 h-32 w-32 flex-shrink-0 flex items-center justify-center overflow-hidden rounded-lg">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <h3 className={`font-semibold mb-2 text-lg text-gray-900`}>
                          {product.name}
                        </h3>
                        <p className="text-2xl font-bold text-gray-900">Rs. {product.price.toLocaleString()}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                          success(`Added ${product.name} to cart!`);
                        }}
                        className="bg-[#ff3e1d] hover:bg-[#e63717] text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                      >
                        <FiShoppingCart />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
