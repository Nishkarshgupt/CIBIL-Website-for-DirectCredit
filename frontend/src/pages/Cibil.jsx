import React, { useState } from "react";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import { handleError } from "../utils";
import { motion } from "framer-motion";

const Cibil = () => {
  const [form, setForm] = useState({ name: "", phone: "", dob: "", pan: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/^[0-9]{10}$/.test(form.phone)) newErrors.phone = "Enter valid 10 digit phone number";
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan)) newErrors.pan = "Invalid PAN format (ABCDE1234F)";
    if (!form.dob) newErrors.dob = "DOB is required";
    else {
      const dobDate = new Date(form.dob);
      const age = new Date().getFullYear() - dobDate.getFullYear();
      if (age < 18) handleError("You must be at least 18 years old");
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    // setScore(null);

    try {
      const res = await axios.post("http://localhost:3000/api/cibil", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (res.data.success === false) {
        handleError(res.data.message);
      } else {
        setScore(res.data.score);
        setMessage(res.data.message);
        setForm({ name: "", phone: "", dob: "", pan: "" });
      }
    } catch (err) {
      console.log(err);
      setMessage("Failed to fetch CIBIL score");
      handleError("Failed to fetch CIBIL score");
    } finally {
      setLoading(false);
        setForm({ name: "", phone: "", dob: "", pan: "" });

    }
  };

  return (
    <div className="relative p-33 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blue-50 to-purple-50">

      {/* Background animated circles */}
      <motion.div
        className="absolute w-80 h-80 bg-blue-400/70 rounded-full blur-3xl -top-24 -left-24"
        animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-purple-400/70 rounded-full blur-3xl -bottom-24 -right-24"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />

      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-10 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Check Your CIBIL Score
      </motion.h1>

      {/* Form */}
      {!score && !loading && (
        <motion.form
          onSubmit={handleSubmit}
          className="relative z-10 bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-5 border border-white/20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {["name", "phone", "dob", "pan"].map((field, i) => (
            <motion.div key={i} className="relative" whileHover={{ scale: 1.02 }}>
              <input
                type={field === "dob" ? "date" : "text"}
                name={field}
                placeholder={field === "pan" ? "PAN Card Number" : field.charAt(0).toUpperCase() + field.slice(1)}
                onChange={(e) =>
                  field === "pan"
                    ? handleChange({ target: { name: "pan", value: e.target.value.toUpperCase() } })
                    : handleChange(e)
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300 hover:shadow-lg hover:ring-4"
              />
              <p className="text-red-500 text-sm">{errors[field]}</p>
            </motion.div>
          ))}

          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl shadow-lg hover:scale-105 hover:brightness-110 transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.3)" }}
          >
            Check Score
          </motion.button>
        </motion.form>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center mt-10 z-10">
          <div className="w-32 h-32 border-8 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600 text-lg font-medium">
            Fetching your CIBIL score...
          </p>
        </div>
      )}

      {/* Score Card */}
      {score && !loading && (
        <motion.div
          className="relative z-10 bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl text-center mt-6 border border-white/20 max-w-md w-full cursor-pointer"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ scale: 1.02, boxShadow: "0px 20px 40px rgba(0,0,0,0.3)" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 text-blue-600">Your CIBIL Score</h2>
          <div className="text-6xl font-extrabold text-gradient bg-gradient-to-r from-blue-500 to-purple-500 mb-4">
            {score}
          </div>
          <p className="text-gray-600 mb-4 text-lg">{message}</p>
          <p className="font-semibold text-xl">
            {score >= 750 ? "Excellent 🎉" : score >= 650 ? "Good 👍" : "Needs Improvement ⚠️"}
          </p>
        </motion.div>
      )}

      <ToastContainer />
    </div>
  );
};

export default Cibil;