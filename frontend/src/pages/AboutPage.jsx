import { motion } from 'framer-motion';
import { FiCheck, FiTruck, FiShield, FiHeadphones, FiRefreshCw, FiAward, FiUsers, FiHeart } from 'react-icons/fi';

const AboutPage = () => {
  const values = [
    {
      icon: FiAward,
      title: 'Quality First',
      description: 'We source only the best products from trusted suppliers to ensure you get premium quality.'
    },
    {
      icon: FiUsers,
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We listen, adapt, and deliver exceptional service.'
    },
    {
      icon: FiHeart,
      title: 'Community Care',
      description: 'We give back to the community through various social initiatives and sustainable practices.'
    },
    {
      icon: FiShield,
      title: 'Trust & Transparency',
      description: 'Clear pricing, genuine products, and honest communication guide everything we do.'
    }
  ];

  const team = [
    { name: 'Rajesh Sharma', role: 'CEO & Founder', image: '👨‍💼' },
    { name: 'Priya Patel', role: 'Operations Head', image: '👩‍💼' },
    { name: 'Amit Kumar', role: 'Supply Chain Manager', image: '👨‍🔧' },
    { name: 'Sneha Reddy', role: 'Customer Relations', image: '👩‍💻' }
  ];

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products' },
    { value: '100+', label: 'Brands' },
    { value: '99%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About eMarket</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted one-stop grocery and general store. We bring you quality products at the best prices, delivered fresh to your doorstep.
          </p>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-[#f38118] to-orange-500 rounded-2xl p-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div className="text-4xl font-black mb-2">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in 2024, eMarket started with a simple mission: make quality grocery and general store products accessible to everyone at affordable prices.
              </p>
              <p>
                What began as a small local delivery service has grown into a trusted online marketplace serving thousands of families daily. We work directly with farmers, manufacturers, and authorized distributors to ensure you get fresh, genuine products.
              </p>
              <p>
                Our team is dedicated to providing exceptional customer service, fast delivery, and a seamless shopping experience. Whether you're shopping for daily essentials or special occasions, eMarket is your reliable partner.
              </p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-2xl p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-4">🛒</div>
              <p className="text-gray-500">eMarket Store</p>
              <p className="text-sm text-gray-400">Trusted by 50,000+ customers</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-orange-100 text-[#f38118] rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                  {member.image}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose eMarket?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FiTruck, title: 'Free Delivery', desc: 'On orders above ₹2000' },
              { icon: FiShield, title: 'Secure Payment', desc: '100% secure transactions' },
              { icon: FiHeadphones, title: '24/7 Support', desc: 'Always here to help' },
              { icon: FiRefreshCw, title: 'Easy Returns', desc: '7-day return policy' },
              { icon: FiAward, title: 'Quality Assured', desc: 'Only genuine products' },
              { icon: FiHeart, title: 'Best Prices', desc: 'Competitive market rates' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-[#f38118] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-lg mb-8 opacity-90">Join thousands of happy customers today</p>
          <a
            href="/products"
            className="inline-block bg-[#f38118] hover:bg-[#e67716] text-white px-10 py-4 rounded-full font-bold text-lg transition-colors"
          >
            Shop Now
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutPage;
