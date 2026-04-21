import { Palette, Database, BookOpen, Calculator, Sparkles, Code2 } from "lucide-react"

const interests = [
  {
    icon: Palette,
    title: "Dibujo & Diseño",
    description: "Me apasiona crear cosas visualmente atractivas, desde ilustraciones hasta interfaces de usuario."
  },
  {
    icon: Database,
    title: "Bases de Datos",
    description: "Manejo MySQL y PostgreSQL. Me fascina la organización y estructura de los datos."
  },
  {
    icon: Calculator,
    title: "Matemáticas",
    description: "Las matemáticas son mi lenguaje favorito. Me encanta resolver problemas lógicos."
  },
  {
    icon: BookOpen,
    title: "Lectura",
    description: "Siempre estoy aprendiendo algo nuevo a través de libros y documentación técnica."
  },
  {
    icon: Code2,
    title: "Programación",
    description: "Desarrollo con JavaScript, TypeScript, Vue.js y más tecnologías modernas."
  },
  {
    icon: Sparkles,
    title: "Estética",
    description: "Me importa que todo se vea bien. La belleza está en los detalles."
  }
]

export function About() {
  return (
    <section id="sobre-mi" className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-2">Conóceme</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sobre Mí
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Soy estudiante de la licenciatura en Informática, desarrollo con una
            pasión única por combinar la creatividad
            del diseño con la precisión de las bases de datos y las matemáticas.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <interest.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {interest.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {interest.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
