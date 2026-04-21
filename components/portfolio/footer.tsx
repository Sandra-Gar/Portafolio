import { Github, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 px-6 lg:px-16 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <span>Hecho con</span>
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span>por Isa</span>
        </div>
        
        <div className="flex items-center gap-1 text-muted-foreground text-sm">
          <span>© 2024</span>
          <span className="text-foreground font-medium">ISA.DEV</span>
        </div>

        <a
          href="https://github.com/Sandra-Gar"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
        >
          <Github className="w-4 h-4" />
          <span>Sandra-Gar</span>
        </a>
      </div>
    </footer>
  )
}
