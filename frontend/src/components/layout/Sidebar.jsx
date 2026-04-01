import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronRight, ChevronDown } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const categories = [
    { 
      name: 'Fresh Fruits & Vegetables', 
      path: '/category/fruits-vegetables',
      subcategories: ['Fresh Fruits', 'Fresh Vegetables', 'Organic Produce', 'Exotic Fruits', 'Herbs & Leaves']
    },
    { 
      name: 'Dairy & Eggs', 
      path: '/category/dairy-eggs',
      subcategories: ['Milk', 'Yogurt', 'Cheese', 'Butter & Ghee', 'Eggs', 'Cream']
    },
    { 
      name: 'Bakery & Bread', 
      path: '/category/bakery-bread',
      subcategories: ['Bread', 'Buns & Rolls', 'Cakes', 'Pastries', 'Biscuits & Cookies', 'Rusks']
    },
    { 
      name: 'Meat & Chicken', 
      path: '/category/meat-chicken',
      subcategories: ['Chicken', 'Beef', 'Mutton', 'Fish & Seafood', 'Processed Meat', 'Keema']
    },
    { 
      name: 'Grocery & Staples', 
      path: '/category/grocery-staples',
      subcategories: ['Rice', 'Flour (Atta)', 'Pulses (Daal)', 'Spices', 'Cooking Oil', 'Sugar', 'Salt']
    },
    { 
      name: 'Beverages', 
      path: '/category/beverages',
      subcategories: ['Juices', 'Soft Drinks', 'Tea', 'Coffee', 'Water', 'Energy Drinks', 'Lassi']
    },
    { 
      name: 'Snacks & Munchies', 
      path: '/category/snacks-munchies',
      subcategories: ['Chips', 'Namkeen', 'Chocolate', 'Cookies', 'Nuts & Dry Fruits', 'Popcorn']
    },
    { 
      name: 'Personal Care', 
      path: '/category/personal-care',
      subcategories: ['Soap', 'Shampoo', 'Toothpaste', 'Skincare', 'Hair Care', 'Deodorants', 'Sanitary Products']
    },
    { 
      name: 'Household Supplies', 
      path: '/category/household-supplies',
      subcategories: ['Detergent', 'Dish Soap', 'Floor Cleaner', 'Toilet Cleaner', 'Paper Products', 'Air Fresheners', 'Insecticides']
    },
    { 
      name: 'Baby Care', 
      path: '/category/baby-care',
      subcategories: ['Diapers', 'Baby Food', 'Baby Wipes', 'Baby Lotion', 'Baby Oil', 'Baby Powder', 'Baby Shampoo']
    },
    { 
      name: 'Pet Supplies', 
      path: '/category/pet-supplies',
      subcategories: ['Pet Food', 'Pet Treats', 'Pet Shampoo', 'Pet Toys', 'Cat Litter']
    },
    { 
      name: 'Frozen Foods', 
      path: '/category/frozen-foods',
      subcategories: ['Frozen Vegetables', 'Frozen Meat', 'Ice Cream', 'Frozen Snacks', 'Frozen Parathas']
    },
  ];

  const toggleCategory = (index) => {
    setExpandedCategory(expandedCategory === index ? null : index);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999999]">
      {/* Dark Overlay */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div className="absolute right-0 top-0 h-full w-[75%] sm:w-[65%] md:w-[300px] bg-white shadow-2xl flex flex-col animate-[slideInFromRight_0.3s_ease-out]">
        
        {/* Fixed Header */}
        <div className="flex items-center justify-between px-3 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 flex-shrink-0">
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X size={18} className="text-white" />
          </button>
          <div className="flex items-center gap-2">
            <img
              src="/assets/logo1.png"
              alt="Easy Mart"
              className="w-8 h-8 object-contain bg-white rounded p-0.5"
            />
            <div>
              <h2 className="text-xs font-bold text-white">Easy Mart</h2>
              <p className="text-[9px] text-white/90 leading-tight">Grocery Store</p>
            </div>
          </div>
          <div className="w-7" />
        </div>

        {/* Categories List - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
            <h3 className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider">
              Shop by Category
            </h3>
          </div>
          {categories.map((category, index) => (
            <div key={index}>
              <div
                onClick={() => toggleCategory(index)}
                className="flex items-center justify-between px-3 py-2.5 hover:bg-orange-50 transition-colors group border-b border-gray-50 cursor-pointer"
              >
                <span className="text-xs font-medium text-gray-700 group-hover:text-orange-600 transition-colors flex-1">
                  {category.name}
                </span>
                {category.subcategories && category.subcategories.length > 0 && (
                  <ChevronRight 
                    size={14} 
                    className={`text-gray-300 group-hover:text-orange-500 transition-all flex-shrink-0 ml-2 ${
                      expandedCategory === index ? 'rotate-90' : ''
                    }`} 
                  />
                )}
              </div>
              
              {/* Subcategories */}
              {expandedCategory === index && category.subcategories && (
                <div className="bg-gray-50 border-b border-gray-100 animate-[slideInFromRight_0.2s_ease-out]">
                  {category.subcategories.map((sub, subIndex) => (
                    <Link
                      key={subIndex}
                      to={`/category/${category.name.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-')}/${sub.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={onClose}
                      className="flex items-center justify-between px-6 py-2 hover:bg-orange-100 transition-colors group border-b border-gray-100 last:border-0"
                    >
                      <span className="text-xs text-gray-600 group-hover:text-orange-600 transition-colors">
                        {sub}
                      </span>
                      <ChevronRight size={12} className="text-gray-300 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Fixed Footer */}
        <div className="px-3 py-2 border-t border-gray-100 bg-gray-50 flex-shrink-0">
          <p className="text-[9px] text-gray-400 text-center">
            © 2024 Easy Mart
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
