import { motion } from 'framer-motion';

const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: February 16, 2026</p>

        <div className="prose max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using eMarket, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
            <p>
              eMarket provides an online marketplace for purchasing grocery and general store products. We facilitate transactions between buyers and sellers/product suppliers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Responsibilities</h2>
            <p>As a user, you agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate and complete information when creating an account</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Notify us immediately of any unauthorized account use</li>
              <li>Use the service only for lawful purposes</li>
              <li>Not attempt to circumvent security measures</li>
              <li>Not use automated tools to access the service (except for search engines)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Product Information</h2>
            <p>
              We strive to display accurate product information, including prices, descriptions, and images. However, errors may occur. We reserve the right to correct any inaccuracies, including pricing errors, even after an order has been placed.
            </p>
            <p className="mt-2">
              If a product's price is incorrect due to an error, we will notify you and give you the option to cancel the order or proceed at the correct price.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Orders & Payment</h2>
            <p>When you place an order:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You confirm you are at least 18 years old or have parental consent</li>
              <li>You represent that you have the legal authority to make the purchase</li>
              <li>All payments must be made through approved payment methods</li>
              <li>Orders are subject to availability and acceptance by us</li>
            </ul>
            <p className="mt-2">
              We reserve the right to refuse or cancel any order for reasons including but not limited to: product unavailability, pricing errors, suspected fraud, or violation of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Shipping & Delivery</h2>
            <p>
              Delivery times are estimates only. We are not liable for delays caused by factors beyond our control (courier delays, weather, etc.). Risk of loss and title pass to you upon delivery to the carrier.
            </p>
            <p className="mt-2">
              Please inspect packages upon receipt. Any damage or shortage must be reported within 48 hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Returns & Refunds</h2>
            <p>
              We accept returns for eligible products within 7 days of delivery. Products must be unused, in original packaging with all tags attached. Some products (perishables, personal use items) may not be returnable.
            </p>
            <p className="mt-2">
              Refunds will be processed to the original payment method within 5-7 business days after we receive and inspect the returned item.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Intellectual Property</h2>
            <p>
              All content on this website (logos, text, graphics, images) is the property of eMarket and protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Limitation of Liability</h2>
            <p>
              eMarket shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our service. Our total liability shall not exceed the amount paid by you in the past 6 months.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless eMarket and its affiliates from any claims, damages, or expenses arising from your use of the service, violation of these terms, or infringement of any third-party rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the updated terms. We will post the updated terms on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be resolved in courts of Mumbai, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Contact</h2>
            <div className="mt-4 p-6 bg-gray-50 rounded-lg">
              <p><strong>eMarket</strong></p>
              <p>Email: legal@emarket.com</p>
              <p>Phone: 1900 446688</p>
              <p>Address: 123 Business Park, Tower A, Mumbai, Maharashtra 400001</p>
            </div>
          </section>
        </div>

        <div className="mt-12 p-6 bg-orange-50 rounded-xl border border-orange-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Agreement to Terms</h3>
          <p className="text-gray-700">
            By using eMarket, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree, please do not use our service.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default TermsPage;
