import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown, FiChevronUp, FiHelpCircle } from 'react-icons/fi';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Ordering & Payment',
      questions: [
        {
          q: 'How do I place an order?',
          a: 'Browse products, add them to cart, and proceed to checkout. You can pay online or choose Cash on Delivery (COD) where available.'
        },
        {
          q: 'What payment methods do you accept?',
          a: 'We accept UPI (GPay, PhonePe, Paytm), Credit/Debit cards, Net Banking, and Cash on Delivery for eligible orders.'
        },
        {
          q: 'Is it safe to use my credit card?',
          a: 'Yes! We use 256-bit SSL encryption to protect your payment information. We are PCI DSS compliant.'
        },
        {
          q: 'Can I modify or cancel my order?',
          a: 'Orders can be modified or cancelled within 2 hours of placing, before they are processed for shipment.'
        }
      ]
    },
    {
      category: 'Shipping & Delivery',
      questions: [
        {
          q: 'What are your delivery charges?',
          a: 'Free delivery on orders above ₹2000. For orders below ₹2000, a delivery fee of ₹40 applies.'
        },
        {
          q: 'How long does delivery take?',
          a: 'Standard delivery: 24-48 hours. Express delivery (additional ₹50): Same day for orders before 2 PM.'
        },
        {
          q: 'Can I track my order?',
          a: 'Yes! Once shipped, you will receive tracking details via SMS and email. You can also track from your account dashboard.'
        },
        {
          q: 'Do you deliver to my area?',
          a: 'We currently deliver to major cities and expanding. Enter your PIN code on the homepage to check availability.'
        }
      ]
    },
    {
      category: 'Returns & Refunds',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We accept returns within 7 days of delivery if the product is unused, in original packaging, and with all tags attached.'
        },
        {
          q: 'How do I request a return?',
          a: 'Go to your account > Orders > Select order > Request Return. Our team will pick up the item within 48 hours.'
        },
        {
          q: 'When will I get my refund?',
          a: 'Refunds are processed within 5-7 business days after the returned product is received and inspected.'
        },
        {
          q: 'What if I receive a damaged product?',
          a: 'Contact us within 48 hours of delivery with photos. We will arrange return and full refund or replacement immediately.'
        }
      ]
    },
    {
      category: 'Products & Quality',
      questions: [
        {
          q: 'Are your products genuine?',
          a: 'Absolutely! We source directly from authorized distributors and manufacturers. All products are 100% genuine.'
        },
        {
          q: 'What if a product is out of stock?',
          a: 'If an item goes out of stock after you order, we will notify you and either refund or offer a similar alternative.'
        },
        {
          q: 'Do you offer bulk discounts?',
          a: 'Yes! For orders above ₹10,000, contact us at bulk@emarket.com for special pricing.'
        },
        {
          q: 'How do I know product expiry dates?',
          a: 'All products listed show expiry dates. We only sell products with minimum 6 months shelf life.'
        }
      ]
    },
    {
      category: 'Account & Support',
      questions: [
        {
          q: 'How do I reset my password?',
          a: 'Click "Forgot Password" on login page, enter your email, and follow the reset link sent to you.'
        },
        {
          q: 'How can I update my profile?',
          a: 'Log in, go to Account > Profile, and edit your details. Save changes to update.'
        },
        {
          q: 'How do I contact customer support?',
          a: 'Call us at 1900 446688 (Mon-Sat, 8AM-8PM), email support@emarket.com, or use the Contact Us page.'
        },
        {
          q: 'Is my personal information safe?',
          a: 'We take privacy seriously. Your data is encrypted and never sold to third parties. Read our Privacy Policy for more.'
        }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-orange-100 text-[#f38118] rounded-full flex items-center justify-center mx-auto mb-4">
            <FiHelpCircle size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-600 text-lg">
            Find answers to common questions about our services
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {faqs.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-[#f38118] rounded-full"></span>
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.questions.map((faq, qIdx) => (
                  <div
                    key={qIdx}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === `${sectionIdx}-${qIdx}` ? null : `${sectionIdx}-${qIdx}`)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                      {openIndex === `${sectionIdx}-${qIdx}` ? (
                        <FiChevronUp className="text-[#f38118] flex-shrink-0" />
                      ) : (
                        <FiChevronDown className="text-gray-400 flex-shrink-0" />
                      )}
                    </button>
                    {openIndex === `${sectionIdx}-${qIdx}` && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-4"
                      >
                        <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 bg-gradient-to-r from-[#f38118] to-orange-500 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
          <p className="mb-6 opacity-90">Our support team is here to help you 24/7</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:1900446688"
              className="bg-white text-[#f38118] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Call Us: 1900 446688
            </a>
            <a
              href="/contact"
              className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-[#f38118] transition-colors"
            >
              Contact Form
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FAQPage;
