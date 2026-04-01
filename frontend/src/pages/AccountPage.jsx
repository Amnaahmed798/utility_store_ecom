import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiUser,
  FiPackage,
  FiHeart,
  FiMapPin,
  FiSettings,
  FiLogOut,
  FiChevronRight,
  FiEdit2,
  FiPhone,
  FiMail
} from 'react-icons/fi';

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const userData = {
    name: 'Rahul Kumar',
    email: 'rahul.kumar@example.com',
    phone: '+91 9876543210',
    memberSince: 'Jan 2024',
    totalOrders: 5,
    wishlistCount: 12
  };

  const orders = [
    {
      id: 'EM123456',
      date: '2024-02-10',
      status: 'Delivered',
      total: 2997,
      items: 3
    },
    {
      id: 'EM123455',
      date: '2024-02-05',
      status: 'In Transit',
      total: 1350,
      items: 2
    },
    {
      id: 'EM123454',
      date: '2024-01-28',
      status: 'Delivered',
      total: 2499,
      items: 1
    }
  ];

  const addresses = [
    {
      id: 1,
      type: 'Home',
      address: '123, Gandhi Nagar, Near Railway Station',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 9876543210',
      isDefault: true
    },
    {
      id: 2,
      type: 'Office',
      address: '456, Business Park, Tower B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400051',
      phone: '+91 9876543210',
      isDefault: false
    }
  ];

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: FiUser },
    { id: 'orders', label: 'My Orders', icon: FiPackage },
    { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
    { id: 'addresses', label: 'Addresses', icon: FiMapPin },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-700';
      case 'In Transit': return 'bg-blue-100 text-blue-700';
      case 'Processing': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#f38118] to-orange-500 rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
              <FiUser size={48} />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{userData.name}</h1>
              <div className="flex items-center gap-4 text-white/80">
                <span className="flex items-center gap-1">
                  <FiMail size={14} /> {userData.email}
                </span>
                <span className="flex items-center gap-1">
                  <FiPhone size={14} /> {userData.phone}
                </span>
              </div>
              <p className="text-sm mt-2">Member since {userData.memberSince}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md overflow-hidden sticky top-28">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${
                    activeTab === tab.id
                      ? 'bg-orange-50 text-[#f38118] border-r-4 border-[#f38118]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <tab.icon size={20} />
                  <span className="font-medium">{tab.label}</span>
                  {tab.id === 'wishlist' && userData.wishlistCount > 0 && (
                    <span className="ml-auto bg-[#f38118] text-white text-xs px-2 py-1 rounded-full">
                      {userData.wishlistCount}
                    </span>
                  )}
                </button>
              ))}
              <div className="border-t pt-2">
                <button className="w-full flex items-center gap-3 px-6 py-4 text-red-600 hover:bg-red-50 transition-colors">
                  <FiLogOut size={20} />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-6">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
                    <button className="flex items-center gap-2 text-[#f38118] hover:underline">
                      <FiEdit2 size={16} /> Edit
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Full Name</label>
                      <p className="text-gray-900 font-medium">{userData.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Email</label>
                      <p className="text-gray-900 font-medium">{userData.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Phone</label>
                      <p className="text-gray-900 font-medium">{userData.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Member Since</label>
                      <p className="text-gray-900 font-medium">{userData.memberSince}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">My Orders</h2>
                    <Link
                      to="/track-order"
                      className="flex items-center gap-2 bg-[#f38118] hover:bg-[#e67716] text-white px-4 py-2 rounded-lg font-medium transition-all"
                    >
                      <FiPackage size={18} /> Track Order
                    </Link>
                  </div>
                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <FiPackage size={64} className="mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500 mb-4">No orders yet</p>
                      <Link to="/products" className="text-[#f38118] hover:underline">Start Shopping</Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-semibold text-gray-900">Order #{order.id}</p>
                              <p className="text-sm text-gray-500">{order.date}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">{order.items} items</p>
                            <p className="font-bold text-gray-900">Rs. {order.total}</p>
                          </div>
                          <div className="mt-3 flex gap-2">
                            <button className="text-sm text-[#f38118] hover:underline">View Details</button>
                            {order.status === 'Delivered' && (
                              <button className="text-sm text-[#f38118] hover:underline">Buy Again</button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Wishlist Tab */}
              {activeTab === 'wishlist' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">My Wishlist ({userData.wishlistCount})</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="bg-gray-100 h-40 flex items-center justify-center">
                          <span className="text-4xl">🛒</span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 mb-2">Product Name</h3>
                          <p className="text-lg font-bold text-primary-600 mb-3">₹999</p>
                          <button className="w-full bg-[#f38118] hover:bg-[#e67716] text-white py-2 rounded-lg font-medium transition-colors">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Addresses Tab */}
              {activeTab === 'addresses' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">My Addresses</h2>
                    <button className="bg-[#f38118] hover:bg-[#e67716] text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Add New
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {addresses.map((addr) => (
                      <div key={addr.id} className={`border rounded-lg p-4 ${addr.isDefault ? 'border-[#f38118] bg-orange-50' : ''}`}>
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-semibold text-gray-900">{addr.type}</span>
                          {addr.isDefault && (
                            <span className="text-xs bg-[#f38118] text-white px-2 py-1 rounded">Default</span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-1">{addr.address}</p>
                        <p className="text-gray-600 text-sm mb-1">{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p className="text-gray-600 text-sm mb-3">{addr.phone}</p>
                        <div className="flex gap-3 text-sm">
                          <button className="text-[#f38118] hover:underline">Edit</button>
                          {!addr.isDefault && <button className="text-red-600 hover:underline">Delete</button>}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Notifications</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between">
                          <span className="text-gray-600">Email notifications</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#f38118]" />
                        </label>
                        <label className="flex items-center justify-between">
                          <span className="text-gray-600">SMS notifications</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#f38118]" />
                        </label>
                        <label className="flex items-center justify-between">
                          <span className="text-gray-600">Promotional offers</span>
                          <input type="checkbox" className="w-5 h-5 accent-[#f38118]" />
                        </label>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Password</h3>
                      <button className="text-[#f38118] hover:underline">Change Password</button>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Delete Account</h3>
                      <p className="text-sm text-gray-500 mb-3">Permanently delete your account and all data.</p>
                      <button className="text-red-600 hover:underline text-sm">Delete Account</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AccountPage;
