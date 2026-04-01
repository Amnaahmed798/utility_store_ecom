import { useState } from 'react';
import { FiGlobe, FiPhone, FiHelpCircle, FiChevronDown } from 'react-icons/fi';

const TopBar = () => {
  const [langOpen, setLangOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  const languages = ['English', 'اردو', 'हिन्दी'];
  const currencies = ['PKR Rs', 'USD $', 'EUR €', 'GBP £'];

  return (
    <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-[10px] py-1.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Left - Support Info */}
          <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <FiPhone size={12} />
              <span>Support: 1900-8888</span>
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap hidden sm:flex">
              <FiHelpCircle size={12} />
              <span>Free shipping on orders over Rs. 1500</span>
            </span>
          </div>

          {/* Right - Language & Currency */}
          <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-end">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setLangOpen(!langOpen);
                  setCurrencyOpen(false);
                }}
                className="flex items-center gap-1 hover:text-orange-200 transition-colors focus:outline-none"
                aria-expanded={langOpen}
                aria-haspopup="true"
              >
                <FiGlobe size={14} />
                <span>English</span>
                <FiChevronDown size={12} />
              </button>
              {langOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white text-gray-900 rounded shadow-lg z-50 w-36 py-1">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      className="block w-full text-left px-4 py-2 hover:bg-orange-50 text-xs transition-colors"
                      onClick={() => setLangOpen(false)}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setCurrencyOpen(!currencyOpen);
                  setLangOpen(false);
                }}
                className="flex items-center gap-1 hover:text-orange-200 transition-colors focus:outline-none"
                aria-expanded={currencyOpen}
                aria-haspopup="true"
              >
                <span>PKR Rs</span>
                <FiChevronDown size={12} />
              </button>
              {currencyOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white text-gray-900 rounded shadow-lg z-50 w-36 py-1">
                  {currencies.map((cur) => (
                    <button
                      key={cur}
                      className="block w-full text-left px-4 py-2 hover:bg-orange-50 text-xs transition-colors"
                      onClick={() => setCurrencyOpen(false)}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
