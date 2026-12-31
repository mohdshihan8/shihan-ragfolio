import { WarpGrid } from '../ui/warp-grid'

const projects = [
  {
    title: "RAGfolio - AI-Powered Portfolio",
    description: "An AI-powered personal portfolio using RAG to answer questions about my skills, education, projects and experience.",
    technologies: ["React", "TypeScript", "FastAPI", "Python", "ChromaDB", "Gemini API"],
    image: "/projects/ragfolio.png",
    github: "",
    liveDemo: ""
  },
  {
    title: "Diabetic Retinopathy Detection",
    description: "An AI-based medical image classification system using CNN and deep learning to detect diabetic retinopathy from retinal images.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
    image: "/projects/diabetic-retinopathy.png",
    github: "",
    liveDemo: ""
  },
  {
    title: "Smart Automated Postal Letter Sorting System",
    description: "An OCR-based intelligent postal sorting system that extracts address and PIN code information to automate letter sorting.",
    technologies: ["Python", "OCR", "OpenCV", "Computer Vision", "Machine Learning", "Raspberry Pi"],
    image: "/projects/postal-sorting.png",
    github: "",
    liveDemo: ""
  },
  {
    title: "LastBite - Food Waste Reduction Platform",
    description: "A full-stack platform connecting restaurants, customers and NGOs to reduce food waste through surplus food redistribution.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/projects/lastbite.png",
    github: "",
    liveDemo: ""
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">
          Projects
        </h2>

        <WarpGrid 
          items={projects.map(p => ({
            src: p.image,
            alt: p.title,
            title: p.title,
            meta: p.technologies.join(", "),
            description: p.description,
            technologies: p.technologies,
            github: p.github,
            liveDemo: p.liveDemo,
            href: p.github || p.liveDemo || undefined
          }))} 
          warp={1} 
          aspect={3 / 2} 
        />
      </div>
    </section>
  )
}
