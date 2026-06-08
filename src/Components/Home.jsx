import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import gsap from "gsap";

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <>
      <style>
        {`
          .flair {
            position: fixed;
            opacity: 0;
            width: 50px;
            pointer-events: none;
          }
        `}
      </style>

      <section className="relative min-h-[calc(100vh-96px)] overflow-hidden px-6 py-16 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: "easeOut" }}
          className="mx-auto max-w-6xl"
        >
          <div className="rounded-3xl border border-blue-200/60 dark:border-slate-700/60 bg-gradient-to-br from-white to-blue-50/50 dark:from-slate-900/80 dark:to-slate-800/50 p-10 shadow-2xl shadow-blue-200/20 dark:shadow-slate-900/40 backdrop-blur-xl sm:p-12 transition-colors duration-300">
            <div className="mb-8 max-w-3xl">
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="mb-4 inline-flex rounded-full bg-blue-100 dark:bg-blue-900/40 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700 dark:text-blue-400 transition-colors duration-300"
              >
                Web Developer & Development
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl flex flex-wrap items-center gap-4 transition-colors duration-300"
              >
                Welcome to{" "}
                <motion.span 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent flex items-center gap-4"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                >
                  Salah.Kh
                </motion.span>
                <motion.img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" 
                  alt="Salah.Kh Avatar" 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-blue-200 dark:border-slate-700 object-cover shadow-lg"
                  animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400 transition-colors duration-300 sm:text-xl"
              >
                We build modern websites with polished motion, fast interactions,
                and premium UX for brands that want to stand out.
              </motion.p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid gap-6 lg:grid-cols-3"
            >
              <motion.div
                variants={itemVariants}
                className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/30 dark:from-slate-800 dark:to-slate-800/50 p-6 ring-1 ring-blue-200/50 dark:ring-slate-700/50 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-sm uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">
                  Design
                </p>
                <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
                  Creative
                </h2>
                <p className="mt-3 text-slate-600 dark:text-slate-400 transition-colors duration-300">
                  Modern interfaces crafted with precision, beauty, and attention
                  to every detail.
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/30 dark:from-slate-800 dark:to-slate-800/50 p-6 ring-1 ring-blue-200/50 dark:ring-slate-700/50 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-sm uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">
                  Development
                </p>
                <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
                  Reliable
                </h2>
                <p className="mt-3 text-slate-600 dark:text-slate-400 transition-colors duration-300">
                  Fast, secure applications that perform beautifully across every
                  device.
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/30 dark:from-slate-800 dark:to-slate-800/50 p-6 ring-1 ring-blue-200/50 dark:ring-slate-700/50 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-sm uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">
                  Performance
                </p>
                <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
                  Smooth
                </h2>
                <p className="mt-3 text-slate-600 dark:text-slate-400 transition-colors duration-300">
                  Dynamic motion and premium performance for an unforgettable
                  digital experience.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-400/40 transform hover:scale-105"
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-2xl border-2 border-blue-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 transition-all duration-300 hover:border-blue-500 dark:hover:border-slate-400 hover:bg-blue-50 dark:hover:bg-slate-700 transform hover:scale-105"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
      <div className="content">
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-1.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-2.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-3.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-4.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-5.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-6.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-7.png" alt="" />
        <img className="flair" src="https://assets.codepen.io/16327/Revised+Flair-8.png" alt="" />
      </div>
    </>
  );
};

export default Home;
