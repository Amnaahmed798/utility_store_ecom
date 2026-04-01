import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiChevronRight as FiArrow } from 'react-icons/fi';
import { Trophy, HeartPulse, GraduationCap, ShoppingCart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { heroData, storeCategories } from '../../data/products';
import CenterHeroSlider from './CenterHeroSlider';

const HeroSection = () => {
  const { activeStore } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const currentHeroData = heroData[activeStore] || heroData.general;
  const currentCategories = storeCategories[activeStore] || storeCategories.general;

  const categoryIconMap = {
    'Sports Shoes': Trophy,
    'Stationery': GraduationCap,
    'School Bags': ShoppingCart,
    'Cricket': Trophy,
    'Football': Trophy,
    'Fitness': HeartPulse,
    'Notebooks': GraduationCap,
    'Pens': GraduationCap,
    'Art Supplies': GraduationCap,
    'Office': ShoppingCart,
    'Craft': GraduationCap,
    'Planners': GraduationCap,
    'Tennis': Trophy,
    'Badminton': Trophy,
    'Basketball': Trophy,
    'Boxing': Trophy,
  };

  const slides = currentHeroData.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="bg-[#f4f4f4] py-3 sm:py-4 lg:py-6 relative z-10" onMouseLeave={() => setHoveredCategory(null)}>
      <div className="max-w-[1400px] mx-auto px-2 sm:px-4">
        {/* 2 Column Layout for StationeryHub, 3 Column for others */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-3 lg:gap-4 relative overflow-visible`}>

          {/* LEFT SIDEBAR - Hidden on mobile, shown on lg */}
          <div className="hidden lg:block lg:col-span-2 bg-white shadow-lg border border-gray-100 relative z-[50] overflow-visible rounded-2xl">
            <div className="flex flex-col">
              {currentCategories.map((cat, idx) => {
                const IconComponent = categoryIconMap[cat.name] || Trophy;
                return (
                  <motion.div
                    key={idx}
                    onMouseEnter={() => setHoveredCategory(cat)}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      to={cat.link}
                      className={`flex items-center gap-3 px-3 py-3 group border-b border-gray-50 last:border-0 transition-all duration-300 ${
                        hoveredCategory?.name === cat.name
                          ? `${cat.bgColor} border-l-4 border-l-primary-600`
                          : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                      }`}
                    >
                      <div className={`p-2 rounded-xl transition-all duration-300 ${
                        hoveredCategory?.name === cat.name
                          ? `${cat.hoverColor || cat.color} text-white shadow-md`
                          : `${cat.bgColor} ${cat.color}`
                      }`}>
                        <IconComponent size={18} className="transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <span className={`text-[12px] flex-1 font-bold transition-all duration-300 ${
                        hoveredCategory?.name === cat.name
                          ? 'text-gray-900'
                          : 'text-gray-600 group-hover:text-gray-900'
                      }`}>
                        {cat.name}
                      </span>
                      <FiArrow
                        size={14}
                        className={`transition-all duration-300 ${
                          hoveredCategory?.name === cat.name
                            ? `text-primary-600 translate-x-1`
                            : 'text-gray-300 group-hover:text-gray-500'
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <AnimatePresence>
              {hoveredCategory && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute top-0 left-full w-[650px] bg-white shadow-2xl border border-gray-100 h-full z-[100] p-6 flex gap-6 ml-[1px]"
                >
                  <div className="flex-1 grid grid-cols-2 gap-8">
                    {hoveredCategory.subItems?.map((sub, i) => (
                      <div key={i}>
                        <h4 className="text-[14px] font-bold text-gray-900 border-b border-gray-100 pb-2 mb-3 uppercase tracking-tight">{sub.title}</h4>
                        <ul className="space-y-2">
                          {sub.items.map((item, j) => (
                            <li key={j}>
                              <Link
                                to={`/category/${item.toLowerCase().replace(/ /g, '-')}`}
                                className="text-[13px] text-gray-500 hover:text-primary-600 transition-colors block"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="w-[200px] shrink-0">
                    <div className="rounded-lg overflow-hidden h-[220px] relative group border border-gray-100">
                      <img
                        src={hoveredCategory.promoImg}
                        alt={hoveredCategory.promoTitle}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-[10px] font-bold tracking-widest uppercase mb-1">{hoveredCategory.promoTitle}</p>
                        <p className="text-sm font-black uppercase border-b border-white w-fit">SHOP NOW</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CENTER SLIDER - New Slider for General Store, Original for SportsZone & StationeryHub */}
          <div className={`${activeStore === 'sports' ? 'col-span-1' : activeStore === 'stationery' ? 'col-span-1' : 'col-span-1 lg:col-span-6'} h-[280px] sm:h-[350px] lg:h-[450px] relative z-0`}>
            {activeStore === 'general' ? (
              <CenterHeroSlider />
            ) : (
            <div className="relative h-full overflow-hidden shadow-sm rounded-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 ${slides[currentSlide].bgColor}`}
                >
                  {/* SportsZone - Stadium Background */}
                  {activeStore === 'sports' && (
                    <div className="relative w-full h-full">
                      <div
                        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                        style={{
                          backgroundImage: "url('/assets/hero-slider/banner-bg.png')"
                        }}
                      ></div>
                    </div>
                  )}

                  {/* Default Content for Other Stores */}
                  {activeStore !== 'sports' && (
                    <>
                      <div className="pl-10 pr-4 w-1/2 z-10 text-white">
                        <div className="bg-primary-600 inline-block px-3 py-1 rounded-sm font-bold text-sm mb-4 uppercase">Official Store</div>
                        <h1 className="text-5xl font-extrabold mb-2 uppercase leading-tight tracking-tight">{slides[currentSlide].title}</h1>
                        <div className="bg-primary-600 inline-block px-4 py-1 text-2xl font-black rounded-lg mb-6 italic">{slides[currentSlide].subtitle}</div>
                        <p className="text-sm opacity-90 max-w-[250px] leading-relaxed">{slides[currentSlide].cta}</p>
                      </div>
                      <div className="absolute right-0 bottom-0 w-1/2 h-full flex items-end justify-center">
                        <div
                          className="w-full h-[80%] bg-center bg-contain bg-no-repeat mb-10 drop-shadow-2xl"
                          style={{
                            backgroundImage: `url(${slides[currentSlide].image})`,
                            filter: 'drop-shadow(0 20px 13px rgb(0 0 0 / 0.2))'
                          }}
                        />
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {activeStore !== 'sports' && (
                <>
                  <button
                    onClick={() => setCurrentSlide(p => (p - 1 + slides.length) % slides.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 z-20 group transition-all"
                  >
                    <FiChevronLeft size={24} className="text-white group-hover:text-white" />
                  </button>
                  <button
                    onClick={() => setCurrentSlide(p => (p + 1) % slides.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 z-20 group transition-all"
                  >
                    <FiChevronRight size={24} className="text-white group-hover:text-white" />
                  </button>
                </>
              )}

              {activeStore !== 'sports' && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`transition-all duration-300 ${
                        currentSlide === index
                          ? 'w-8 h-2 bg-primary-600 rounded-full'
                          : 'w-2 h-2 bg-white/50 rounded-full hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            )}
          </div>

          {/* RIGHT BANNERS - Hide for SportsZone and StationeryHub */}
          {activeStore !== 'sports' && activeStore !== 'stationery' && (
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-4 relative z-0">
              {activeStore === 'stationery' && (
              <>
                <div className="flex-1 bg-gradient-to-br from-blue-500 to-indigo-700 relative overflow-hidden p-8 text-white group cursor-pointer rounded-sm">
                  <div className="relative z-10">
                    <h3 className="font-bold text-2xl uppercase leading-tight">Premium<br/>Notebooks</h3>
                    <p className="text-3xl font-black text-white leading-none mt-2 uppercase">A4 &<br/>A5 SIZES</p>
                    <div className="bg-white/20 backdrop-blur-sm inline-block px-4 py-2 text-base font-bold mt-3 rounded">Buy 2 Get 1</div>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=500&q=80"
                    className="absolute bottom-0 right-0 w-56 group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                    alt="Notebooks"
                  />
                </div>
                <div className="flex-1 bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden p-8 text-white group cursor-pointer rounded-sm">
                  <div className="relative z-10">
                    <h3 className="font-bold text-2xl uppercase leading-tight">Art<br/>Supplies</h3>
                    <p className="text-3xl font-black text-white leading-none mt-2 uppercase">COLORS &<br/>BRUSHES</p>
                    <div className="bg-white/20 backdrop-blur-sm inline-block px-4 py-2 text-base font-bold mt-3 rounded">Up to 40% OFF</div>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=500&q=80"
                    className="absolute -bottom-4 -left-4 w-60 group-hover:rotate-3 transition-transform duration-500 drop-shadow-2xl"
                    alt="Art Supplies"
                  />
                </div>
              </>
            )}
            {activeStore === 'general' && (
              <>
                <div className="flex-1 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden p-8 text-white group cursor-pointer rounded-sm">
                  <div className="relative z-10">
                    <h3 className="font-bold text-2xl uppercase leading-tight">Sports<br/>Shoes</h3>
                    <p className="text-3xl font-black mt-2 uppercase italic">Premium Quality</p>
                    <div className="bg-white/20 backdrop-blur-sm inline-block px-4 py-2 text-base font-bold mt-3 rounded">30% OFF</div>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
                    className="absolute bottom-0 right-0 w-56 group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                    alt="Sports Shoes"
                  />
                </div>
                <div className="flex-1 bg-gradient-to-br from-purple-500 to-pink-600 relative overflow-hidden p-8 text-white group cursor-pointer rounded-sm">
                  <div className="relative z-10">
                    <h3 className="font-bold text-base text-purple-100 uppercase">Premium Stationery</h3>
                    <p className="text-3xl font-black text-white leading-none mt-2 uppercase">NOTEBOOKS<br/>& MORE</p>
                    <div className="bg-white/20 backdrop-blur-sm inline-block px-4 py-2 text-base font-bold mt-3 rounded">Buy 3 Get 1</div>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=500&q=80"
                    className="absolute -bottom-4 -left-4 w-60 group-hover:rotate-3 transition-transform duration-500 drop-shadow-2xl"
                    alt="Stationery Items"
                  />
                </div>
              </>
            )}
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
