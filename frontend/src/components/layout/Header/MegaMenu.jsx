import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiPhoneCall, FiArrowRight, FiMessageCircle, FiPackage } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../../context/StoreContext';

const MegaMenu = ({ mobileMenuOpen, onMobileMenuClose }) => {
  const { activeStore, currentConfig, setStore } = useStore();
  const [openDropdown, setOpenDropdown] = useState(null);
  const menuRef = useRef(null);

  const navItems = [
    { path: '/', label: 'HOME', hasDropdown: false },
    { path: '/products', label: 'SHOP', hasDropdown: true, type: 'shop' },
    { path: '/deals', label: 'DEALS', hasDropdown: false, highlight: true },
    { path: '/track-order', label: 'TRACK ORDER', hasDropdown: false, icon: FiPackage },
    { path: '/about', label: 'ABOUT', hasDropdown: false },
    { path: '/contact', label: 'CONTACT', hasDropdown: false },
  ];

  // WhatsApp Number
  const whatsappNumber = "923012561369";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi, I'm interested in your products!`;

  // Store options
  const storeOptions = [
    {
      id: 'general',
      name: 'ShopNow',
      icon: '🛒',
      tagline: 'Your one-stop shop for everything',
      color: 'bg-[#f38118]',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=400&q=80',
      categories: ['Grocery', 'Sports', 'Stationery', 'Household'],
    },
    {
      id: 'grocery',
      name: 'FreshMart',
      icon: '🥬',
      tagline: 'Fresh groceries delivered daily',
      color: 'bg-green-600',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      categories: ['Fruits', 'Vegetables', 'Dairy', 'Household'],
    },
    {
      id: 'sports',
      name: 'SportsZone',
      icon: '⚽',
      tagline: 'Gear up for victory',
      color: 'bg-green-500',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80',
      categories: ['Sports Shoes', 'Cricket', 'Tennis', 'Badminton'],
    },
    {
      id: 'stationery',
      name: 'StationeryHub',
      icon: '📚',
      tagline: 'Everything for your creative journey',
      color: 'bg-[#1e40af]',
      image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=400&q=80',
      categories: ['Notebooks', 'Pens', 'Art Supplies', 'Office'],
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="w-full bg-white border-b border-gray-100 shadow-sm font-sans relative z-[1000]" ref={menuRef}>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-[42px]">
          <div className="flex items-center gap-5 h-full">
            {navItems.map((item, idx) => (
              <div
                key={idx}
                className="relative h-full flex items-center group"
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.type)}
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center gap-1 text-[13px] font-bold tracking-wide transition-colors ${
                    item.label === 'HOME' ? 'text-primary-600' : 'text-[#222] hover:text-primary-600'
                  }`}
                >
                  {item.label}
                  {item.hasDropdown && <FiChevronDown size={12} className={`mt-0.5 transition-transform duration-300 ${openDropdown === item.type ? 'rotate-180' : ''}`} />}
                </Link>

                <AnimatePresence>
                  {openDropdown === item.type && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 w-[900px] bg-white shadow-2xl rounded-b-lg border-t-2 border-primary-600 z-[9999] p-8"
                    >
                      {item.type === 'shop' && (
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-6 uppercase">Select Your Store</h3>
                          <div className="grid grid-cols-3 gap-6">
                            {storeOptions.map((store) => (
                              <button
                                key={store.id}
                                onClick={() => {
                                  setStore(store.id);
                                  setOpenDropdown(null);
                                }}
                                className={`group text-left border-2 rounded-xl overflow-hidden transition-all hover:shadow-xl ${
                                  activeStore === store.id
                                    ? 'border-primary-600 shadow-lg'
                                    : 'border-gray-200 hover:border-primary-400'
                                }`}
                              >
                                <div className="relative h-40 overflow-hidden">
                                  <img
                                    src={store.image}
                                    alt={store.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  />
                                  <div className={`absolute top-3 left-3 ${store.color} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                                    {store.icon}
                                  </div>
                                </div>
                                <div className="p-4 bg-white">
                                  <h4 className={`font-bold text-lg mb-1 ${
                                    activeStore === store.id ? 'text-primary-600' : 'text-gray-900'
                                  }`}>
                                    {store.name}
                                  </h4>
                                  <p className="text-sm text-gray-600 mb-3">{store.tagline}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* WhatsApp */}
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group cursor-pointer">
            <div className="p-1.5 bg-primary-50 rounded-full group-hover:bg-green-50 transition-colors">
              <FiPhoneCall size={14} className="text-primary-600 group-hover:text-green-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-gray-400 uppercase leading-none">WhatsApp Now:</span>
              <span className="text-[13px] font-black text-[#222] group-hover:text-primary-600 transition-colors tracking-tight">
                92 301 2561369
              </span>
            </div>
          </a>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t px-4 py-4 overflow-hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="block py-4 border-b border-gray-50 text-[15px] font-bold text-[#222] active:text-primary-600 flex items-center gap-2"
                onClick={onMobileMenuClose}
              >
                {item.icon && <item.icon size={16} />}
                {item.label}
              </Link>
            ))}

            {/* WhatsApp Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full bg-green-500 text-white flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
            >
              <FiMessageCircle size={22} />
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MegaMenu;
