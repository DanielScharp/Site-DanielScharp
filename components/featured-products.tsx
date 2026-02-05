"use client"

import { motion } from "framer-motion"
import { Reveal } from "./reveal"
import { Code, Palette, Zap } from "lucide-react"

const aboutHighlights = [
  {
    icon: Code,
    title: "Clean Code",
    description: "Escrevo código limpo, escalável e bem documentado, seguindo as melhores práticas de desenvolvimento.",
  },
  {
    icon: Palette,
    title: "Design & UX",
    description: "Combino habilidades técnicas com senso estético para criar interfaces intuitivas e atrativas.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Otimizo aplicações para máxima performance, garantindo experiências rápidas e fluidas.",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-10 lg:py-12" id="about">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="text-left">
              <h2 className="text-4xl text-neutral-900 mb-6 lg:text-6xl">
                Sobre <span className="italic font-light">Mim</span>
              </h2>
              <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
                <p>
                  Desenvolvedor Full Stack com experiência no desenvolvimento, manutenção e evolução de aplicações web utilizando .NET e React. Atuo em sistemas reais de uso interno, participando de projetos de modernização tecnológica, criação de soluções do zero e resolução de problemas em produção.
                </p>
                <p>
                  Possuo foco em qualidade de código, performance, organização e boas práticas, contribuindo ativamente com times técnicos e com a melhoria contínua dos produtos.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-8">
              {aboutHighlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-colors duration-300"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.4 + index * 0.1,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center">
                    <highlight.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-neutral-900 mb-2">{highlight.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{highlight.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
