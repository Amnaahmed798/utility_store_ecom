import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCreditCard, FiMapPin, FiUser, FiMail, FiPhone, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const CheckoutPage = () => {
  const { items, cartTotal, clearCart } = useCart();
  const { activeStore } = useStore();
  const navigate = useNavigate();
  const { success } = useToast();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const shipping = cartTotal > 500 ? 0 : 50;
  const tax = cartTotal * 0.18;
  const finalTotal = cartTotal + shipping + tax;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Generate Order ID
    const orderId = 'ORD-' + Date.now();
    
    // Create order object
    const order = {
      id: orderId,
      orderDate: new Date().toISOString(),
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      subtotal: cartTotal,
      shipping: shipping,
      tax: tax,
      total: finalTotal,
      status: 'processing',
      shippingInfo: formData,
      paymentMethod: formData.paymentMethod
    };
    
    // Save to LocalStorage
    const savedOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    savedOrders.push(order);
    localStorage.setItem('userOrders', JSON.stringify(savedOrders));
    
    // Show success message
    success('Order placed successfully!');
    
    // Clear cart
    clearCart();
    
    // Redirect to confirmation page
    navigate(`/order-confirmation?orderId=${orderId}`);
  };

  if (items.length === 0) {
    return (
      <div className={`min-h-screen ${activeStore === 'sports' ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <p className={`text-xl ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
            Your cart is empty. Add items before checkout.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="mt-4 text-primary-600 font-semibold hover:underline"
          >
            Go to Products →
          </button>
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
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">Checkout</h1>
            <p className={activeStore === 'sports' ? 'text-green-100' : 'text-white/90'}>
              Complete your order securely
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${activeStore === 'sports' ? 'bg-gray-900 border-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg border`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <FiMapPin className="text-primary-600" size={24} />
                  <h2 className={`text-2xl font-bold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                    Shipping Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email *
                    </label>
                    <div className="relative">
                      <FiMail className={`absolute left-4 top-1/2 -translate-y-1/2 ${activeStore === 'sports' ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className={`w-full pl-12 pr-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      Phone *
                    </label>
                    <div className="relative">
                      <FiPhone className={`absolute left-4 top-1/2 -translate-y-1/2 ${activeStore === 'sports' ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className={`w-full pl-12 pr-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                        placeholder="+91 9876543210"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Address *
                  </label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    rows={3}
                    className={`w-full px-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                    placeholder="House no., Street, Area"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                      placeholder="Mumbai"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({...formData, state: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                      placeholder="Maharashtra"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${activeStore === 'sports' ? 'text-gray-300' : 'text-gray-700'}`}>
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.pincode}
                      onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl ${activeStore === 'sports' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-gray-50 text-gray-900 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-primary-500`}
                      placeholder="400001"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`${activeStore === 'sports' ? 'bg-gray-900 border-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg border`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <FiCreditCard className="text-primary-600" size={24} />
                  <h2 className={`text-2xl font-bold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                    Payment Method
                  </h2>
                </div>

                <div className="space-y-3">
                  <label className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${activeStore === 'sports' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                      className="w-5 h-5 text-primary-600"
                    />
                    <div className="flex-1">
                      <p className={`font-semibold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>Cash on Delivery</p>
                      <p className={`text-sm ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`}>Pay when you receive your order</p>
                    </div>
                    {formData.paymentMethod === 'cod' && <FiCheck className="text-green-500" size={20} />}
                  </label>

                  <label className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${activeStore === 'sports' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={formData.paymentMethod === 'online'}
                      onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                      className="w-5 h-5 text-primary-600"
                    />
                    <div className="flex-1">
                      <p className={`font-semibold ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>Online Payment</p>
                      <p className={`text-sm ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`}>Credit/Debit Card, UPI, Net Banking</p>
                    </div>
                    {formData.paymentMethod === 'online' && <FiCheck className="text-green-500" size={20} />}
                  </label>
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className={`${activeStore === 'sports' ? 'bg-gray-900 border-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg border sticky top-24`}
              >
                <h2 className={`text-2xl font-bold mb-6 ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>
                  Order Summary
                </h2>

                {/* Items */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className={`flex gap-4 pb-4 border-b ${activeStore === 'sports' ? 'border-gray-800' : 'border-gray-200'}`}>
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <p className={`font-semibold text-sm ${activeStore === 'sports' ? 'text-gray-100' : 'text-gray-900'}`}>{item.name}</p>
                        <p className={`text-sm ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-500'}`}>Qty: {item.quantity}</p>
                        <p className="text-gray-900 font-bold">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 mb-6">
                  <div className={`flex justify-between ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                    <span>Subtotal</span>
                    <span>Rs. {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className={`flex justify-between ${activeStore === 'sports' ? 'text-gray-400' : 'text-gray-600'}`}>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</span>
                  </div>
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
                  type="submit"
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 ${
                    activeStore === 'sports'
                      ? 'bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/50'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  Place Order
                </button>

                <p className={`text-xs text-center mt-4 ${activeStore === 'sports' ? 'text-gray-500' : 'text-gray-400'}`}>
                  By placing this order, you agree to our Terms & Conditions
                </p>
              </motion.div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
