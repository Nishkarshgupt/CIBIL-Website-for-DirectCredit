import React from "react";
import { motion } from "framer-motion";
import BusinessLoan from "../images/businessLoan.jpeg"
import HomeLoan from "../images/HomeLoan.jpeg"
import StartUpBusiness from "../images/StartUpBusiness.jpeg"
import PersonalLoan from "../images/PersonalLoan.jpg"


const loans = [
  {
    title: "Home Loan",
    img: HomeLoan,
  },
  {
    title: "Business Loan",
    img: BusinessLoan,
  },
  {
    title: "Personal Loan",
    img: PersonalLoan,
  },
  {
    title: "Loan Against Property",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    title: "Mortgage Loan",
    img: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c",
  },
  {
    title: "SME Loans",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
  },
  {
    title: "Working Capital",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
  },
  {
    title: "Startup Loan",
    img: StartUpBusiness,
  },
  {
    title: "Project Loan",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 }
  })
};

const LoanSection = () => {
  return (
    <div className="py-14 px-6 md:px-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">

      {/* 🔥 Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-400/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-400/20 blur-[140px] rounded-full"></div>

      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center mb-16 
        bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 
        bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Our Loan Products
      </motion.h2>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 relative z-10">
        {loans.map((loan, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative group rounded-3xl p-[2px]"
          >
            {/* 🔥 Glow Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 blur-md transition duration-500"></div>

            {/* Card */}
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition duration-300">

              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={`${loan.img}?auto=format&fit=crop&w=800&q=80`}
                  alt={loan.title}
                  className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                {/* Title */}
                <h3 className="absolute bottom-4 left-4 text-white text-xl font-semibold drop-shadow-lg">
                  {loan.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6 text-center">

                {/* Small Description */}
                <p className="text-gray-600 text-md mb-4">
                  Get the best {loan.title.toLowerCase()} with lowest interest & quick approval.
                </p>

                {/* Button */}
                <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-xl font-medium shadow-md hover:scale-105 hover:shadow-lg transition">
                  Apply Now
                </button>

              </div>

            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default LoanSection;