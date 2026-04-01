import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/HomePage';
import ProductsPage from '../pages/ProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import CategoriesPage from '../pages/CategoriesPage';
import CategoryPage from '../pages/CategoryPage';
import DealsPage from '../pages/DealsPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import AccountPage from '../pages/AccountPage';
import ContactPage from '../pages/ContactPage';
import AboutPage from '../pages/AboutPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import FAQPage from '../pages/FAQPage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';
import TermsPage from '../pages/TermsPage';
import BlogPage from '../pages/BlogPage';
import OrderTrackingPage from '../pages/OrderTrackingPage';
import OrderConfirmationPage from '../pages/OrderConfirmationPage';
import SplashScreen from '../pages/SplashScreen';
import OnboardingPage from '../pages/OnboardingPage';
import LocationPermissionPage from '../pages/LocationPermissionPage';
import ShopsPage from '../pages/ShopsPage';
import ShopDetailPage from '../pages/ShopDetailPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <SplashScreen />,
  },
  {
    path: '/onboarding',
    element: <OnboardingPage />,
  },
  {
    path: '/location-permission',
    element: <LocationPermissionPage />,
  },
  {
    path: '/shops',
    element: <ShopsPage />,
  },
  {
    path: '/shop/:slug',
    element: <ShopDetailPage />,
  },
  {
    path: '/home',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'product/:id', element: <ProductDetailPage /> },
      { path: 'category/:category', element: <CategoryPage /> },
      { path: 'category/a4-notebooks', element: <CategoryPage /> },
      { path: 'category/a5-notebooks', element: <CategoryPage /> },
      { path: 'category/diaries', element: <CategoryPage /> },
      { path: 'category/ball-pens', element: <CategoryPage /> },
      { path: 'category/gel-pens', element: <CategoryPage /> },
      { path: 'category/fountain-pens', element: <CategoryPage /> },
      { path: 'category/markers', element: <CategoryPage /> },
      { path: 'category/hb-pencils', element: <CategoryPage /> },
      { path: 'category/color-pencils', element: <CategoryPage /> },
      { path: 'category/water-colors', element: <CategoryPage /> },
      { path: 'category/acrylic-colors', element: <CategoryPage /> },
      { path: 'category/brushes', element: <CategoryPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'deals', element: <DealsPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'order-confirmation', element: <OrderConfirmationPage /> },
      { path: 'account', element: <AccountPage /> },
      { path: 'track-order', element: <OrderTrackingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'faq', element: <FAQPage /> },
      { path: 'privacy', element: <PrivacyPolicyPage /> },
      { path: 'terms', element: <TermsPage /> },
    ],
  },
  {
    path: '*',
    element: (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-8">Page not found</p>
          <a
            to="/"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    ),
  },
]);

export default router;
