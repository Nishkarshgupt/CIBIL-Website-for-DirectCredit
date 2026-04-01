import React from "react";
import { motion } from "framer-motion";
import LoanSection from "../components/LoanSection";
import HeroSection from "../components/HeroSection";
import WhyChooseUs from "../components/WhyChooseUs";
import NeedLoanSection from "../components/NeedLoanSection";
import Footer from "../components/Footer";
import BlogSection from "../components/BlogSection";
import ScrollTextSection from "../components/ScrollTextSection";
import EMICalculatorCard from "../components/EMICalculatorCard";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Home = () => {
  return (
    <div className="space-y-16 overflow-x-hidden">

      {/* Hero Section */}
      {/* <motion.div
        className="text-center py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <h1 className="text-4xl font-bold">
          CALL NOW TO START YOUR LOAN PROCESS
        </h1>
        <p className="mt-4">
          Fast approvals, lowest interest & quick disbursal
        </p>
      </motion.div> */}

      <HeroSection />

      {/* 🔥 Loan Cards Section */}
      <LoanSection />
      <ScrollTextSection />

      {/* Why Choose Us */}
      <WhyChooseUs />


      {/* EMI Calculator */}
      <EMICalculatorCard />

      {/* Blogs */}
      <BlogSection />

      {/* Contact */}
      <NeedLoanSection />

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default Home;