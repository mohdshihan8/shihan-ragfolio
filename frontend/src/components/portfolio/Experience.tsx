import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const items = [
  {
    date: '2023 – Present',
    title: 'Information Science & Engineering',
    subtitle: 'Yenepoya Institute of Technology',
    desc: 'Pursuing a Bachelor of Engineering in Information Science & Engineering, building strong foundations in software development, AI, ML, and full-stack web development.',
  },
  {
    date: 'Ongoing',
    title: 'Technical Development',
    subtitle: 'Continuous Learning',
    desc: 'Learning Python, Java, JavaScript, React, AI, ML, and full-stack development through coursework and hands-on projects.',
  },
  {
    date: '2025 – Present',
    title: 'Projects',
    subtitle: 'Personal & Academic',
    desc: 'Diabetic Retinopathy Detection, Ragfolio, Smart Automated Postal Letter Sorting System, and AI Attendance Tracker.',
    tags: ['Python', 'React', 'AI', 'ML'],
  },
  {
    date: '2025',
    title: 'Data Science Internship',
    subtitle: 'Prodigy',
    desc: 'Worked as a Data Science Intern, gaining practical experience in data analysis and machine learning.',
  },
  {
    date: '2026',
    title: 'Hackathons & Events',
    subtitle: 'TechFusion 2.0, ViCoDathon 2026',
    desc: 'Participated in TechFusion 2.0 and ViCoDathon 2026, collaborating on innovative solutions.',
  },
  {
    date: '2026',
    title: 'Achievements',
    subtitle: 'Yenora Poster Making Competition',
    desc: 'Secured Second Place in the Yenora Poster Making Competition.',
  },
  {
    date: 'Ongoing',
    title: 'Certifications',
    subtitle: 'Microsoft Azure AI, Oracle, IBM AI Services, Claude Code, Java, Python',
    desc: 'Earned certifications across cloud AI, enterprise platforms, and programming languages.',
  },
  {
    date: '2027+',
    title: 'Future Goals',
    subtitle: 'Software Developer & AI Engineer',
    desc: 'Growing as a Software Developer and AI Engineer, building impactful, user-focused applications.',
  },
]

export function Experience() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const visibleRef = useRef<Set<number>>(new Set())
  const [active, setActive] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-idx'))
          if (entry.isIntersecting) visibleRef.current.add(idx)
          else visibleRef.current.delete(idx)
        })
        const max = visibleRef.current.size
          ? Math.max(...visibleRef.current)
          : 0
        setActive(max >= 0 ? max : 0)
      },
      { threshold: 0.5, rootMargin: '0px 0px -20% 0px' }
    )

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const progress = items.length > 1 ? (active / (items.length - 1)) * 100 : 0

  return (
    <section id="experience" className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-8">
          My Journey
        </h2>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-zinc-800" />
          <div
            className="absolute left-4 top-0 w-px bg-blue-500 transition-all duration-300"
            style={{ height: `${progress}%` }}
          />

          <div className="space-y-6">
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                ref={(el) => { itemRefs.current[i] = el }}
                data-idx={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-12"
              >
                <div
                  className={`absolute left-[11px] top-3 w-3 h-3 rounded-full ring-4 ring-zinc-950 transition-colors duration-300 ${
                    i <= active ? 'bg-blue-500' : 'bg-zinc-700'
                  }`}
                />

                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-700 hover:bg-zinc-900 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-zinc-500 mb-2">
                    {item.subtitle}
                  </p>

                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>

                  {item.tags && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
