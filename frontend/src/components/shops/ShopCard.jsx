import { Link } from 'react-router-dom';
import { FiStar, FiUsers, FiCheckCircle, FiPackage } from 'react-icons/fi';

const ShopCard = ({ shop }) => {
  return (
    <Link
      to={`/shop/${shop.slug}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100"
    >
      {/* Shop Banner */}
      <div className="h-32 bg-gradient-to-r from-orange-400 to-orange-500 relative overflow-hidden">
        <img
          src={shop.banner}
          alt={shop.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {shop.verified && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
            <FiCheckCircle size={14} className="text-blue-500" />
            <span className="text-[10px] font-semibold text-gray-700">Verified</span>
          </div>
        )}
      </div>

      {/* Shop Info */}
      <div className="p-4">
        {/* Logo & Name */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-14 h-14 bg-white rounded-lg shadow-md flex items-center justify-center flex-shrink-0 -mt-8 border-2 border-white">
            <img
              src={shop.logo}
              alt={shop.name}
              className="w-12 h-12 object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-sm line-clamp-1 group-hover:text-orange-600 transition-colors">
              {shop.name}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">{shop.category}</p>
          </div>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <FiStar size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold text-gray-900">{shop.rating}</span>
          </div>
          <span className="text-xs text-gray-400">|</span>
          <span className="text-xs text-gray-500">{shop.reviews.toLocaleString()} reviews</span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <FiPackage size={14} />
            <span>{shop.products} products</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <FiUsers size={14} />
            <span>{(shop.followers / 1000).toFixed(1)}k followers</span>
          </div>
        </div>

        {/* Location */}
        <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
          <FiCheckCircle size={12} />
          {shop.location}
        </p>
      </div>
    </Link>
  );
};

export default ShopCard;
