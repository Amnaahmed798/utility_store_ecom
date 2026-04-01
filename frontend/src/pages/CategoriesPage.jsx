import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { storeCategories } from '../data/products';

const CategoriesPage = () => {
  const { activeStore } = useStore();
  const categories = storeCategories[activeStore] || storeCategories.general;

  return (
    <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Header Banner */}
      <div className={`${activeStore === 'sports' ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600' : 'bg-gradient-to-r from-primary-600 to-primary-500'} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              {activeStore === 'sports' ? 'Sports Categories' : activeStore === 'stationery' ? 'Stationery Categories' : 'All Categories'}
            </h1>
            <p className={`text-lg ${activeStore === 'sports' ? 'text-green-100' : 'text-white/90'}`}>
              Browse through our wide range of categories
            </p>
          </motion.div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Link
                to={category.link}
                className={`${activeStore === 'sports' ? 'bg-gray-900 hover:bg-gray-800' : 'bg-white hover:bg-gray-50'} rounded-3xl overflow-hidden shadow-xl block group`}
              >
                {/* Category Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={category.promoImg}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className={`absolute top-6 right-6 w-16 h-16 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                    {category.icon}
                  </div>
                  
                  {/* Category Name */}
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-black uppercase mb-2">{category.name}</h3>
                    <p className="text-sm text-white/80">
                      {category.subItems?.[0]?.items.length || 0}+ Products
                    </p>
                  </div>
                </div>

                {/* Subcategories Preview */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {category.subItems?.slice(0, 2).map((sub, i) => (
                      <span
                        key={i}
                        className={`${activeStore === 'sports' ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'} px-3 py-2 rounded-lg text-sm font-medium`}
                      >
                        {sub.title}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center text-primary-600 font-bold group-hover:gap-3 gap-2 transition-all">
                    Shop Now →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CategoriesPage;
