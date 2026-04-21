"use client"

import { useEffect, useState } from "react"

const skills = [
  { name: "JavaScript", level: 85, color: "from-yellow-400 to-yellow-600" },
  { name: "TypeScript", level: 75, color: "from-blue-400 to-blue-600" },
  { name: "Vue.js", level: 80, color: "from-green-400 to-green-600" },
  { name: "MySQL", level: 85, color: "from-orange-400 to-orange-600" },
  { name: "PostgreSQL", level: 80, color: "from-blue-500 to-indigo-600" },
  { name: "HTML/CSS", level: 90, color: "from-pink-400 to-rose-600" },
]

const tools = [
  { name: "VS Code", icon: "💻" },
  { name: "Figma", icon: "🎨" },
  { name: "Git", icon: "📦" },
  { name: "Node.js", icon: "🟢" },
  { name: "Vercel", icon: "▲" },
  { name: "Docker", icon: "🐳" },
]

export function Skills() {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const averageLevel = Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)

  return (
    <section id="habilidades" className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Skills */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-accent text-sm font-medium mb-2">Experiencia</p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Habilidades
                </h2>
              </div>
              <div className="bg-card border border-border rounded-xl px-4 py-2">
                <p className="text-xs text-muted-foreground">Promedio</p>
                <p className="text-2xl font-bold text-accent">{averageLevel}%</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8">
              Algunas de las tecnologías y herramientas que utilizo en mis proyectos.
            </p>

            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{
                        width: animated ? `${skill.level}%` : "0%",
                        transitionDelay: `${index * 100}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Tools & Contact Preview */}
          <div className="space-y-12">
            {/* Tools */}
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Herramientas
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="bg-card border border-border rounded-xl p-4 text-center hover:border-primary/50 transition-colors"
                  >
                    <span className="text-2xl mb-2 block">{tool.icon}</span>
                    <span className="text-sm text-muted-foreground">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Database Focus */}
            <div className="bg-gradient-to-br from-card to-secondary border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Especialidad en Bases de Datos
              </h3>
              <div className="flex gap-4">
                <div className="flex-1 bg-secondary rounded-xl p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <span className="text-orange-400 font-bold text-lg">M</span>
                  </div>
                  <p className="text-sm text-foreground font-medium">MySQL</p>
                </div>
                <div className="flex-1 bg-secondary rounded-xl p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <span className="text-blue-400 font-bold text-lg">P</span>
                  </div>
                  <p className="text-sm text-foreground font-medium">PostgreSQL</p>
                </div>
                <div className="flex-1 bg-secondary rounded-xl p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-400 font-bold text-lg">H</span>
                  </div>
                  <p className="text-sm text-foreground font-medium">HBase</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
