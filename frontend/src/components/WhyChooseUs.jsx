import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useMotionTemplate } from "framer-motion";
import { FaPercentage, FaBolt, FaShieldAlt, FaClock } from "react-icons/fa";

const features = [
  {
    icon: <FaPercentage />,
    title: "Lowest Rate of Interest",
    desc: "Get loans at highly competitive interest rates tailored to your needs.",
  },
  {
    icon: <FaShieldAlt />,
    title: "100% Transparency",
    desc: "No hidden charges. Complete clarity in loan terms and conditions.",
  },
  {
    icon: <FaBolt />,
    title: "Quick Disbursal",
    desc: "Instant approvals and fast loan disbursement process.",
  },
  {
    icon: <FaClock />,
    title: "Fast Processing",
    desc: "Minimal documentation with super fast approval timelines.",
  },
];

const stats = [
  { value: "10,000+", label: "Loans Financed" },
  { value: "200+", label: "Employees" },
  { value: "70+", label: "Bank & NBFC Partners" },
  { value: "95%", label: "Satisfied Customers" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
};

const WhyChooseUs = () => {

  const ref = useRef(null);
  
  // 🔥 Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  
  // 🔥 Transform Effects
  const y = useTransform(scrollYProgress, [0, 1], [250, -250]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.05, 0.8]);
  

  const blur = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, 4]);
  const blurValue = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale,  filter: blurValue, }}
      className="py-20 px-6 md:px-20 bg-gradient-to-br from-blue-100 via-white to-purple-100 relative overflow-hidden"
    >

      {/* 🔥 Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/30 blur-[120px] rounded-full"></div>

      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        Why Choose Us?
      </motion.h2>

      {/* Cards */}
      <div className="grid md:grid-cols-4 gap-10 relative z-10">
        {features.map((item, i) => (
          <motion.div
            key={i}
            className="relative p-[2px] rounded-3xl group"
            initial="hidden"
            whileInView="visible"
             whileHover={{ scale: 1.1 }}
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-100 blur-md transition duration-500"></div>

            <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-3xl text-center shadow-xl">

              <motion.div
                className="w-16 h-16 mx-auto flex items-center justify-center rounded-full 
                           bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl mb-5"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {item.icon}
              </motion.div>

              <h3 className="font-semibold text-lg mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        className="mt-20 grid md:grid-cols-4 gap-8 text-center relative z-10"
        initial="hidden"
        whileInView="visible"
        
        viewport={{ once: true }}
        variants={fadeUp}
      >
        {stats.map((item, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-2xl shadow-xl"
            whileHover={{ scale: 1.1 }}
          >
            <h3 className="text-3xl font-bold">{item.value}</h3>
            <p className="text-sm mt-2">{item.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Extra Info */}
      <motion.div
        className="mt-20 bg-white/90 backdrop-blur-xl p-10 rounded-3xl 
                   shadow-[0_20px_60px_rgba(0,0,0,0.2)] text-center max-w-4xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
         whileHover={{ scale: 1.1 }}
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <h3 className="text-2xl font-semibold mb-3 text-blue-600">
          Direct Credit Building Strategies
        </h3>
        <p className="text-gray-700 leading-relaxed">
          We help you improve your credit profile and increase your loan approval chances with expert guidance, smart financial planning, and personalized loan solutions.
        </p>
      </motion.div>

    </motion.div>
  );
};

export default WhyChooseUs;