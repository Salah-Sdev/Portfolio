import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-blue-200/60 dark:border-slate-700/60 bg-gradient-to-br from-white to-blue-50/30 dark:from-slate-800 dark:to-slate-800/50 p-10 shadow-lg shadow-blue-200/20 dark:shadow-none sm:p-14 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="mb-10"
        >
          <p className="mb-4 inline-flex rounded-full bg-blue-100 dark:bg-blue-900/40 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-blue-700 dark:text-blue-400 transition-colors duration-300">
            Contact
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl transition-colors duration-300">Let’s start your digital project</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 transition-colors duration-300">
            Looking for a trusted partner to design and build your website? Let’s connect and plan your next digital experience.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div className="rounded-3xl bg-blue-50 dark:bg-slate-900/50 p-6 ring-1 ring-blue-200/50 dark:ring-slate-700/50 hover:shadow-lg transition-all duration-300">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">Email</p>
              <p className="mt-4 text-xl font-semibold text-slate-900 dark:text-white transition-colors duration-300">hello@salah.kh</p>
            </div>
            <div className="rounded-3xl bg-blue-50 dark:bg-slate-900/50 p-6 ring-1 ring-blue-200/50 dark:ring-slate-700/50 hover:shadow-lg transition-all duration-300">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">Expertise</p>
              <p className="mt-4 text-slate-600 dark:text-slate-400 transition-colors duration-300">
                We specialize in professional web design and development, from creative layouts to advanced frontend performance.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="rounded-3xl bg-blue-50 dark:bg-slate-900/50 p-6 ring-1 ring-blue-200/50 dark:ring-slate-700/50 transition-colors duration-300"
          >
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-slate-200 mb-2 transition-colors duration-300">Name</label>
                <input
                  className="w-full rounded-2xl border-2 border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all duration-300 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-300/30 dark:focus:ring-blue-400/20"
                  type="text"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-slate-200 mb-2 transition-colors duration-300">Email</label>
                <input
                  className="w-full rounded-2xl border-2 border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all duration-300 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-300/30 dark:focus:ring-blue-400/20"
                  type="email"
                  placeholder="example@mail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-slate-200 mb-2 transition-colors duration-300">Project Details</label>
                <textarea
                  className="h-32 w-full rounded-2xl border-2 border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all duration-300 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-300/30 dark:focus:ring-blue-400/20"
                  placeholder="Tell us about your project and desired features"
                />
              </div>
              <button
                type="button"
                className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/40 transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
