import { motion } from 'framer-motion';

const SimpleHeroSection = () => {
  return (
    <section className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Stadium Lights Background */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('/assets/hero-slider/hero image.avif')"
        }}
      ></div>

      {/* Stadium Lights Effect */}
      <div className="absolute top-0 left-0 right-0 flex justify-around px-10">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-20 h-20 bg-yellow-200 rounded-full blur-3xl opacity-20 animate-pulse"
            style={{ animationDelay: `${i * 0.3}s` }}
          ></div>
        ))}
      </div>

      {/* Left Side - Text Content */}
      <div className="absolute left-10 lg:left-20 top-1/2 -translate-y-1/2 z-20 text-white">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
            SPORTS ZONE
          </span>
          <h1 className="text-3xl lg:text-5xl font-black mb-4 leading-tight">
            Your Cricket<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Journey, Powered</span> by Quality
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-2xl">
            Premium shoes for the perfect grip, bats for the ultimate strike, and medals for the final win. All at <span className="text-green-400 font-bold">NB Sports</span>
          </p>
          <div className="flex gap-4">
            <button className="bg-gradient-to-r from-[oklch(0.4_0.09_250.45)] via-green-600 to-emerald-600 hover:from-[oklch(0.4_0.09_250.45)] hover:via-green-500 hover:to-emerald-500 text-white px-10 py-5 rounded-full font-bold text-lg transition-all hover:scale-110 shadow-lg shadow-[oklch(0.4_0.09_250.45)]/50">
              Shop Now →
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-10 py-5 rounded-full font-bold text-lg transition-all hover:scale-110 border-2 border-white/30">
              View Collection
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Player Image (Larger, at edge) */}
      <div className="absolute right-0 lg:right-[-50px] bottom-0 w-[350px] lg:w-[500px] h-[450px] lg:h-[600px] z-30">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full h-full"
        >
          <div
            className="w-full h-full bg-cover bg-contain bg-no-repeat bg-bottom"
            style={{
              backgroundImage: "url('/assets/hero-slider/player.png')"
            }}
          ></div>
        </motion.div>
      </div>

      {/* White Slanted Ground (Tircha Design) - Sharper angle, extends towards ball */}
      <div 
        className="absolute bottom-0 right-0 left-[30%] h-68 bg-white z-10"
        style={{
          clipPath: 'polygon(0 100%, 70% 12%, 160% 100%, 0% 100%)'
        }}
      ></div>

      {/* Jumping Cricket Ball (Moved left, away from player) */}
      <div className="absolute bottom-8 left-[55%] lg:left-[55%] w-16 h-16 z-40">
        {/* Ball with bounce animation - Slower and lower */}
        <motion.div
          className="w-full h-full relative"
          animate={{
            y: [0, -40, 0],
            scaleY: [1, 0.95, 1],
            scaleX: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Cricket Ball Image from folder */}
          <img
            src="/assets/hero-slider/ball.png"
            alt="Cricket Ball"
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </motion.div>

        {/* Shadow on ground - Fixed position, syncs with ball */}
        <motion.div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-12 h-3 bg-black/40 rounded-full blur-md"
          animate={{
            scale: [1, 0.6, 1],
            opacity: [0.4, 0.1, 0.4]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Speed lines for ball */}
      <div className="absolute bottom-20 left-[52%] lg:left-[57%] z-30">
        <motion.div
          className="w-16 h-0.5 bg-gradient-to-r from-red-600 to-transparent"
          animate={{
            opacity: [0, 0.8, 0],
            x: [0, 20, 40]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="w-12 h-0.5 bg-gradient-to-r from-red-600 to-transparent -mt-2"
          animate={{
            opacity: [0, 0.6, 0],
            x: [0, 15, 30]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 0.1,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Ball Shadow on Ground - Fixed position */}
      <motion.div
        className="absolute bottom-4 left-[55%] lg:left-[60%] w-16 h-4 bg-black/30 rounded-full blur-md z-30"
        animate={{
          scale: [1, 0.6, 1],
          opacity: [0.3, 0.1, 0.3]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
};

export default SimpleHeroSection;
