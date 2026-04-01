import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingCart, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, cartTotal, cartCount, clearCart } = useCart();
  const { activeStore } = useStore();
  const navigate = useNavigate();

  const shipping = cartTotal > 500 ? 0 : 50;
  const tax = cartTotal * 0.18;
  const finalTotal = cartTotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className={`${activeStore === 'sports' ? 'bg-gray-900' : 'bg-white'} rounded-3xl p-12 shadow-xl`}>
              <FiShoppingCart className={`text-8xl mx-auto mb-6 ${activeStore === 'sports' ? 'text-gray-700' : 'text-gray-300'}`} />
              <h1 className={`text-3xl font-bold mb-4 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                Your Cart is Empty
              </h1>
              <p className={`text-lg mb-8 ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                Looks like you haven't added anything to your cart yet.
              </p>
              <Link
                to="/products"
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 ${
                  activeStore === 'sports'
                    ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600 text-white'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                Continue Shopping <FiArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Header Banner */}
      <div className={`${activeStore === 'sports' ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600' : 'bg-gradient-to-r from-primary-600 to-primary-500'} text-white py-12`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">Shopping Cart</h1>
            <p className={`text-lg ${activeStore === 'sports' ? 'text-green-100' : 'text-white/90'}`}>
              {cartCount} items in your cart
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`${activeStore === 'sports' ? 'bg-gray-900 border-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg border`}
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className={`${activeStore === 'sports' ? 'bg-gray-800' : 'bg-gray-100'} rounded-xl p-4 flex-shrink-0`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-2 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                      {item.name}
                    </h3>
                    <p className={`text-sm mb-4 ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`}>
                      Category: {item.category || 'General'}
                    </p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`flex items-center ${activeStore === 'sports' ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-200'} border rounded-lg`}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className={`p-3 transition-colors ${activeStore === 'sports' ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-200 text-gray-600'}`}
                        >
                          <FiMinus size={16} />
                        </button>
                        <span className={`px-6 font-semibold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className={`p-3 transition-colors ${activeStore === 'sports' ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-200 text-gray-600'}`}
                        >
                          <FiPlus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors"
                      >
                        <FiTrash2 /> Remove
                      </button>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        {item.originalPrice > item.price && (
                          <span className={`text-sm line-through mr-2 ${activeStore === 'sports' ? 'text-gray-500' : 'text-gray-400'}`}>
                            Rs. {item.originalPrice?.toLocaleString()}
                          </span>
                        )}
                        <span className="text-2xl font-bold text-gray-900">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Clear Cart Button */}
            <button
              onClick={clearCart}
              className={`w-full py-4 rounded-xl font-bold transition-all ${
                activeStore === 'sports'
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`${activeStore === 'sports' ? 'bg-gray-900 border-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg border sticky top-24`}
            >
              <h2 className={`text-2xl font-bold mb-6 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className={`flex justify-between ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span>Subtotal</span>
                  <span>Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div className={`flex justify-between ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-green-500">✓ Free shipping on orders over Rs. 500</p>
                )}
                <div className={`flex justify-between ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span>Tax (18%)</span>
                  <span>Rs. {tax.toFixed(2)}</span>
                </div>
                <div className={`border-t pt-4 ${activeStore === 'sports' ? 'border-gray-800' : 'border-gray-200'}`}>
                  <div className="flex justify-between">
                    <span className={`font-bold text-lg ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>Total</span>
                    <span className="text-2xl font-bold text-gray-900">Rs. {finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 ${
                  activeStore === 'sports'
                    ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/50'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className={`block text-center mt-4 font-semibold ${activeStore === 'sports' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                Continue Shopping →
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
