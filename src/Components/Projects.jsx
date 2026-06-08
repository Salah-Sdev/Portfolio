import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Clock',
    description: 'A professional showcase for digital projects and services with advanced management and an interactive modern UI.',
    tech: ['React', 'TailwindCSS', 'Framer Motion', 'API Integration'],
    github: 'https://github.com/Salah-Sdev/clock-project',
  },
  {
    title: 'Burger Website',
    description: 'A media company website built for digital campaigns, interactive presentations, and dynamic control panels.',
    tech: ['React', 'TailwindCSS', 'Responsive Design', 'Motion'],
    github: 'https://github.com/Salah-Sdev/Burger-Web', 
  },
  {
    title: 'moon website',
    description: 'A modern e-commerce storefront with a seamless, secure shopping experience across every device.',
    tech: ['React', 'TailwindCSS', 'React Router', 'E-Commerce UI'],
    github: 'https://github.com/Salah-Sdev/moon-website',
  },
]

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-10 max-w-3xl"
        >
          <p className="mb-4 inline-flex rounded-full bg-blue-100 dark:bg-blue-900/40 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-blue-700 dark:text-blue-400 transition-colors duration-300">
            Projects
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl transition-colors duration-300">Professional Projects</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 transition-colors duration-300">
            Every project is crafted to showcase elegant design, smooth interactions, and high-quality development.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="rounded-3xl border border-blue-200/60 dark:border-slate-700/60 bg-gradient-to-br from-white to-blue-50/30 dark:from-slate-800 dark:to-slate-800/50 p-8 shadow-lg shadow-blue-200/20 dark:shadow-none hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">{project.title}</h3>
                <span className="rounded-full bg-blue-100 dark:bg-blue-900/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-blue-700 dark:text-blue-400 font-semibold transition-colors duration-300">
                  Project
                </span>
              </div>
              <p className="mt-4 text-slate-600 dark:text-slate-400 transition-colors duration-300">{project.description}</p>
              <div className="mt-6 space-y-3">
                <p className="text-sm uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">Technologies</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-2xl bg-blue-100 dark:bg-blue-900/40 px-3 py-1 text-sm text-blue-700 dark:text-blue-400 font-medium transition-colors duration-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={project.github}
                  className="inline-flex items-center justify-center rounded-2xl border-2 border-blue-300 dark:border-slate-600 px-5 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-transparent transition-all duration-300 hover:border-blue-500 dark:hover:border-slate-400 hover:bg-blue-50 dark:hover:bg-slate-700 transform hover:scale-105"
                >
                  GitHub
                </a>
              
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
