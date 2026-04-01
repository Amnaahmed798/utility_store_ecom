import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import { getFeaturedShops } from '../../data/shops';
import ShopCard from '../shops/ShopCard';

const FeaturedShops = () => {
  const featuredShops = getFeaturedShops().slice(0, 4);

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
              <FiStar className="text-yellow-400 fill-yellow-400" />
              Featured Shops
            </h2>
            <p className="text-sm text-gray-500 mt-1">Discover our top-rated stores</p>
          </div>
          <Link
            to="/shops"
            className="flex items-center gap-2 text-orange-600 font-semibold text-sm hover:text-orange-700 transition-colors"
          >
            View All Shops
            <FiArrowRight size={16} />
          </Link>
        </div>

        {/* Shops Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedShops;
