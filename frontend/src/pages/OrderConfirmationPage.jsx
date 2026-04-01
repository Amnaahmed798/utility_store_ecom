import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiPackage, FiTruck, FiHome } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const OrderConfirmationPage = () => {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    // Get order data from URL params
    const orderId = searchParams.get('orderId');
    if (orderId) {
      const savedOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
      const order = savedOrders.find(o => o.id === orderId);
      setOrderData(order);
      
      // Clear cart after order
      clearCart();
    }
  }, [searchParams, clearCart]);

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="text-green-600" size={48} />
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-4">
            Order Placed Successfully!
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Thank you for your order
          </p>
          <p className="text-sm text-gray-500">
            Order ID: <span className="font-mono font-bold">{orderData.id}</span>
          </p>
        </motion.div>

        {/* Order Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Status</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            <div className="space-y-6">
              <div className="relative flex items-center gap-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center z-10">
                  <FiCheck className="text-white" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Order Placed</p>
                  <p className="text-sm text-gray-500">{new Date(orderData.orderDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="relative flex items-center gap-4 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center z-10">
                  <FiPackage className="text-white" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Processing</p>
                  <p className="text-sm text-gray-500">Pending</p>
                </div>
              </div>
              <div className="relative flex items-center gap-4 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center z-10">
                  <FiTruck className="text-white" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Shipped</p>
                  <p className="text-sm text-gray-500">Pending</p>
                </div>
              </div>
              <div className="relative flex items-center gap-4 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center z-10">
                  <FiHome className="text-white" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Delivered</p>
                  <p className="text-sm text-gray-500">Pending</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h2>
          
          {/* Items */}
          <div className="space-y-4 mb-6">
            {orderData.items.map((item, index) => (
              <div key={index} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  <p className="text-gray-900 font-bold">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>Rs. {orderData.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{orderData.shipping === 0 ? 'FREE' : `Rs. ${orderData.shipping}`}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (18%)</span>
              <span>Rs. {orderData.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-4 border-t border-gray-200">
              <span>Total</span>
              <span className="text-gray-900">Rs. {orderData.total.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>

        {/* Shipping Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Address</h2>
          <div className="space-y-2 text-gray-700">
            <p className="font-semibold">{orderData.shippingInfo.firstName} {orderData.shippingInfo.lastName}</p>
            <p>{orderData.shippingInfo.address}</p>
            <p>{orderData.shippingInfo.city}, {orderData.shippingInfo.state} - {orderData.shippingInfo.pincode}</p>
            <p>{orderData.shippingInfo.phone}</p>
            <p>{orderData.shippingInfo.email}</p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4"
        >
          <Link
            to="/account/orders"
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 text-center"
          >
            View My Orders
          </Link>
          <Link
            to="/home"
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 text-center"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
