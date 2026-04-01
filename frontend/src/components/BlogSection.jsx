import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { useMotionTemplate } from "framer-motion";


const blogs = [
    {
        id: 1,
        title: "Weekly Credit Report Updates: What RBI’s New Rules Mean for Your EMIs, Loans & Credit Cards",
        desc: "The Reserve Bank of India (RBI) is making credit updates that directly impact your EMIs, loans and credit cards...",
        date: "March 31, 2026",
        img: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6",
    },
    {
        id: 2,
        title: "Why Your EMI Doesn’t Drop Even When Interest Rates Fall",
        desc: "Many borrowers believe that when interest rates fall, their EMI should also reduce. But that’s not always true...",
        date: "March 12, 2026",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    },
    {
        id: 3,
        title: "MCLR Explained: What is Marginal Cost of Funds Based Lending Rate?",
        desc: "If you took a home loan or business loan, you must have heard about MCLR and how it affects interest rates...",
        date: "February 26, 2026",
        img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c",
    },
    {
        id: 4,
        title: "What is Repo Rate and Why It Matters to Borrowers",
        desc: "The Repo Rate is one of the most important financial tools used by RBI that directly impacts your loan EMI...",
        date: "January 20, 2026",
        img: "https://images.unsplash.com/photo-1579621970795-87facc2f976d",
    },
    {
        id: 5,
        title: "Complete Home Loan Guide for First-Time Buyers",
        desc: "Buying your first home is a major milestone—but the home loan process can be confusing without proper guidance...",
        date: "January 19, 2026",
        img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    },
    {
        id: 6,
        title: "Why Loans Get Rejected Despite Having a Good Income",
        desc: "Many borrowers assume that a high salary guarantees loan approval, but there are many hidden factors...",
        date: "January 15, 2026",
        img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
};

const BlogSection = () => {
    const navigate = useNavigate();
    const ref = useRef(null);

    // 🔥 Scroll Tracking
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 80%", "end 20%"], // viewport ke andar properly trigger
    });

    // 🔥 Transform Effects
    const y = useTransform(scrollYProgress, [0, 1], [200, -200]); // zyada movement
    const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]); // fade
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 0.85]); // zoom
    const blur = useTransform(scrollYProgress, [0, 0.5, 1], [2, 0, 2]); // blur
    const blurValue = useMotionTemplate`blur(${blur}px)`;

    return (
        <motion.div
        //  whileHover={{ scale: 1 }}
            ref={ref}
            style={{
                y,
                opacity,
                scale,
                filter: blurValue,
                transformOrigin: "center center",
            }}
            className="py-20 px-6 md:px-20 bg-gradient-to-br from-indigo-100 via-white to-blue-100 relative overflow-hidden"
        >
            {/* rest of the content */}

            <div className="py-24 px-6 md:px-20 bg-gradient-to-br from-indigo-100 via-white to-blue-100 relative overflow-hidden">

                {/* Glow */}
                <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-blue-500/30 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-500/30 blur-[120px] rounded-full"></div>

                {/* Heading */}
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                >
                    Latest Blogs
                </motion.h2>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-10 relative z-10">
                    {blogs.map((blog) => (
                        <motion.div
                            key={blog.id}
                            className="relative p-[2px] rounded-3xl group cursor-pointer"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            onClick={() => navigate(`/blog/${blog.id}`)}
                        >
                            {/* 🔥 Glow Border */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-100 blur-md transition duration-500"></div>

                            {/* Card Content */}
                            <div className="relative rounded-3xl overflow-hidden shadow-xl bg-white/90 backdrop-blur-xl">

                                {/* Image */}
                                <div className="relative overflow-hidden">
                                    <img
                                        src={`${blog.img}?auto=format&fit=crop&w=800&q=80`}
                                        alt="blog"
                                        className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                                    {/* Date */}
                                    <p className="absolute bottom-3 left-3 text-sm text-white bg-black/50 px-3 py-1 rounded-full">
                                        {blog.date}
                                    </p>
                                </div>

                                {/* Content */}
                                <div className="bg-white/90 backdrop-blur-xl p-6">
                                    <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition">
                                        {blog.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm mb-3">
                                        {blog.desc}
                                    </p>

                                    <span className="text-blue-600 font-medium">
                                        Read More →
                                    </span>
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>

        </motion.div>
    );
};

export default BlogSection;