import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useStore } from '../../context/StoreContext';

const ProductCard = ({ product, onClick, onAddToCart }) => {
  const { addToCart } = useCart();
  const { success } = useToast();
  const { activeStore } = useStore();

  const isSportsZone = activeStore === 'sports';
  const isStationeryHub = activeStore === 'stationery';
  const isGrocery = activeStore === 'grocery';

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      addToCart(product);
      success(`Added ${product.name} to cart!`);
    }
  };

  const getThemeColor = () => {
    if (isGrocery) return 'from-green-500 to-green-600';
    if (isSportsZone) return 'from-green-600 to-green-700';
    if (isStationeryHub) return 'from-blue-600 to-blue-700';
    return 'from-orange-500 to-orange-600';
  };

  const getBadgeColor = () => {
    if (product.badge === 'Best Seller') return 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900';
    if (product.badge === 'Hot') return 'bg-red-600 animate-pulse';
    if (product.badge === 'Sale') return 'bg-green-600';
    if (product.badge === 'Fresh') return 'bg-green-500';
    return 'bg-gradient-to-r from-orange-500 to-orange-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 border border-gray-100 hover:border-orange-200 hover:shadow-xl"
    >
      {/* Sale Badge */}
      {product.badge && (
        <span className={`absolute top-2 left-2 z-20 px-2 py-1 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-md shadow-lg ${getBadgeColor()}`}>
          {product.badge}
        </span>
      )}

      {/* Product Image */}
      <div className="relative h-36 sm:h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-[75%] max-w-[75%] object-contain group-hover:scale-110 transition-transform duration-500"
          onClick={(e) => e.stopPropagation()}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=' + encodeURIComponent(product.name);
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-4">
        {/* Product Name */}
        <h3 className="font-bold text-xs sm:text-sm text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs sm:text-sm line-through text-gray-400">Rs. {product.originalPrice?.toLocaleString() || product.price.toLocaleString()}</span>
          <span className="text-base sm:text-lg font-black text-orange-600">Rs. {product.price.toLocaleString()}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`w-full font-bold py-2 sm:py-2.5 px-3 rounded-lg sm:rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg text-xs sm:text-sm bg-gradient-to-r ${getThemeColor()} text-white hover:opacity-90`}
        >
          <FiShoppingCart size={14} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
