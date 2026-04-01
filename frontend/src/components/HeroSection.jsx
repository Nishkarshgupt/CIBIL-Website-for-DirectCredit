import { motion } from "framer-motion";
import imageDC from "../images/DC.png"
import FloatingLogo from "../components/FloatingLogo";
import BusinessLoan from "../images/businessLoan.jpeg"
import HomeLoan from "../images/HomeLoan.jpeg"
import StartUpBusiness from "../images/StartUpBusiness.jpeg"
import PersonalLoan from "../images/PersonalLoan.jpg"


const images = [
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    BusinessLoan,
    PersonalLoan,
    HomeLoan,
    StartUpBusiness,
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    BusinessLoan,
    "https://images.unsplash.com/photo-1601597111158-2fceff292cdc",
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
];

const HeroSection = () => {
    return (
        <div className="relative overflow-hidden">

            {/* Background */}
            <div className="py-30 mt-5 w-[93vw] mx-auto rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">

                {/* 🔥 Top Section (Left Text + Right Image) */}
                <div className="grid md:grid-cols-2 items-center px-6 md:px-16 gap-10">

                    {/* LEFT TEXT */}
                    <div>

                        <motion.h1
                            className="text-4xl md:text-5xl font-bold leading-tight"
                            initial={{ opacity: 0, x: -60 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >

                            {/* 🔥 First Line */}
                            <span className="block text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]">
                                CALL NOW TO START YOUR
                            </span>

                            {/* 🔥 Glowing Gradient Text */}
                            <motion.span
                                className="block bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-200 bg-clip-text text-transparent"

                                // Glow Animation
                                animate={{
                                    textShadow: [
                                        "0 0 10px rgba(255,200,0,0.6)",
                                        "0 0 25px rgba(255,200,0,1)",
                                        "0 0 10px rgba(255,200,0,0.6)"
                                    ]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                LOAN PROCESS
                            </motion.span>

                        </motion.h1>
                        {/* Phone */}
                        <motion.p
                            className="mt-6 text-2xl font-bold text-yellow-300 tracking-wide"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: [1, 1.1, 1], opacity: 1 }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                            }}
                        >
                            📞 9010031003
                        </motion.p>

                        {/* 🔥 Animated Subtext */}
                        <motion.div
                            className="mt-6 flex flex-wrap gap-4 text-lg font-medium"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                visible: {
                                    transition: {
                                        staggerChildren: 0.3
                                    }
                                }
                            }}
                        >
                            {[
                                "Fast approvals",
                                "Lowest Interest",
                                "Quick Disbursal"
                            ].map((text, i) => (
                                <motion.span
                                    key={i}
                                    className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-md"
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                >
                                    {text}
                                </motion.span>
                            ))}
                        </motion.div>

                        {/* Button */}
                        <motion.button
                            className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-semibold shadow-lg"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Apply Now
                        </motion.button>

                    </div>

                    {/* RIGHT IMAGE */}
                    {/* <motion.div
                        className="flex justify-center items-center relative"
                        initial={{ opacity: 0, x: 80, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    > */}
                    {/* 🔥 Subtle Glow Circle */}
                    {/* <div className="absolute w-[320px] h-[320px] md:w-[450px] md:h-[450px] 
                    bg-gradient-to-r from-blue-400/30 via-purple-400/30 to-indigo-400/30
                    blur-3xl rounded-full animate-pulse"></div> */}

                    {/* 🔥 Floating PNG */}
                    {/* <motion.img
                            src={imageDC}
                            alt="Direct Credit"
                            className="relative   z-10 w-[260px] md:w-[380px] object-contain
                   drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]
                   rounded-full p-4 bg-white/20 backdrop-blur-md"
                            animate={{ y: [0, -15, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            whileHover={{ scale: 1.08, rotate: 2 }}
                        /> */}
                    {/* </motion.div> */}

                    <div className="flex justify-center items-center relative">
                        <FloatingLogo imageDC={imageDC} size="md" />
                    </div>
                </div>

                {/* 🔥 Infinite Carousel */}
                <div className="overflow-hidden mt-14 px-6">
                    <motion.div
                        className="flex gap-6"
                        animate={{ x: ["0%", "-100%"] }}
                        transition={{
                            repeat: Infinity,
                            duration: 20,
                            ease: "linear"
                        }}
                    >
                        {[...images, ...images].map((img, i) => (
                            <div
                                key={i}
                                className="min-w-[250px] md:min-w-[300px] rounded-xl overflow-hidden shadow-xl"
                            >
                                <img
                                    src={`${img}?auto=format&fit=crop&w=600&q=80`}
                                    className="w-full h-40 object-cover hover:scale-110 transition duration-500"
                                    alt="loan"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>

        </div>
    );
};

export default HeroSection;