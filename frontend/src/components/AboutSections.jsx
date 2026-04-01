import { motion } from "framer-motion";

const fade = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
};

const AboutSections = () => {
  return (
    <div className="px-6 md:px-20 py-16 space-y-20">

      {/* 🔥 MISSION */}
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT */}
        <motion.div variants={fade} initial="hidden" whileInView="visible">
          <h2 className="text-3xl font-bold mb-4 text-blue-600">
            Our Mission
          </h2>

          <p className="text-gray-700 leading-relaxed">
            At Direct Credit, our mission is to provide tailored financial solutions that empower individuals and businesses to thrive. We are committed to simplifying the loan acquisition process, ensuring our clients get the best deals and guiding them every step of the way.
          </p>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.img
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"
          alt="mission"
          className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
        />
      </div>

      {/* 🔥 VISION */}
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE */}
        <motion.img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          alt="vision"
          className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
        />

        {/* RIGHT TEXT */}
        <motion.div variants={fade} initial="hidden" whileInView="visible">
          <h2 className="text-3xl font-bold mb-4 text-purple-600">
            Our Vision
          </h2>

          <p className="text-gray-700 leading-relaxed">
            We envision a future where women play a pivotal role in driving economic development. Our goal is to be the lending catalyst for nation’s economic growth by offering specialized financial product and support services to build and expand successful businesses.
          </p>

          <p className="text-gray-700 mt-4">
            Through our tailored financial products and dedicated support, we aim to be the preferred partner for MSMEs, facilitating their expansion, modernization, and global competitiveness.
          </p>
        </motion.div>
      </div>

      {/* 🔥 WHAT SETS US APART */}
      <div className="py-10">

        <h2 className="text-3xl font-bold text-center mb-14">
          What Sets Us Apart
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              title: "Personalized Service",
              desc: "Customized loan solutions based on your needs.",
              img: "https://images.unsplash.com/photo-1556740749-887f6717d7e4"
            },
            {
              title: "Transparent Process",
              desc: "No hidden charges, complete clarity.",
              img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
            },
            {
              title: "Wide Network",
              desc: "Strong partnerships with banks & NBFCs.",
              img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f"
            },
            {
              title: "Excellent Support",
              desc: "Dedicated team always ready to help.",
              img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            },
            {
              title: "Our Commitment",
              desc: "We care about your financial growth.",
              img: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc"
            }
          ].map((item, i) => (

            <motion.div
              key={i}
              className="relative p-[2px] rounded-3xl group"
              variants={fade}
              initial="hidden"
              whileInView="visible"
            >

              {/* 🔥 Glow Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-md opacity-0 group-hover:opacity-100 rounded-3xl transition duration-500"></div>

              {/* CARD */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl">

                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={`${item.img}?auto=format&fit=crop&w=800&q=80`}
                    alt=""
                    className="w-full h-40 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-2 text-blue-600">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm">
                    {item.desc}
                  </p>
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default AboutSections;