"use client"

import { useState } from "react"
import { ExternalLink, Github, Code2, Palette } from "lucide-react"

type ProjectCategory = "all" | "code" | "design"

const projects = [
  {
    id: 1,
    title: "Sistema de Tickets y Linter",
    description: "Sistema modular para gestión de tickets con linter integrado para validación de código.",
    image: "/projects/tickets.jpg",
    category: "code" as const,
    tags: ["JavaScript", "Node.js", "Modular"],
    github: "https://github.com/Sandra-Gar/Sistema_TicketsYLinter_modular",
    demo: null
  },
  {
    id: 2,
    title: "Práctica VueJS + Vuetify",
    description: "Aplicación construida con Vue.js y Vuetify para practicar componentes de Material Design.",
    image: "/projects/vue.jpg",
    category: "code" as const,
    tags: ["Vue.js", "Vuetify", "Material Design"],
    github: "https://github.com/Sandra-Gar/Practica-VueJS-Vuetify",
    demo: null
  },
  {
    id: 3,
    title: "Manejador Apache HBase",
    description: "Interfaz para manejar bases de datos Apache HBase con TypeScript.",
    image: "/projects/hbase.jpg",
    category: "code" as const,
    tags: ["TypeScript", "HBase", "Big Data"],
    github: "https://github.com/Sandra-Gar/Manejador-Apache-HBase",
    demo: null
  },
  {
    id: 4,
    title: "Mi App Modular",
    description: "Aplicación web modular desplegada en Vercel con arquitectura escalable.",
    image: "/projects/modular.jpg",
    category: "code" as const,
    tags: ["JavaScript", "Vercel", "Modular"],
    github: "https://github.com/Sandra-Gar/mi-app-modular",
    demo: "https://mi-app-modular-53z1.vercel.app"
  },
  {
    id: 5,
    title: "Horarios Frontend",
    description: "Sistema de gestión de horarios con interfaz intuitiva en Vue.js.",
    image: "/projects/horarios.jpg",
    category: "code" as const,
    tags: ["Vue.js", "Frontend", "Gestión"],
    github: "https://github.com/Sandra-Gar/Horarios-Front",
    demo: null
  },
  {
    id: 6,
    title: "Diseño UI/UX Portfolio",
    description: "Concepto de diseño para interfaces modernas y atractivas.",
    image: "/projects/design1.jpg",
    category: "design" as const,
    tags: ["UI/UX", "Figma", "Diseño"],
    github: null,
    demo: "https://www.figma.com/design/ZhdFIzrGbp5XDcO4OuAF2G/interfaz-biblioteca?m=auto&t=aFU9y81bJxAlda6m-1"
  }
]

const filters: { label: string; value: ProjectCategory }[] = [
  { label: "Todos", value: "all" },
  { label: "Programación", value: "code" },
  { label: "Diseño", value: "design" }
]

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all")

  const filteredProjects = projects.filter(
    project => activeFilter === "all" || project.category === activeFilter
  )

  return (
    <section id="proyectos" className="py-20 px-6 lg:px-16 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-accent text-sm font-medium mb-2">Galería de Proyectos</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Mis Trabajos
            </h2>
            <p className="text-muted-foreground mt-2 max-w-md">
              Una colección de mis proyectos de programación y diseños creativos.
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === filter.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-secondary overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  {project.category === "code" ? (
                    <Code2 className="w-16 h-16 text-primary/30" />
                  ) : (
                    <Palette className="w-16 h-16 text-primary/30" />
                  )}
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground hover:scale-110 transition-transform"
                      aria-label="Ver en GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground hover:scale-110 transition-transform"
                      aria-label="Ver demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-background/90 text-foreground">
                    - {project.category === "code" ? "Project" : "Design"} -
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md text-xs bg-secondary text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all on GitHub */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/Sandra-Gar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors font-medium"
          >
            Ver todos en GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
