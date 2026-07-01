import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
     className="min-h-screen pt-24 bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-700 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-bold leading-tight">
            Track Your
            <br />
            Fitness Journey
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Stay consistent, achieve your goals, earn badges,
            and monitor every workout with one powerful dashboard.
          </p>

          <div className="mt-10 flex gap-5">

            <Link
              to="/register"
              className="bg-white text-purple-700 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-purple-700 transition"
            >
              Login
            </Link>

          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800"
            alt="Fitness"
           className="rounded-3xl shadow-2xl w-full max-w-xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;