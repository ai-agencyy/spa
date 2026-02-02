import { motion } from 'framer-motion';
import { 
  FiHeart, 
  FiDroplet, 
  FiWind, 
  FiActivity,
  FiPhone,
  FiMessageCircle,
  FiMapPin,
  FiClock
} from 'react-icons/fi';
import { FaStar, FaWhatsapp, FaHands } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import ReviewCard from './components/ReviewCard';
import TherapistCard from './components/TherapistCard';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  const services = [
    {
      icon: FaHands,
      title: 'Full Body Massage',
      description: 'Experience complete relaxation with our professional full body massage therapy designed to relieve tension and restore balance.',
    },
    {
      icon: FiHeart,
      title: 'Relaxation Therapy',
      description: 'Unwind and de-stress with our specialized relaxation techniques that promote deep tranquility and inner peace.',
    },
    {
      icon: FiDroplet,
      title: 'Aromatherapy',
      description: 'Enhance your wellness journey with therapeutic essential oils that soothe the mind, body, and spirit.',
    },
    {
      icon: FiWind,
      title: 'Stress Relief Massage',
      description: 'Targeted massage techniques to release built-up stress and tension, leaving you feeling refreshed and renewed.',
    },
    {
      icon: FiActivity,
      title: 'Wellness Treatments',
      description: 'Comprehensive wellness programs tailored to your individual needs for optimal health and vitality.',
    },
  ];

  const reviews = [
    {
      rating: 5,
      text: 'Hygienic setup, punctual service, relaxing experience.',
      author: 'Satisfied Customer',
    },
    {
      rating: 5,
      text: 'Best spa in city… Amazing experience.',
      author: 'Happy Client',
    },
    {
      rating: 5,
      text: 'Fantastic massage, highly recommended.',
      author: 'Regular Visitor',
    },
    {
      rating: 5,
      text: 'Professional therapists and clean environment. Will visit again!',
      author: 'Wellness Enthusiast',
    },
  ];

  const therapists = [
    {
      name: 'Twinkle',
      role: 'Senior Therapist',
      description: 'Expert in deep tissue and relaxation massage with over 5 years of experience.',
    },
    {
      name: 'Ruhi',
      role: 'Wellness Specialist',
      description: 'Specialized in aromatherapy and stress relief treatments.',
    },
    {
      name: 'Shalaka',
      role: 'Massage Therapist',
      description: 'Known for her gentle yet effective therapeutic techniques.',
    },
  ];

  // Gallery images - Replace these URLs with your actual spa images
  // To add your own images:
  // 1. Place images in the public/images folder
  // 2. Update the src paths to '/images/your-image-name.jpg'
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
      alt: 'Spa interior with relaxing ambiance',
      title: 'Relaxing Ambiance',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80',
      alt: 'Massage therapy room',
      title: 'Therapy Room',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80',
      alt: 'Aromatherapy session',
      title: 'Aromatherapy',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
      alt: 'Spa facilities',
      title: 'Premium Facilities',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80',
      alt: 'Wellness treatment area',
      title: 'Wellness Area',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
      alt: 'Spa reception area',
      title: 'Reception',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brown-700 mb-6">
              About Us
            </h2>
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-2xl ${
                      i < 4 ? 'text-gold-500' : i === 4 ? 'text-gold-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-brown-700">4.7</span>
              <span className="text-brown-600">(170+ reviews)</span>
            </div>
            <div className="space-y-6 text-lg text-brown-600 leading-relaxed">
              <p>
                <strong className="text-brown-700">Panch Indrayani Dazzle Spa</strong> is a premium wellness destination 
                in the heart of Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. With a stellar 4.7⭐ rating and 
                over 170+ positive reviews, we have established ourselves as the trusted choice for relaxation and 
                rejuvenation.
              </p>
              <p>
                What sets us apart is our unwavering commitment to <strong className="text-brown-700">hygiene</strong>, 
                <strong className="text-brown-700"> punctual service</strong>, and <strong className="text-brown-700">skilled therapists</strong>. 
                Our relaxing ambiance provides the perfect escape from the hustle and bustle of daily life.
              </p>
              <p>
                We take pride in serving our local community with dedication and care, ensuring every visit leaves you 
                feeling refreshed, restored, and ready to take on the world.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-beige-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brown-700 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-brown-600 max-w-2xl mx-auto">
              Discover our range of premium wellness treatments designed to rejuvenate your mind, body, and spirit.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brown-700 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-brown-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {reviews.map((review, index) => (
              <ReviewCard
                key={index}
                rating={review.rating}
                text={review.text}
                author={review.author}
                index={index}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <a
              href="https://www.google.com/maps/place/Panch+Indrayani+Dazzle+Spa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-semibold text-lg"
            >
              Read more reviews on Google
              <FaStar className="text-gold-500" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Therapists Section */}
      <section id="therapists" className="py-20 bg-beige-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brown-700 mb-4">
              Meet Our Therapists
            </h2>
            <p className="text-xl text-brown-600 max-w-2xl mx-auto">
              Our skilled and experienced therapists are dedicated to providing you with the best wellness experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {therapists.map((therapist, index) => (
              <TherapistCard
                key={therapist.name}
                name={therapist.name}
                role={therapist.role}
                description={therapist.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brown-700 mb-4">
              Our Spa Gallery
            </h2>
            <p className="text-xl text-brown-600 max-w-2xl mx-auto">
              Take a virtual tour of our premium spa facilities and serene environment
            </p>
          </motion.div>

          <Gallery images={galleryImages} />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brown-700 mb-4">
              Visit Us
            </h2>
            <p className="text-xl text-brown-600 max-w-2xl mx-auto">
              We're here to help you on your wellness journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="glass rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-display font-semibold text-brown-700 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FiMapPin className="text-gold-600 text-xl" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-brown-700 mb-1">Address</h4>
                      <p className="text-brown-600">
                        V878+6F6, Bhanudas Sabhahgrah Railway Station Road,<br />
                        Mhada Colony, Vedant Nagar, MIDC,<br />
                        Chhatrapati Sambhajinagar, Maharashtra 431005
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FiPhone className="text-gold-600 text-xl" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-brown-700 mb-1">Phone</h4>
                      <a href="tel:09673856525" className="text-gold-600 hover:text-gold-700 font-medium">
                        096738 56525
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FiClock className="text-gold-600 text-xl" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-brown-700 mb-1">Timings</h4>
                      <p className="text-brown-600">Open daily - Closes at 9:30 PM</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <motion.a
                    href="tel:09673856525"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gold-500 text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-gold-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <FiPhone />
                    Call Now
                  </motion.a>
                  <motion.a
                    href="https://wa.me/919673856525"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-green-500 text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp />
                    WhatsApp
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Google Maps */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass rounded-2xl overflow-hidden shadow-lg"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!4v1770009574394!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQzRnYVBLR1E.!2m2!1d19.86299577292379!2d75.31615738317731!3f180!4f10!5f0.7820865974627469"
                width="100%"
                height="100%"
                style={{ minHeight: '450px', border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Panch Indrayani Dazzle Spa Location"
                className="w-full h-full rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating Book Now Button */}
      <motion.a
        href="#contact"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 bg-gold-500 text-white px-6 py-4 rounded-full font-semibold shadow-2xl z-50 flex items-center gap-2 hover:bg-gold-600 transition-colors"
        aria-label="Book Appointment"
      >
        <FiMessageCircle className="text-xl" />
        <span className="hidden sm:inline">Book Now</span>
      </motion.a>
    </div>
  );
}

export default App;
