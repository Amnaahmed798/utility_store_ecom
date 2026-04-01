import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import {
  FiStar,
  FiUsers,
  FiCheckCircle,
  FiPackage,
  FiHeart,
  FiShare2,
  FiMessageCircle,
  FiChevronRight
} from 'react-icons/fi';
import { getShopBySlug } from '../data/shops';
import { getProductsByShop } from '../data/products';
import ProductCard from '../components/ui/ProductCard';

const ShopDetailPage = () => {
  const { slug } = useParams();
  const shop = getShopBySlug(slug);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('products');

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Shop Not Found</h1>
          <p className="text-gray-500 mb-4">The shop you're looking for doesn't exist</p>
          <Link to="/shops" className="text-orange-600 font-semibold hover:underline">
            Browse All Shops →
          </Link>
        </div>
      </div>
    );
  }

  const shopProducts = getProductsByShop(shop.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Shop Banner */}
      <div className="h-48 sm:h-64 bg-gradient-to-r from-orange-400 to-orange-500 relative">
        <img
          src={shop.banner}
          alt={shop.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* Shop Info Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Shop Logo */}
              <div className="w-24 h-24 bg-white rounded-xl shadow-md flex items-center justify-center flex-shrink-0 border-4 border-white">
                <img
                  src={shop.logo}
                  alt={shop.name}
                  className="w-20 h-20 object-contain"
                />
              </div>

              {/* Shop Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{shop.name}</h1>
                      {shop.verified && (
                        <FiCheckCircle size={20} className="text-blue-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{shop.category} • {shop.location}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsFollowing(!isFollowing)}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                        isFollowing
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-orange-600 text-white hover:bg-orange-700'
                      }`}
                    >
                      <FiHeart size={16} className={isFollowing ? 'fill-orange-600' : ''} />
                      {isFollowing ? 'Following' : 'Follow'}
                    </button>
                    <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                      <FiShare2 size={18} className="text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-3">
                  <div className="flex items-center gap-1">
                    <FiStar size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{shop.rating}</span>
                    <span className="text-sm text-gray-500">({shop.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <FiUsers size={16} />
                    <span>{(shop.followers / 1000).toFixed(1)}k followers</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <FiPackage size={16} />
                    <span>{shop.products} products</span>
                  </div>
                </div>

                {/* Response Info */}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>Response Rate: <span className="font-semibold text-green-600">{shop.responseRate}</span></span>
                  <span>Response Time: <span className="font-semibold text-gray-700">{shop.responseTime}</span></span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600">{shop.description}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === 'products'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Products ({shop.products})
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === 'reviews'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Reviews ({shop.reviews.toLocaleString()})
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === 'about'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              About
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'products' && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Shop Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {shopProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-center py-8">
              <FiMessageCircle size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Reviews coming soon</p>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Shop Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Shop Name</p>
                <p className="font-medium text-gray-900">{shop.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="font-medium text-gray-900">{shop.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Location</p>
                <p className="font-medium text-gray-900">{shop.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Joined</p>
                <p className="font-medium text-gray-900">{new Date(shop.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Response Rate</p>
                <p className="font-medium text-green-600">{shop.responseRate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Response Time</p>
                <p className="font-medium text-gray-900">{shop.responseTime}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopDetailPage;
