import { motion } from 'framer-motion'

const projects = [
  {
    title: 'RAGfolio - AI-Powered Portfolio',
    description:
      'An AI-powered personal portfolio that uses Retrieval-Augmented Generation to answer questions about my skills, education, projects, and experience using information from my resume.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Python', 'ChromaDB', 'Gemini API'],
  },
  {
    title: 'Diabetic Retinopathy Detection',
    description:
      'A Machine Learning and Computer Vision project designed to detect diabetic retinopathy from retinal images using a Convolutional Neural Network model.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN'],
  },
  {
    title: 'Smart Automated Postal Letter Sorting System',
    description:
      'An OCR-based intelligent postal sorting system that recognizes address and PIN code information from letters to support automated sorting.',
    technologies: ['Python', 'OCR', 'Computer Vision', 'Machine Learning'],
  },
  {
    title: 'LastBite - Food Waste Reduction Platform',
    description:
      'A full-stack platform concept designed to connect restaurants with customers and NGOs to reduce food waste by managing surplus food and redistribution.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">
          Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <h3 className="font-medium text-white text-lg">
                {project.title}
              </h3>

              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-2 py-1 rounded-md bg-zinc-800/70 text-zinc-400 text-xs"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}