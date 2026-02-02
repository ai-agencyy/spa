import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

interface ReviewCardProps {
  rating: number;
  text: string;
  author?: string;
  index: number;
}

const ReviewCard = ({ rating, text, author, index }: ReviewCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className={`text-lg ${
              i < rating ? 'text-gold-500' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-brown-700 font-semibold">{rating}.0</span>
      </div>
      <p className="text-brown-600 mb-4 leading-relaxed italic">"{text}"</p>
      {author && (
        <p className="text-brown-500 font-medium text-sm">— {author}</p>
      )}
    </motion.div>
  );
};

export default ReviewCard;
