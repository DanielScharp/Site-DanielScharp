"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Github, ExternalLink } from "lucide-react"
import { BlurPanel } from "./blur-panel"

interface ProjectModalProps {
  project: any
  isOpen: boolean
  onClose: () => void
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!project) return null

  // Mock additional images for the gallery
  const projectImages = [project.image, "/desktop-project-view.png", "/mobile-project-screenshot.png"]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % projectImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto overflow-x-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <BlurPanel className="bg-white/95 backdrop-blur-md">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
                {/* Image Gallery */}
                <div className="relative">
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                    <Image
                      src={
                        projectImages[currentImageIndex] ||
                        "/placeholder.svg?height=400&width=600&query=web development project" ||
                        "/placeholder.svg"
                      }
                      alt={`${project.title} - Screenshot ${currentImageIndex + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 50vw"
                    />

                    {/* Navigation Arrows */}
                    {projectImages.length > 1 && (
                      <>
                        <button
                          className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-1.5 sm:p-2 rounded-full hover:bg-white transition-all duration-200"
                          onClick={prevImage}
                        >
                          <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
                        </button>
                        <button
                          className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-1.5 sm:p-2 rounded-full hover:bg-white transition-all duration-200"
                          onClick={nextImage}
                        >
                          <ChevronRight size={16} className="sm:w-5 sm:h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Image Thumbnails */}
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {projectImages.map((image: string, index: number) => (
                      <button
                        key={index}
                        className={`relative w-12 h-9 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                          currentImageIndex === index ? "border-neutral-900" : "border-neutral-200"
                        }`}
                        onClick={() => setCurrentImageIndex(index)}
                      >
                        <Image
                          src={image || "/placeholder.svg?height=48&width=64&query=project thumbnail"}
                          alt={`${project.title} thumbnail ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col min-h-0">
                  <div className="flex items-start justify-between mb-4 sm:mb-6">
                    <div className="min-w-0 flex-1 pr-4">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 mb-2 break-words">
                        {project.title}
                      </h2>
                      <p className="text-base sm:text-lg text-neutral-600">{project.category}</p>
                    </div>
                    <button
                      className="p-2 hover:bg-neutral-100 rounded-full transition-colors duration-200 flex-shrink-0"
                      onClick={onClose}
                    >
                      <X size={20} className="sm:w-6 sm:h-6" />
                    </button>
                  </div>

                  <div className="space-y-4 sm:space-y-6 flex-1 overflow-y-auto">
                    {/* Description */}
                    <div>
                      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">{project.description}</p>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-xs sm:text-sm font-medium text-neutral-900 mb-3">TECNOLOGIAS</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech: string) => (
                          <span
                            key={tech}
                            className="px-2 sm:px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs sm:text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-xs sm:text-sm font-medium text-neutral-900 mb-3">CARACTERÍSTICAS</h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                        <li>• Design responsivo e otimizado</li>
                        <li>• Performance e SEO otimizados</li>
                        <li>• Código limpo e bem documentado</li>
                        <li>• Testes automatizados implementados</li>
                      </ul>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-6 pt-4 border-t border-neutral-200">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-neutral-900 text-white py-2.5 sm:py-3 rounded-full font-medium text-center hover:bg-neutral-800 transition-colors duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Github size={16} className="sm:w-5 sm:h-5" />
                      Ver Código
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border-2 border-neutral-900 text-neutral-900 py-2.5 sm:py-3 rounded-full font-medium text-center hover:bg-neutral-900 hover:text-white transition-colors duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ExternalLink size={16} className="sm:w-5 sm:h-5" />
                      Ver Projeto
                    </motion.a>
                  </div>
                </div>
              </div>
            </BlurPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
