import { motion } from "framer-motion";
import { FaCalculator } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const EMICalculatorCard = () => {
  return (
    <motion.div
      className="relative p-12 rounded-3xl text-center mx-6
                 bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-500
                 shadow-2xl hover:shadow-3xl transition duration-700
                 overflow-hidden cursor-pointer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      whileHover={{ scale: 1.06 }}
    >
      {/* 🔥 Animated Glow Circles */}
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute -bottom-20 right-20 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>

      {/* Icon */}
      <motion.div
        className="flex items-center justify-center w-20 h-20 mx-auto rounded-full 
                   bg-white/30 backdrop-blur-md text-white text-4xl mb-6 shadow-lg"
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <FaCalculator />
      </motion.div>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 uppercase drop-shadow-lg">
        EMI Calculator
      </h2>

      {/* Description */}
      <p className="text-white/90 text-lg mb-6 px-2 md:px-10 leading-relaxed drop-shadow-md">
        Plan your budget smartly before you borrow. Calculate your EMI instantly!
      </p>

      {/* Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() =>
          window.open(
            "https://directcredit.in/emi-calculator-personal-and-business-loans/",
            "_blank"
          )
        }
        className="mt-2 bg-white text-blue-600 font-bold px-10 py-3 rounded-3xl
                   hover:bg-gradient-to-r hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500
                   hover:text-white transition-all duration-500 shadow-lg"
      >
        Calculate Now
      </motion.button>
    </motion.div>
  );
};

export default EMICalculatorCard;