import React from "react";
import { motion } from "framer-motion";
import AboutSections from "../components/AboutSections";
import DCCertificate from "../images/DC-certificate.jpg"
import Footer from "../components/Footer";


const fade = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
};

const About = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-100 overflow-hidden">

      {/* 🔥 HERO */}
      <section className="py-10 px-6 md:px-20 relative overflow-hidden">

        {/* 🔥 Background Glow */}
        <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-blue-500/30 blur-[140px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-500/30 blur-[140px] rounded-full"></div>

        {/* 🔥 Heading */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-center mb-5 
    bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 
    bg-clip-text text-transparent drop-shadow-lg leading-tight"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Your Trusted Financial Partner
        </motion.h1>

        {/* 🔥 Subheading */}
        <motion.p
          className="text-center text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-14 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Making loans simple, fast, and stress-free.
        </motion.p>

        {/* 🔥 Content Section */}
        <div className="grid md:grid-cols-2 gap-5 items-center">

          {/* LEFT TEXT */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-800 text-lg md:text-xl leading-relaxed font-medium">
              Welcome to <span className="text-blue-600 font-semibold">Direct Credit</span>, your trusted partner in securing the financial support you need to achieve your dreams.
            </p>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              We understand that navigating the world of loans can be overwhelming, and that’s where we come in. With our expertise and dedication, we make the process of acquiring loans straightforward and stress-free.
            </p>

            {/* 🔥 Highlight Box */}
            <div className="mt-6 relative p-[2px] rounded-2xl group">

              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-lg opacity-0 group-hover:opacity-100 rounded-2xl transition duration-500"></div>

              <div className="relative bg-white/90 backdrop-blur-xl p-6 rounded-2xl shadow-xl border-l-4 border-blue-500">
                <p className="italic text-gray-800 text-base md:text-lg leading-relaxed">
                  “We are proud to be a trusted financial partner, committed to excellence and reliability in all our services. As an ISO 9001:2015 certified institution, we ensure high-quality and customer-focused financial solutions.”
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="flex justify-center items-center"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">

              {/* 🔥 Glow Behind Image */}
              <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-3xl"></div>

              {/* Image Container */}
              <div className="relative z-10 bg-white/10 backdrop-blur-lg p-4 rounded-3xl shadow-2xl">

                <img
                  src={DCCertificate}
                  alt="Direct Credit Certificate"
                  className="w-[280px] md:w-[420px] h-auto object-contain rounded-2xl 
            hover:scale-105 transition duration-500"
                />

              </div>

            </div>
          </motion.div>

        </div>

      </section>


      <AboutSections />
      {/* 🔥 GET IN TOUCH */}
      {/* <section className="text-center py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">

        <motion.h2
          className="text-3xl font-bold mb-6"
          initial="hidden"
          whileInView="visible"
          variants={fade}
        >
          Get in Touch
        </motion.h2>

        <motion.p
          className="max-w-2xl mx-auto mb-6"
          initial="hidden"
          whileInView="visible"
          variants={fade}
        >
          Whether it’s a personal loan, home loan, or business loan — Direct Credit is here to help you achieve your financial goals.
        </motion.p>

        <motion.button
          className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-semibold shadow-lg"
          whileHover={{ scale: 1.1 }}
        >
          Contact Now
        </motion.button>

      </section> */}

      <Footer />
      
    </div>
  );
};

export default About;