import { motion } from 'framer-motion';
import { FiPhone, FiMapPin, FiClock, FiFacebook, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-brown-700 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-display font-bold mb-4">
              पंच इंद्रायणी ड्याझल स्पा
            </h3>
            <p className="text-beige-200 leading-relaxed">
              Your trusted destination for premium wellness and relaxation in Chhatrapati Sambhajinagar.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-beige-200 hover:text-gold-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-beige-200 hover:text-gold-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-beige-200 hover:text-gold-400 transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="text-beige-200 hover:text-gold-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-xl font-display font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-gold-400 mt-1 flex-shrink-0" />
                <p className="text-beige-200 text-sm">
                  V878+6F6, Bhanudas Sabhahgrah Railway Station Road, Mhada Colony, Vedant Nagar, MIDC, Chhatrapati Sambhajinagar, Maharashtra 431005
                </p>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-gold-400" />
                <a href="tel:09673856525" className="text-beige-200 hover:text-gold-400 transition-colors">
                  096738 56525
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FiClock className="text-gold-400" />
                <p className="text-beige-200">Open daily - Closes at 9:30 PM</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-brown-600 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-beige-300 text-sm mb-4 md:mb-0">
            © 2026 Panch Indrayani Dazzle Spa. All rights reserved.
          </p>
          <div className="flex gap-4">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -2 }}
              className="text-beige-300 hover:text-gold-400 transition-colors"
              aria-label="Facebook"
            >
              <FiFacebook className="text-xl" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -2 }}
              className="text-beige-300 hover:text-gold-400 transition-colors"
              aria-label="Instagram"
            >
              <FiInstagram className="text-xl" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
