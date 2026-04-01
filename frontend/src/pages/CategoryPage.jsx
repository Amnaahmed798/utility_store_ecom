import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiShoppingCart, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { getProductsByStore, storeCategories } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const CategoryPage = () => {
  const { category } = useParams();
  const { activeStore } = useStore();
  const { addToCart } = useCart();
  const { success } = useToast();
  const [expandedCategories, setExpandedCategories] = useState({});

  const toggleCategory = (catName) => {
    setExpandedCategories(prev => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  // Get all products for active store
  const allProducts = getProductsByStore(activeStore);

  // Filter by category (match category name or subcategory)
  const products = allProducts.filter(product => {
    if (!category) return false;
    
    const normalizedCategory = category.replace(/-/g, ' ').toLowerCase();
    
    // Direct match
    if (product.subcategory === category || product.category === category) {
      return true;
    }
    
    // Partial match for subcategories (e.g., "A4 Notebooks" matches "notebooks")
    if (product.name && product.name.toLowerCase().includes(normalizedCategory)) {
      return true;
    }
    
    // Match parent category (e.g., "A4 Notebooks" → "notebooks")
    if (normalizedCategory.includes('notebook') && product.subcategory === 'notebooks') return true;
    if (normalizedCategory.includes('diar') && (product.subcategory === 'notebooks' || product.name.toLowerCase().includes('diar'))) return true;
    if (normalizedCategory.includes('planner') && (product.subcategory === 'notebooks' || product.name.toLowerCase().includes('planner'))) return true;
    if (normalizedCategory.includes('notepad') && product.name.toLowerCase().includes('note')) return true;
    if (normalizedCategory.includes('sticky') && product.name.toLowerCase().includes('sticky')) return true;
    if (normalizedCategory.includes('pen') && product.subcategory === 'writing') return true;
    if (normalizedCategory.includes('pencil') && product.subcategory === 'writing') return true;
    if (normalizedCategory.includes('art') && product.subcategory === 'art') return true;
    if (normalizedCategory.includes('office') && product.subcategory === 'office') return true;
    if (normalizedCategory.includes('craft') && product.subcategory === 'craft') return true;
    
    return false;
  });

  // Category images for display
  const categoryImages = {
    'notebooks': 'https://images.unsplash.com/photo-1531346878377-a513bc95ba0d?auto=format&fit=crop&w=600&q=80',
    'writing': 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80',
    'art': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
    'office': 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=600&q=80',
    'craft': 'https://images.unsplash.com/photo-1607513146923-da4658f056f0?auto=format&fit=crop&w=600&q=80',
    'planners': 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=600&q=80',
  };

  // Category display names
  const categoryNames = {
    'sports-shoes': 'Sports Shoes',
    'stationery': 'Stationery',
    'school-bags': 'School Bags',
    'cricket': 'Cricket',
    'notebooks': 'Notebooks',
    'a4-notebooks': 'A4 Notebooks',
    'a5-notebooks': 'A5 Notebooks',
    'diaries': 'Diaries',
    'writing': 'Writing Instruments',
    'ball-pens': 'Ball Pens',
    'gel-pens': 'Gel Pens',
    'fountain-pens': 'Fountain Pens',
    'markers': 'Markers',
    'hb-pencils': 'HB Pencils',
    'color-pencils': 'Color Pencils',
    'art': 'Art Supplies',
    'water-colors': 'Water Colors',
    'acrylic-colors': 'Acrylic Colors',
    'brushes': 'Brushes',
    'office': 'Office Supplies',
    'craft': 'Craft Supplies',
    'planners': 'Planners',
    'tennis': 'Tennis',
    'badminton': 'Badminton',
  };

  const categoryName = categoryNames[category] || (category ? category.replace(/-/g, ' ').toUpperCase() : 'Category');

  return (
    <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Header Banner */}
      <div className={`${activeStore === 'sports' ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600' : 'bg-gradient-to-r from-blue-600 to-indigo-600'} text-white py-16 relative overflow-hidden`}>
        {/* Background Pattern */}
        {categoryImages[category] && (
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url(${categoryImages[category]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          ></div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
            >
              <FiArrowLeft /> Back to Products
            </Link>
            <h1 className="text-4xl md:text-5xl font-black mb-4">{categoryName}</h1>
            <p className={activeStore === 'sports' ? 'text-green-100' : 'text-white/90'}>
              {products.length} products found
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Categories with Dropdown */}
          <div className="lg:col-span-1">
            <div className={`${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'} rounded-2xl shadow-lg p-6 sticky top-24`}>
              <h3 className={`text-lg font-bold mb-4 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                Categories
              </h3>
              <div className="space-y-2">
                {(storeCategories[activeStore] || storeCategories.general).map((cat, index) => {
                  const isExpanded = expandedCategories[cat.name] || category === cat.link.replace('/category/', '');
                  const isActive = category === cat.link.replace('/category/', '');
                  
                  return (
                    <div key={index}>
                      <div
                        onClick={() => toggleCategory(cat.name)}
                        className={`flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer ${
                          isActive
                            ? activeStore === 'sports' ? 'bg-green-900/30 text-green-400' : 'bg-blue-100 text-blue-600'
                            : activeStore === 'sports' ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span className="flex items-center gap-3 flex-1">
                          <span className="text-xl">{cat.icon}</span>
                          <Link to={cat.link} className="font-medium text-sm flex-1" onClick={(e) => e.stopPropagation()}>
                            {cat.name}
                          </Link>
                        </span>
                        <FiChevronDown size={16} className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                      
                      {/* Subcategories Dropdown */}
                      <AnimatePresence>
                        {isExpanded && cat.subItems && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-8 mt-2 space-y-1">
                              {cat.subItems.map((sub, subIndex) => (
                                <div key={subIndex}>
                                  <p className={`text-xs font-semibold py-1 ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {sub.title}
                                  </p>
                                  {sub.items.map((item, itemIndex) => (
                                    <Link
                                      key={itemIndex}
                                      to={`/category/${item.toLowerCase().replace(/ /g, '-')}`}
                                      className={`block text-xs py-1 px-2 rounded transition-all ${
                                        category === item.toLowerCase().replace(/ /g, '-')
                                          ? activeStore === 'sports' ? 'text-green-400 font-semibold bg-green-900/20' : 'text-blue-600 font-semibold bg-blue-50'
                                          : activeStore === 'sports' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
                                      }`}
                                    >
                                      {item}
                                    </Link>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
        {products.length === 0 ? (
          <div className={`text-center py-20 ${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-xl`}>
            <p className={`text-xl ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
              No products found in this category.
            </p>
            <Link
              to="/products"
              className="mt-4 inline-block text-primary-600 font-semibold hover:underline"
            >
              Browse all products →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => navigate(`/product/${product.id}`)}
                className={`${activeStore === 'sports' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} rounded-2xl overflow-hidden shadow-lg transition-all cursor-pointer`}
              >
                <div className={`${activeStore === 'sports' ? 'bg-gray-700' : 'bg-gray-100'} p-6 h-48 flex items-center justify-center overflow-hidden`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <div className="p-4">
                  <h3 className={`font-bold text-lg mb-2 line-clamp-1 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className={`text-xl font-bold ${activeStore === 'sports' ? 'text-white' : 'text-gray-900'}`}>
                      Rs. {product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                        success(`Added ${product.name} to cart!`);
                      }}
                      className={`${activeStore === 'sports' ? 'bg-gradient-to-r from-green-600 to-emerald-500' : 'bg-primary-600'} text-white p-3 rounded-xl hover:shadow-lg hover:scale-110 transition-all`}
                    >
                      <FiShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
