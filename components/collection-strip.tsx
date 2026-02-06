"use client"

import { useRef, useState, useCallback } from "react"
import { motion, useMotionValue } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"
import { ProjectModal } from "./project-modal"

const projects = [
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description: "Site portfolio responsivo com animações suaves e design moderno",
    image: "/modern-portfolio-website.png",
    tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/username/portfolio",
    live: "https://portfolio-demo.vercel.app",
    category: "Frontend",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    description: "Plataforma completa de e-commerce com painel administrativo",
    image: "/modern-ecommerce-interface.png",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    github: "https://github.com/username/ecommerce",
    live: "https://ecommerce-demo.vercel.app",
    category: "Full Stack",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
  {
    id: "task-manager",
    title: "Task Manager App",
    description: "Aplicativo de gerenciamento de tarefas com colaboração em tempo real",
    image: "/task-manager-dashboard.png",
    tech: ["Vue.js", "Firebase", "Vuetify"],
    github: "https://github.com/username/task-manager",
    live: "https://tasks-demo.vercel.app",
    category: "Frontend",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
  {
    id: "api-dashboard",
    title: "Analytics Dashboard",
    description: "Dashboard de analytics com visualizações interativas de dados",
    image: "/analytics-dashboard.png",
    tech: ["React", "D3.js", "Express", "MongoDB"],
    github: "https://github.com/username/analytics",
    live: "https://analytics-demo.vercel.app",
    category: "Full Stack",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
  {
    id: "mobile-app",
    title: "React Native App",
    description: "Aplicativo mobile para delivery com geolocalização",
    image: "/mobile-delivery-app.png",
    tech: ["React Native", "Expo", "Firebase"],
    github: "https://github.com/username/delivery-app",
    live: "https://expo.dev/@username/delivery",
    category: "Mobile",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
  {
    id: "blog-platform",
    title: "Blog Platform",
    description: "Plataforma de blog com CMS personalizado e SEO otimizado",
    image: "/blog-cms-platform.png",
    tech: ["Next.js", "Sanity", "TypeScript"],
    github: "https://github.com/username/blog-platform",
    live: "https://blog-demo.vercel.app",
    category: "Full Stack",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
  {
    id: "blog-platform",
    title: "Benvenuti alla Nonna Maria",
    description: "Site para restaurante italiano com menu interativo e reservas online",
    image: "/nonna/capa.jpg",
    tech: ["Next.js", "TypeScript"],
    github: "https://github.com/username/blog-platform",
    live: "https://lightcoral-zebra-204976.hostingersite.com/",
    category: "Web Site",
    imagesProjects: ["/nonna/1.jpg","/nonna/2.jpg","/nonna/3.jpg"],
  },
]

export function CollectionStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 })
  const x = useMotionValue(0)

  const itemWidth = 320
  const gap = 32
  const singleSetWidth = projects.length * (itemWidth + gap)

  // Wrap position so it stays within one set range, creating infinite illusion
  const wrapPosition = useCallback(
    (value: number) => {
      // Modulo that always gives a value in (-singleSetWidth, 0]
      const mod = ((value % singleSetWidth) + singleSetWidth) % singleSetWidth
      return mod === 0 ? 0 : mod - singleSetWidth
    },
    [singleSetWidth],
  )

  const handleProjectClick = (project: any) => {
    if (!isDragging) {
      setSelectedProject(project)
      setIsModalOpen(true)
    }
  }

  const handleDragStart = (_event: any, info: any) => {
    setDragStartPos({ x: info.point.x, y: info.point.y })
    setIsDragging(false)
  }

  const handleDrag = (_event: any, info: any) => {
    const deltaX = Math.abs(info.point.x - dragStartPos.x)
    const deltaY = Math.abs(info.point.y - dragStartPos.y)
    if (deltaX > 5 || deltaY > 5) {
      setIsDragging(true)
    }
  }

  const handleDragEnd = () => {
    // Snap position into the wrapped range so it never drifts too far
    const wrapped = wrapPosition(x.get())
    x.set(wrapped)
    setTimeout(() => setIsDragging(false), 100)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  // Triple the items: one set before, one center, one after
  const loopedProjects = [...projects, ...projects, ...projects]

  return (
    <section ref={containerRef} className="py-10 lg:py-12 overflow-hidden">
      <div className="mb-12">
        <Reveal>
          <div className="container-custom text-center">
            <h2 className="text-neutral-900 mb-4 text-6xl font-normal">Projetos</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Explore meus projetos mais recentes, cada um demonstrando diferentes tecnologias e soluções criativas.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative">
        <motion.div
          className="flex gap-8 px-6"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -(singleSetWidth * 3), right: singleSetWidth * 3 }}
          dragElastic={0.05}
          dragMomentum={true}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onUpdate={() => {
            // Continuously wrap while dragging for seamless loop
            const current = x.get()
            if (current > 0) {
              x.set(current - singleSetWidth)
            } else if (current < -singleSetWidth * 2) {
              x.set(current + singleSetWidth)
            }
          }}
        >
          {loopedProjects.map((project, index) => (
            <motion.div
              key={`${project.id}-${index}`}
              className="flex-shrink-0 w-80 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              onClick={() => handleProjectClick(project)}
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                <motion.div
                  className="relative w-full h-full"
                  whileHover={{ filter: "blur(1px)" }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300" />
                </motion.div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-center text-white px-4"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold tracking-wider mb-2">{project.title}</h3>
                    <p className="text-sm opacity-90 mb-2">{project.category}</p>
                    <div className="flex flex-wrap justify-center gap-1">
                      {project.tech.slice(0, 2).map((tech: string) => (
                        <span key={tech} className="text-xs bg-white/20 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-neutral-500">Arraste para explorar projetos</p>
      </div>

      <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={closeModal} />
    </section>
  )
}
