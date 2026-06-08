import { motion } from 'framer-motion'
import htmlIcon from '../assets/html.svg'
import cssIcon from '../assets/css.svg'
import jsIcon from '../assets/js.svg'
import reactIcon from '../assets/react.svg'
import tailwindIcon from '../assets/tailwind.svg'
import gitIcon from '../assets/git.svg'
import aiIcon from '../assets/ai.svg'

const skills = [
  { 
    title: 'HTML', 
    icon: htmlIcon, 
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80',
    accent: '#f97316',
    description: 'Semantic markup, SEO optimization, accessibility standards, and modern HTML5 APIs.' 
  },
  { 
    title: 'CSS', 
    icon: cssIcon, 
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    accent: '#0ea5e9',
    description: 'Responsive styling, Flexbox/Grid layouts, keyframe animations, and custom CSS variables.' 
  },
  { 
    title: 'JavaScript', 
    icon: jsIcon, 
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=600&q=80',
    accent: '#eab308',
    description: 'ES6+ features, asynchronous programming, DOM manipulation, APIs, and event handling.' 
  },
  { 
    title: 'React', 
    icon: reactIcon, 
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80',
    accent: '#06b6d4',
    description: 'Component architecture, React Hooks, state management, SPA routing, and performance optimization.' 
  },
  { 
    title: 'Tailwind', 
    icon: tailwindIcon, 
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    accent: '#14b8a6',
    description: 'Utility-first styling, rapid UI prototyping, responsive grid design, and customized configuration.' 
  },
  { 
    title: 'Git', 
    icon: gitIcon, 
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=600&q=80',
    accent: '#ef4444',
    description: 'Version control workflows, commit management, branching, merging, and collaborative GitHub tooling.' 
  },
  { 
    title: 'AI Tools', 
    icon: aiIcon, 
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
    accent: '#8b5cf6',
    description: 'Utilizing Large Language Models, prompt engineering, agentic development, and AI coding assistants.' 
  },
]

const Skills = () => {
  return (
    <section className="relative overflow-hidden px-6 py-20 sm:px-10 lg:px-16 min-h-screen">
      <div className="mx-auto max-w-5xl w-full relative z-10">
        <div className="mb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex rounded-full bg-blue-100/80 dark:bg-blue-900/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-blue-700 dark:text-blue-400 backdrop-blur-sm border border-blue-200/30 dark:border-blue-700/30 transition-colors duration-300"
          >
            Skills
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl tracking-tight transition-colors duration-300"
          >
            Powerful Technical Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base text-slate-600/90 dark:text-slate-400 max-w-2xl mx-auto transition-colors duration-300"
          >
            Scroll down to explore my core technologies and tools.
          </motion.p>
        </div>

        <div className="flex flex-col gap-12">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/2 relative group">
                <div className="overflow-hidden rounded-3xl aspect-video border-2 border-slate-100 dark:border-slate-800 shadow-xl relative">
                  <img 
                    src={skill.image} 
                    alt={skill.title} 
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-900/60 transition-colors duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img src={skill.icon} alt={skill.title} className="w-20 h-20 drop-shadow-2xl" />
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-1/2 p-4">
                <div 
                  className="w-12 h-1 rounded-full mb-6" 
                  style={{ backgroundColor: skill.accent }}
                ></div>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 transition-colors duration-300">
                  {skill.title}
                </h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed transition-colors duration-300">
                  {skill.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
