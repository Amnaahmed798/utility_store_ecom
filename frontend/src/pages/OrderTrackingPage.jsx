import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiSearch,
  FiPackage,
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiMapPin,
  FiPhone,
  FiMail,
  FiChevronRight,
  FiCopy,
  FiShare2,
} from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

const OrderTrackingPage = () => {
  const { success, error } = useToast();
  const [orderId, setOrderId] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock tracking data
  const mockTrackingData = {
    orderId: 'EM123456',
    orderDate: '2024-02-10',
    status: 'in_transit',
    statusText: 'In Transit',
    estimatedDelivery: '2024-02-15',
    customer: {
      name: 'Rahul Kumar',
      email: 'rahul.kumar@example.com',
      phone: '+91 9876543210',
    },
    shippingAddress: {
      address: '123, Gandhi Nagar, Near Railway Station',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
    },
    items: [
      {
        id: 1,
        name: 'Nike Air Running Shoes',
        quantity: 1,
        price: 4999,
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=100&q=80',
      },
      {
        id: 2,
        name: 'Adidas Football',
        quantity: 1,
        price: 1299,
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=100&q=80',
      },
    ],
    payment: {
      method: 'UPI',
      status: 'Paid',
      amount: 6298,
    },
    trackingHistory: [
      {
        id: 1,
        status: 'Order Placed',
        description: 'Your order has been placed successfully',
        date: '2024-02-10 10:30 AM',
        completed: true,
        icon: FiCheckCircle,
      },
      {
        id: 2,
        status: 'Order Confirmed',
        description: 'Seller has confirmed your order',
        date: '2024-02-10 02:15 PM',
        completed: true,
        icon: FiCheckCircle,
      },
      {
        id: 3,
        status: 'Shipped',
        description: 'Your order has been shipped',
        date: '2024-02-11 09:00 AM',
        completed: true,
        icon: FiPackage,
      },
      {
        id: 4,
        status: 'In Transit',
        description: 'Package is on the way to delivery hub',
        date: '2024-02-12 06:45 AM',
        completed: true,
        icon: FiTruck,
      },
      {
        id: 5,
        status: 'Out for Delivery',
        description: 'Package is out for delivery',
        date: 'Expected by 2024-02-15',
        completed: false,
        icon: FiClock,
      },
      {
        id: 6,
        status: 'Delivered',
        description: 'Package delivered successfully',
        date: 'Pending',
        completed: false,
        icon: FiCheckCircle,
      },
    ],
  };

  const handleTrackOrder = (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      error('Please enter order ID');
      return;
    }

    setLoading(true);
    // Mock API call
    setTimeout(() => {
      if (orderId.toUpperCase() === 'EM123456' || orderId.length > 5) {
        setTrackingData(mockTrackingData);
        success('Order found!');
      } else {
        error('Order not found. Try EM123456');
        setTrackingData(null);
      }
      setLoading(false);
    }, 1000);
  };

  const copyOrderId = () => {
    navigator.clipboard.writeText(trackingData.orderId);
    success('Order ID copied!');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'in_transit':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'shipped':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'processing':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Your Order</h1>
          <p className="text-gray-600">Enter your order ID to track your package</p>
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-md p-6 mb-6"
        >
          <form onSubmit={handleTrackOrder} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order ID
              </label>
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value.toUpperCase())}
                  placeholder="Enter Order ID (e.g., EM123456)"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f38118] focus:border-[#f38118] outline-none transition-all"
                />
              </div>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto bg-[#f38118] hover:bg-[#e67716] text-white px-8 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <FiClock className="animate-spin" /> Tracking...
                  </>
                ) : (
                  <>
                    <FiSearch /> Track Order
                  </>
                )}
              </button>
            </div>
          </form>
          <p className="mt-3 text-sm text-gray-500">
            💡 Tip: Try <strong className="text-[#f38118]">EM123456</strong> for demo
          </p>
        </motion.div>

        {/* Tracking Results */}
        {trackingData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Order Status Card */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-gray-900">
                      Order #{trackingData.orderId}
                    </h2>
                    <button
                      onClick={copyOrderId}
                      className="text-gray-400 hover:text-[#f38118] transition-colors"
                      title="Copy Order ID"
                    >
                      <FiCopy size={18} />
                    </button>
                  </div>
                  <p className="text-gray-600">Placed on {trackingData.orderDate}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-4 py-2 rounded-full font-semibold border-2 ${getStatusColor(
                      trackingData.status
                    )}`}
                  >
                    {trackingData.statusText}
                  </span>
                  <button className="text-gray-400 hover:text-[#f38118] transition-colors">
                    <FiShare2 size={20} />
                  </button>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <FiTruck className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Estimated Delivery</p>
                      <p className="text-lg font-bold text-gray-900">
                        {trackingData.estimatedDelivery}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="text-[#f38118] font-semibold hover:underline flex items-center gap-1"
                  >
                    Need Help? <FiChevronRight />
                  </Link>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                <div className="space-y-6">
                  {trackingData.trackingHistory.map((step, index) => (
                    <div key={step.id} className="relative flex items-start gap-4">
                      <div
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-4 ${
                          step.completed
                            ? 'bg-[#f38118] border-[#f38118] text-white'
                            : 'bg-white border-gray-300 text-gray-400'
                        }`}
                      >
                        <step.icon size={14} />
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between mb-1">
                          <h3
                            className={`font-semibold ${
                              step.completed ? 'text-gray-900' : 'text-gray-500'
                            }`}
                          >
                            {step.status}
                          </h3>
                          <span className="text-sm text-gray-500">{step.date}</span>
                        </div>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Items */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FiPackage /> Order Items
                </h3>
                <div className="space-y-4">
                  {trackingData.items.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        <p className="text-gray-900 font-bold">Rs. {item.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Total Amount</span>
                    <span className="text-xl font-bold text-gray-900">
                      Rs. {trackingData.payment.amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Shipping & Payment */}
              <div className="space-y-6">
                {/* Shipping Address */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FiMapPin /> Shipping Address
                  </h3>
                  <div className="space-y-2 text-gray-700">
                    <p className="font-semibold">{trackingData.customer.name}</p>
                    <p>{trackingData.shippingAddress.address}</p>
                    <p>
                      {trackingData.shippingAddress.city} - {trackingData.shippingAddress.pincode}
                    </p>
                    <p>{trackingData.shippingAddress.state}</p>
                    <div className="flex items-center gap-2 mt-3 text-sm">
                      <FiPhone className="text-gray-400" />
                      <span>{trackingData.customer.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FiMail className="text-gray-400" />
                      <span>{trackingData.customer.email}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>
                      <span className="font-semibold">{trackingData.payment.method}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status</span>
                      <span className="text-green-600 font-semibold">✓ {trackingData.payment.status}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-200">
                      <span className="font-semibold text-gray-700">Amount Paid</span>
                      <span className="text-xl font-bold text-[#f38118]">
                        Rs. {trackingData.payment.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-white border-2 border-[#f38118] text-[#f38118] px-6 py-3 rounded-lg font-semibold hover:bg-[#f38118] hover:text-white transition-all"
              >
                Contact Support
              </Link>
              <Link
                to="/products"
                className="bg-[#f38118] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#e67716] transition-all"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!trackingData && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-md p-12 text-center"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiPackage className="text-gray-400" size={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Order Tracked Yet</h3>
            <p className="text-gray-600 mb-6">
              Enter your order ID above to track your package
            </p>
            <Link
              to="/products"
              className="inline-block bg-[#f38118] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#e67716] transition-all"
            >
              Browse Products
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default OrderTrackingPage;
