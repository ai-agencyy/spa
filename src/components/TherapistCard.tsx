import { motion } from 'framer-motion';

interface TherapistCardProps {
  name: string;
  role: string;
  description: string;
  index: number;
}

const TherapistCard = ({ name, role, description, index }: TherapistCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-24 h-24 bg-gradient-to-br from-gold-200 to-gold-400 rounded-full mx-auto mb-6 flex items-center justify-center"
      >
        <span className="text-3xl font-display font-bold text-brown-700">
          {name.charAt(0)}
        </span>
      </motion.div>
      <h3 className="text-2xl font-display font-semibold text-brown-700 mb-2">
        {name}
      </h3>
      <p className="text-gold-600 font-medium mb-4">{role}</p>
      <p className="text-brown-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default TherapistCard;
