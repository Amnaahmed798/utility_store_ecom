import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowRight, FiTag } from 'react-icons/fi';

const BlogPage = () => {
  const posts = [
    {
      id: 1,
      title: '10 Tips for Healthy Grocery Shopping on a Budget',
      excerpt: 'Learn how to make smart choices while shopping for groceries without breaking the bank. From seasonal produce to bulk buying strategies...',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80',
      category: 'Tips & Advice',
      author: 'Priya Sharma',
      date: '2024-02-15',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'The Benefits of Organic Food: Is It Worth the Price?',
      excerpt: 'Organic food has gained popularity, but is it really healthier? We explore the benefits, drawbacks, and when it makes sense to go organic...',
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80',
      category: 'Health & Nutrition',
      author: 'Dr. Rahul Verma',
      date: '2024-02-10',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'How to Read Food Labels Like a Pro',
      excerpt: 'Understanding food labels can help you make healthier choices. Learn to decode nutritional information, ingredient lists, and hidden sugars...',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&w=800&q=80',
      category: 'Health & Nutrition',
      author: 'Neha Gupta',
      date: '2024-02-05',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Meal Prep 101: Save Time and Eat Healthy',
      excerpt: 'Meal prepping is the secret to eating well even on busy weekdays. Discover our complete guide to successful meal prep...',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      category: 'Recipes',
      author: 'Chef Amit Kumar',
      date: '2024-02-01',
      readTime: '8 min read'
    },
    {
      id: 5,
      title: 'Seasonal Fruits and Vegetables: A Complete Guide',
      excerpt: 'Eating seasonal produce is fresher, tastier, and better for your wallet. Here\'s what\'s in season each month in India...',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
      category: 'Groceries',
      author: 'Ritu Sharma',
      date: '2024-01-28',
      readTime: '5 min read'
    },
    {
      id: 6,
      title: 'Zero Waste Kitchen: Reduce, Reuse, Recycle',
      excerpt: 'Learn practical tips to minimize food waste and single-use plastics in your kitchen. Small changes make a big impact...',
      image: 'https://images.unsplash.com/photo-1528735736836-94a1979d1063?auto=format&fit=crop&w=800&q=80',
      category: 'Sustainability',
      author: 'Vikram Singh',
      date: '2024-01-20',
      readTime: '6 min read'
    }
  ];

  const categories = ['All', 'Tips & Advice', 'Health & Nutrition', 'Recipes', 'Groceries', 'Sustainability'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Blog & News</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest tips, recipes, and news about healthy living and smart shopping
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-6 py-2.5 rounded-full border border-gray-300 text-gray-700 hover:border-[#f38118] hover:text-[#f38118] transition-colors font-medium"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#f38118] text-white px-3 py-1 rounded-full text-xs font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FiCalendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiUser size={14} />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiTag size={14} />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#f38118] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <span className="text-[#f38118] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read More <FiArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-[#f38118] hover:bg-[#e67716] text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Load More Articles
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default BlogPage;
