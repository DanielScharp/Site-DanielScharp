"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    id: "frontend",
    name: "Frontend",
    description:
      "Interfaces modernas e responsivas com React, focando em performance, acessibilidade e experiencias fluidas para o usuario.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5 / CSS3", "ASP.NET MVC", "Bootstrap", "jQuery", "Redux / Zustand", "Styled Components", "Design Responsivo"],
    backgroundImage: "/skills-frontend.jpg",
  },
  {
    id: "backend",
    name: "Backend",
    description:
      "APIs robustas e sistemas escalaveis com .NET, arquitetura limpa, bancos relacionais e integracao continua em ambientes reais.",
    skills: ["C#", ".NET", ".NET Core", "SQL Server", "MySQL", "REST APIs", "Entity Framework", "Docker", "SOLID", "Node.Js"],
    backgroundImage: "/skills-backend.jpg",
  },
  {
    id: "tools",
    name: "Tools & Others",
    description:
      "Ferramentas essenciais para um fluxo de trabalho eficiente, desde versionamento ate deploy e monitoramento de aplicacoes.",
    skills: ["Git", "Azure DevOps", "Figma", "Linux", "Postman"],
    backgroundImage: "/skills-tools.jpg",
  },
]

export function MaterialsSection() {
  const [activeSkill, setActiveSkill] = useState("frontend")

  const activeSkillData = skillCategories.find((s) => s.id === activeSkill) || skillCategories[0]

  const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
    return (
      <span>
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: delay + index * 0.03,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            style={{ display: char === " " ? "inline" : "inline-block" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    )
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" id="skills">
      {/* Background images with crossfade */}
      <div className="absolute inset-0 z-0">
        {skillCategories.map((skill) => (
          <motion.div
            key={skill.id}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: skill.id === activeSkill ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <Image
              src={skill.backgroundImage || "/placeholder.svg"}
              alt={`${skill.name} development environment`}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom w-full py-32 md:py-40">
        <div className="flex flex-col justify-between min-h-[60vh]">
          {/* Top: title + description + skills */}
          <div className="mx-0 my-24">
            <Reveal>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-4 font-medium">Habilidades</p>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
                  {activeSkillData.name}
                </h2>
                <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-xl mb-10">
                  {activeSkillData.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap gap-1 max-w-xl"
              >
                {activeSkillData.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.3 }}
                    className="px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-white font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom: category switcher */}
          <div className="mt-16">
            <div className="flex flex-wrap gap-3 flex-row mt-0 mb-0 px-0 py-[-0px] py-[-10px] py-[-0px] py-0 justify-center items-center">
              {skillCategories.map((skill) => (
                <motion.button
                  key={skill.id}
                  className={cn(
                    "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-md border cursor-pointer",
                    activeSkill === skill.id
                      ? "bg-white text-neutral-900 border-white"
                      : "bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-white/40",
                  )}
                  onClick={() => setActiveSkill(skill.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill.name}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
