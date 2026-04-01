import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiSearch } from 'react-icons/fi';
import { useLocation } from '../context/LocationContext';

const LocationPermissionPage = () => {
  const navigate = useNavigate();
  const { userLocation, setLocation: saveUserLocation } = useLocation();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');

  useEffect(() => {
    // Request location on mount
    requestLocation();
  }, []);

  const requestLocation = () => {
    setLoading(true);
    setError(null);

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoading(false);
        },
        (err) => {
          console.error('Location error:', err);
          setError('Unable to get your location. Please enable location services.');
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    setShowAddressForm(true);
  };

  const handleContinue = () => {
    if (address.trim() && landmark.trim()) {
      saveUserLocation(address, landmark);
      navigate('/home');
    }
  };

  const isFormValid = address.trim() && landmark.trim();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header with Search */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-3 sticky top-0 z-50 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-full flex items-center px-4 py-2">
            <FiSearch className="w-5 h-5 text-white mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search your location..."
              className="bg-transparent border-none outline-none text-white placeholder:text-white/70 flex-1 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gray-200 min-h-[50vh] sm:min-h-[60vh]">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-orange-500 border-t-transparent rounded-full mb-3 sm:mb-4"
            />
            <p className="text-gray-600 font-medium text-sm sm:text-base text-center">Getting your location...</p>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <FiMapPin className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mb-4" />
            <p className="text-gray-600 font-medium mb-4 text-sm sm:text-base">{error}</p>
            <button
              onClick={requestLocation}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold transition-all text-sm sm:text-base"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Embedded Google Maps - Full Screen */}
            <div className="absolute inset-0 w-full h-full">
              <iframe
                src={`https://maps.google.com/maps?q=${location?.lat},${location?.lng}&z=15&output=embed`}
                className="w-full h-full border-0"
                title="Location Map"
                style={{ minHeight: '100%' }}
              />
            </div>

            {/* Get Current Location Button - On Map */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10">
              <button
                onClick={requestLocation}
                className="bg-white hover:bg-gray-100 text-gray-700 px-4 py-2.5 rounded-full font-medium text-xs sm:text-sm shadow-lg flex items-center gap-2 transition-all whitespace-nowrap"
              >
                <FiMapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Get Current Location</span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Bottom Action Panel */}
      {!loading && !error && location && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
          className="bg-white rounded-t-3xl shadow-2xl p-4 sm:p-6 pb-6 sm:pb-8"
        >
          <div className="max-w-4xl mx-auto">
            {!showAddressForm ? (
              <>
                {/* Confirm Button */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirm}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg transition-all"
                >
                  <span>Confirm Location</span>
                </motion.button>
              </>
            ) : (
              <>
                {/* Address Form */}
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                      Address / Area
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Street 5, House 123, Gulshan-e-Iqbal"
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                      Nearby Landmark
                    </label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. Near Imtiaz Super Market, NIPA Chowrangi"
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleContinue}
                    disabled={!isFormValid}
                    className={`w-full py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg transition-all ${
                      isFormValid
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Continue</span>
                  </motion.button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default LocationPermissionPage;
