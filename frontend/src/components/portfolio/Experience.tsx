import { motion } from 'framer-motion'

export function Experience() {
  return (
    <section id="experience" className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">
          My Journey
        </h2>

        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative pl-8 border-l border-zinc-800"
          >
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[6.5px] top-1.5 ring-4 ring-zinc-950" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
              <h3 className="text-lg font-medium text-white">
                Information Science Engineering Student
              </h3>

              <span className="text-sm text-zinc-500">
                2023 - Present
              </span>
            </div>

            <p className="text-blue-400 text-sm mb-3">
              Yenepoya Institute of Technology
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Currently pursuing a Bachelor of Engineering in Information
              Science Engineering. Building a strong foundation in software
              development, Artificial Intelligence, Machine Learning, and
              full-stack web development through academic learning and
              personal projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative pl-8 border-l border-zinc-800"
          >
            <div className="absolute w-3 h-3 bg-zinc-700 rounded-full -left-[6.5px] top-1.5 ring-4 ring-zinc-950" />

            <h3 className="text-lg font-medium text-white mb-2">
              Projects, Hackathons & Technical Activities
            </h3>

            <p className="text-blue-400 text-sm mb-3">
              Continuous Learning & Development
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Actively developing projects in AI, Machine Learning, Computer
              Vision, Generative AI, RAG systems, and full-stack development.
              Participating in hackathons, coding competitions, and technical
              club activities while continuously improving programming and
              problem-solving skills.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}