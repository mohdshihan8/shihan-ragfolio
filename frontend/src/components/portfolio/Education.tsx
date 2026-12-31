import { motion } from 'framer-motion'

const items = [
  {
    title: 'Bachelor of Engineering in Information Science & Engineering',
    place: 'Yenepoya Institute of Technology',
    date: '2023 – 2027',
    desc: 'Currently pursuing engineering with a focus on Software Development, Artificial Intelligence, Machine Learning, Full-Stack Development, and emerging technologies.',
  },
  {
    title: 'Pre-University Education (PUC)',
    place: 'Falcon PU College',
    date: '2023',
    desc: 'Completed Pre-University education, building a foundation in science, mathematics, and analytical thinking.',
  },
  {
    title: 'Secondary School Education',
    place: 'Bertrand Russell English Medium School',
    date: '2021',
    desc: 'Completed school education, developing foundational knowledge, communication skills, and academic abilities.',
  },
]

export function Education() {
  return (
    <section
      id="education"
      className="py-12 px-4 border-t border-zinc-800/50"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">
          Education
        </h2>

        <div className="space-y-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:bg-zinc-900/50 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-white">
                  {item.title}
                </h3>

                <span className="text-sm text-zinc-500 font-mono">
                  {item.date}
                </span>
              </div>

              <p className="text-blue-400">
                {item.place}
              </p>

              <p className="text-sm text-zinc-500 mt-4 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
