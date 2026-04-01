import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp
} from "react-icons/fa";
import { Link } from "react-router-dom";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Footer = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white pt-32 pb-16 px-6 md:px-20 relative overflow-hidden">

      {/* 🔥 Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      {/* Main Grid */}
      <motion.div
        className="grid md:grid-cols-4 gap-14 mb-16 relative z-10"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >

        {/* Company */}
        <motion.div variants={fadeUp}>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            YSS Direct Credit Pvt. Ltd.
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Best loan solutions with lowest interest, fast approval & full transparency.
          </p>
        </motion.div>

        {/* Links */}
        <motion.div variants={fadeUp}>
          <h2 className="text-2xl font-semibold mb-5">Quick Links</h2>
          <ul className="space-y-3 text-lg text-gray-300">
            <li><Link to="/home" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-white transition">Home</Link></li>
            <li><Link to="/products" className="hover:text-white transition">Products</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </motion.div>

        {/* Address + Map */}
        <motion.div variants={fadeUp}>
          <h2 className="text-2xl font-semibold mb-5 flex items-center gap-2">
            <FaMapMarkerAlt /> Our Address
          </h2>

          <p className="text-gray-300 text-base mb-4 leading-relaxed">
            Vision Business Park,<br />
            2nd Floor, Tower A,<br />
            Knowledge Park -3, Greater Noida,<br />
            UP - 201306
          </p>

          {/* ✅ FIXED WORKING MAP */}
          <iframe
            src="https://maps.google.com/maps?q=28.479566,77.481441&z=15&output=embed"
            className="w-full h-44 rounded-xl border-0"
            loading="lazy"
          ></iframe>
        </motion.div>

        {/* Contact + Newsletter */}
        <motion.div variants={fadeUp}>
          <h2 className="text-2xl font-semibold mb-5 flex items-center gap-2">
            <FaPhoneAlt /> Contact
          </h2>

          <p className="text-lg text-gray-300 mb-2">Business: 9010031003</p>
          <p className="text-lg text-gray-300 mb-4">Personal: 9266926617</p>

          

          {/* Social */}
          <div className="flex gap-4 mt-5">
            {[FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube].map((Icon, i) => (
              <motion.div
                key={i}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 cursor-pointer"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Icon />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </motion.div>

      {/* Bottom */}
      <motion.div
        className="border-t border-gray-700 pt-6 text-center text-gray-400 hover:scale-95 text-lg  relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        © 2026 YSS Direct Credit Pvt. Ltd. All rights reserved
      </motion.div>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919010031003"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg z-50 hover:scale-110 transition"
      >
        <FaWhatsapp className="text-white text-2xl" />
      </a>

    </div>
  );
};

export default Footer;