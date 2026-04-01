import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ScrollTextSection = () => {
  const ref = useRef(null);

  // scroll progress detect karega
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // left to right
  const x1 = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  // right to left
  const x2 = useTransform(scrollYProgress, [0, 1], [200, -200]);

  return (
    <section
      ref={ref}
      className="py-30 overflow-hidden bg-gradient-to-r from-black via-gray-900 to-black"
    >

      {/* 🔥 Line 1 (Left → Right) */}
      <motion.div
        style={{ x: x1 }}
        className="whitespace-nowrap text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-10"
      >
        💰 INSTANT LOAN APPROVAL • LOW INTEREST RATES • FAST DISBURSAL • EASY EMI • APPLY NOW •
      </motion.div>

      {/* 🔥 Line 2 (Right → Left) */}
      <motion.div
        style={{ x: x2 }}
        className="whitespace-nowrap text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500"
      >
        🚀 PERSONAL LOAN • BUSINESS LOAN • HOME LOAN • WORKING CAPITAL • STARTUP FUNDING • QUICK APPROVAL •
      </motion.div>

    </section>
  );
};

export default ScrollTextSection;