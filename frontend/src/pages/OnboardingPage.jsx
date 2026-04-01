import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiCheck } from 'react-icons/fi';

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);

  const requestLocation = async () => {
    setIsRequesting(true);
    
    // Navigate to the location permission page
    localStorage.setItem('hasCompletedOnboarding', 'true');
    navigate('/location-permission');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background Decorations */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"
      />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8 relative z-10"
      >
        <img 
          src="/assets/logo1.png" 
          alt="Easy Mart" 
          className="w-32 h-32 sm:w-40 sm:h-40 object-contain mx-auto"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-2xl sm:text-3xl font-black text-white mb-3 text-center relative z-10"
      >
        Welcome to Easy Mart
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-white/90 text-sm sm:text-base text-center mb-10 relative z-10"
      >
        Get the best shopping experience<br />with personalized deals near you
      </motion.p>

      {/* Location Animation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="relative z-10 mb-8"
      >
        {/* Pulsing Location Icon */}
        <div className="relative">
          {/* Outer Pulse Rings */}
          <motion.div
            animate={{
              scale: [1, 2, 3],
              opacity: [0.5, 0.2, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut"
            }}
            className="absolute inset-0 bg-white/30 rounded-full"
          />
          <motion.div
            animate={{
              scale: [1, 1.5, 2],
              opacity: [0.5, 0.3, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 0.5,
              ease: "easeOut"
            }}
            className="absolute inset-0 bg-white/20 rounded-full"
          />
          
          {/* Location Icon Container */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-full flex items-center justify-center shadow-2xl relative z-10"
          >
            <FiMapPin className="w-12 h-12 sm:w-14 sm:h-14 text-orange-500" />
          </motion.div>

          {/* Success Check */}
          {locationEnabled && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
              className="absolute -top-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <FiCheck className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Description */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-center mb-8 relative z-10"
      >
        <h2 className="text-white font-bold text-lg mb-2">
          Enable Location Services
        </h2>
        <p className="text-white/80 text-sm max-w-xs mx-auto">
          Allow location access to see stores near you and get faster delivery estimates
        </p>
      </motion.div>

      {/* Enable Location Button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        whileTap={{ scale: 0.95 }}
        onClick={requestLocation}
        disabled={isRequesting}
        className={`w-full max-w-xs py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-lg mb-4 relative z-10 transition-all ${
          locationEnabled
            ? 'bg-green-500 text-white'
            : 'bg-white text-orange-600 hover:bg-orange-50'
        }`}
      >
        {isRequesting ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-orange-600 border-t-transparent rounded-full"
            />
            <span>Enabling...</span>
          </>
        ) : (
          <>
            <FiMapPin className="w-5 h-5" />
            <span>Enable Location</span>
          </>
        )}
      </motion.button>

      {/* Privacy Note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="text-white/60 text-xs mt-6 text-center relative z-10"
      >
        We respect your privacy. Your location is only used to improve your shopping experience.
      </motion.p>
    </div>
  );
};

export default OnboardingPage;
