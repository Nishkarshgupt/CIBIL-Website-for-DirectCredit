// components/FloatingLogo.jsx
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";

const FloatingLogo = ({ imageDC, size = "md" }) => {
  const ref = useRef(null);

  // Mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useTransform(mouseX, [0, 1], [-15, 15]);
  const y = useTransform(mouseY, [0, 1], [-15, 15]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Size classes
  const sizes = {
    sm: "w-[200px] h-[200px] md:w-[300px] md:h-[300px]",
    md: "w-[260px] h-[260px] md:w-[380px] md:h-[380px]",
    lg: "w-[320px] h-[320px] md:w-[450px] md:h-[450px]",
  };

  return (
    <div
      ref={ref}
      className="flex justify-center items-center relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle Glow Circle */}
      <div
        className={`absolute ${sizes[size]} bg-gradient-to-r from-blue-400/30 via-purple-400/30 to-indigo-400/30 blur-3xl rounded-full animate-pulse`}
      ></div>

      {/* Floating Logo */}
      <motion.img
        src={imageDC}
        alt="Direct Credit"
        className={`relative z-10 ${sizes[size]} object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-full p-4 bg-white/20 backdrop-blur-md`}
        style={{ x, y }}
        animate={{ rotate: [0, -2, 2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.08 }}
      />
    </div>
  );
};

export default FloatingLogo;