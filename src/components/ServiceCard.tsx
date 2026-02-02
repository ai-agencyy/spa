import { motion } from 'framer-motion';
import { IconType } from 'react-icons';

interface ServiceCardProps {
  icon: IconType;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mb-6 mx-auto"
      >
        <Icon className="text-3xl text-gold-600" />
      </motion.div>
      <h3 className="text-2xl font-display font-semibold text-brown-700 mb-4 text-center">
        {title}
      </h3>
      <p className="text-brown-600 text-center leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
