import { motion } from "framer-motion";
import { FaPhoneAlt, FaBriefcase, FaUser } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
};

const NeedLoanSection = () => {
  return (


    <div className="py-24 px-6 md:px-20 bg-gradient-to-br from-indigo-100 via-white to-blue-100 relative overflow-hidden">

      {/* 🔥 Background Glow */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-blue-500/30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-500/30 blur-[120px] rounded-full"></div>

      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        Need a Loan?
      </motion.h2>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto relative z-10">

        {/* Business Loan */}
        <motion.div
         whileHover={{ scale: 1.1 }}
          className="relative p-[2px] rounded-3xl group"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          {/* Glow Border */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-md transition duration-500"></div>

          <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-3xl text-center shadow-xl">

            <motion.div
              className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-2xl mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <FaBriefcase />
            </motion.div>

            <h3 className="text-xl font-semibold mb-2">Business Loan</h3>
            
            <p className="text-gray-600 mb-4">
              Get quick funding for your business growth with minimal documentation.
            </p>

            <a
              href="tel:9010031003"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
            >
              <FaPhoneAlt /> 9010031003
            </a>

          </div>
        </motion.div>

        {/* Personal Loan */}
        <motion.div
         whileHover={{ scale: 1.1 }}
          className="relative p-[2px] rounded-3xl group"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          {/* Glow Border */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 blur-md transition duration-500"></div>

          <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-3xl text-center shadow-xl">

            <motion.div
              className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-2xl mb-4"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FaUser />
            </motion.div>

            <h3 className="text-xl font-semibold mb-2">Personal Loan</h3>
            
            <p className="text-gray-600 mb-4">
              Instant personal loans for your urgent needs with fast approvals.
            </p>

            <a
              href="tel:9266926617"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
            >
              <FaPhoneAlt /> 9266926617
            </a>

          </div>
        </motion.div>

      </div>

      {/* Bottom CTA */}
      <motion.div
       whileHover={{ scale: 1.1 }}
        className="mt-16 text-center relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-gray-700 mb-4">
          Talk to our experts and get the best loan offers tailored for you.
        </p>

        <button className="bg-gradient-to-r from-blue-600 cursor-pointer to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-110 transition">
          Apply Now
        </button>
      </motion.div>

    </div>
  );
};

export default NeedLoanSection;