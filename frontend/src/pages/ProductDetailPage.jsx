import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShare2, FiMinus, FiPlus, FiShoppingCart, FiCheck, FiTruck, FiRefreshCw, FiShield } from 'react-icons/fi';
import { useStore } from '../context/StoreContext';
import { getProductsByStore } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ui/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { activeStore } = useStore();
  const { addToCart } = useCart();
  const { success } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  const products = getProductsByStore(activeStore);
  const product = products.find(p => p.id === parseInt(id)) || products[0];

  // Generate multiple images from the same product
  const images = [
    product.image,
    product.image,
    product.image,
    product.image
  ];

  const handleAddToCart = () => {
    addToCart(product, quantity);
    success(`Added ${quantity} x ${product.name} to cart!`);
  };

  const isSportsZone = activeStore === 'sports';
  const isStationeryHub = activeStore === 'stationery';

  const getAccentColor = () => {
    if (isSportsZone) return 'text-green-600';
    if (isStationeryHub) return 'text-blue-600';
    return 'text-[#ff3e1d]';
  };

  const getButtonColor = () => {
    if (isSportsZone) return 'bg-green-600 hover:bg-green-700 text-white hover:shadow-green-500/30';
    if (isStationeryHub) return 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-blue-500/30';
    return 'bg-[#ff3e1d] hover:bg-[#e63717] text-white hover:shadow-[#ff3e1d]/30';
  };

  const getBgColor = () => {
    if (isSportsZone) return 'bg-gray-900';
    return 'bg-white';
  };

  const getTextColor = () => {
    if (isSportsZone) return 'text-gray-100';
    return 'text-gray-900';
  };

  const getSubTextColor = () => {
    if (isSportsZone) return 'text-gray-400';
    return 'text-gray-600';
  };

  // Get related products (same category or subcategory)
  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.subcategory === product.subcategory))
    .slice(0, 4);

  return (
    <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Breadcrumb */}
      <div className={`py-4 ${getBgColor()} border-b ${isSportsZone ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => navigate('/')} className={`${getSubTextColor()} hover:${getTextColor()} transition-colors`}>Home</button>
            <span className={isSportsZone ? 'text-gray-600' : 'text-gray-400'}>/</span>
            <button onClick={() => navigate('/products')} className={`${getSubTextColor()} hover:${getTextColor()} transition-colors`}>Products</button>
            <span className={isSportsZone ? 'text-gray-600' : 'text-gray-400'}>/</span>
            <span className={getTextColor()}>{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className={`${getBgColor()} rounded-2xl overflow-hidden shadow-lg`}>
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`${selectedImage === index ? `ring-2 ${isSportsZone ? 'ring-green-500' : isStationeryHub ? 'ring-blue-500' : 'ring-[#ff3e1d]'}` : ''} ${getBgColor()} rounded-xl overflow-hidden shadow-md transition-all hover:scale-105`}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-24 object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Title & Rating */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`${isSportsZone ? 'bg-green-900/30 text-green-400' : 'bg-primary-100 text-primary-600'} px-3 py-1 rounded-full text-sm font-semibold`}>
                  {product.badge || 'In Stock'}
                </span>
                {product.rating && (
                  <span className="flex items-center gap-1 text-yellow-500">
                    ⭐ {product.rating} ({product.reviews} reviews)
                  </span>
                )}
              </div>
              <h1 className={`text-4xl font-black mb-2 ${getTextColor()}`}>
                {product.name}
              </h1>
              <p className={getSubTextColor()}>
                Category: <span className="capitalize">{product.subcategory || product.category}</span>
              </p>
            </div>

            {/* Price */}
            <div className={`${getBgColor()} rounded-2xl p-6 shadow-lg`}>
              <div className="flex items-center gap-4 mb-2">
                {product.originalPrice > product.price && (
                  <span className={`text-xl line-through ${getSubTextColor()}`}>
                    Rs. {product.originalPrice?.toLocaleString()}
                  </span>
                )}
                <span className="text-4xl font-bold text-gray-900">
                  Rs. {product.price.toLocaleString()}
                </span>
              </div>
              {product.originalPrice > product.price && (
                <p className="text-green-500 font-semibold">
                  Save Rs. {(product.originalPrice - product.price).toLocaleString()} ({Math.round((1 - product.price / product.originalPrice) * 100)}% OFF)
                </p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className={`block text-sm font-semibold mb-3 ${getTextColor()}`}>
                Quantity
              </label>
              <div className={`flex items-center ${getBgColor()} rounded-xl shadow-lg w-fit`}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={`p-4 ${isSportsZone ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'} transition-colors`}
                >
                  <FiMinus />
                </button>
                <span className={`px-8 text-xl font-bold ${getTextColor()}`}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className={`p-4 ${isSportsZone ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'} transition-colors`}
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 ${getButtonColor()}`}
              >
                <FiShoppingCart /> Add to Cart
              </button>
              <button className={`p-4 rounded-xl ${getBgColor()} ${getSubTextColor()} hover:${getTextColor()} shadow-lg transition-all hover:scale-105`}>
                <FiHeart size={24} />
              </button>
              <button className={`p-4 rounded-xl ${getBgColor()} ${getSubTextColor()} hover:${getTextColor()} shadow-lg transition-all hover:scale-105`}>
                <FiShare2 size={24} />
              </button>
            </div>

            {/* Features */}
            <div className={`${getBgColor()} rounded-2xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-4 ${getTextColor()}`}>
                Key Features
              </h3>
              <ul className="space-y-3">
                {['Premium Quality Material', 'Durable & Long-lasting', 'Easy to Use', 'Best in Class', '1 Year Warranty'].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <FiCheck className="text-green-500" size={20} />
                    <span className={getTextColor()}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery Info */}
            <div className={`${getBgColor()} rounded-2xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-4 ${getTextColor()}`}>
                Delivery Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FiTruck className={`${getAccentColor()} mt-1`} size={20} />
                  <div>
                    <p className={`font-semibold ${getTextColor()}`}>Free Delivery</p>
                    <p className={getSubTextColor()}>On orders over ₹500</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiRefreshCw className={`${getAccentColor()} mt-1`} size={20} />
                  <div>
                    <p className={`font-semibold ${getTextColor()}`}>Easy Returns</p>
                    <p className={getSubTextColor()}>30-day return policy</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiShield className={`${getAccentColor()} mt-1`} size={20} />
                  <div>
                    <p className={`font-semibold ${getTextColor()}`}>Secure Payment</p>
                    <p className={getSubTextColor()}>100% secure transactions</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`mt-12 ${getBgColor()} rounded-2xl shadow-lg overflow-hidden`}
        >
          {/* Tabs Header */}
          <div className="flex border-b ${isSportsZone ? 'border-gray-800' : 'border-gray-200'}">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 px-6 font-semibold capitalize transition-all ${
                  activeTab === tab
                    ? `${getAccentColor()} border-b-2 ${isSportsZone ? 'border-green-500' : isStationeryHub ? 'border-blue-500' : 'border-[#ff3e1d]'}`
                    : `${getSubTextColor()} hover:${getTextColor()}`
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tabs Content */}
          <div className="p-8">
            {activeTab === 'description' && (
              <div className={`prose max-w-none ${getTextColor()}`}>
                <p className="text-lg leading-relaxed mb-4">
                  Experience premium quality with this exceptional product. Designed for performance and durability,
                  it's perfect for both professionals and enthusiasts.
                </p>
                <p className="text-lg leading-relaxed">
                  Made from high-quality materials, this product ensures long-lasting performance.
                  Whether you're looking for reliability or style, this product delivers on all fronts.
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Brand', value: 'Premium' },
                  { label: 'Material', value: 'High Quality' },
                  { label: 'Color', value: 'As shown in image' },
                  { label: 'Weight', value: 'Standard' },
                  { label: 'Dimensions', value: 'Standard Size' },
                  { label: 'Warranty', value: '1 Year' },
                ].map((spec, index) => (
                  <div key={index} className={`flex justify-between p-4 rounded-lg ${isSportsZone ? 'bg-gray-800' : 'bg-gray-50'}`}>
                    <span className={getSubTextColor()}>{spec.label}</span>
                    <span className={`font-semibold ${getTextColor()}`}>{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl font-bold text-gray-900">{product.rating || '4.5'}</div>
                  <div>
                    <div className="flex items-center gap-1 text-yellow-500 text-xl">
                      ⭐⭐⭐⭐⭐
                    </div>
                    <p className={getSubTextColor()}>{product.reviews || 100} reviews</p>
                  </div>
                </div>
                <p className={getSubTextColor()}>Customer reviews coming soon...</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <h2 className={`text-3xl font-bold mb-6 ${getTextColor()}`}>
              Related Products
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
