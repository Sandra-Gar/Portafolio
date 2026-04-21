"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center px-6 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Creative Developer
            </h1>
            <p className="text-xl md:text-2xl text-primary font-medium">
              Design | Databases | Code
            </p>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
            Hola, soy Isa. Me gusta el desarrollo, el diseño visual y
            las bases de datos.
            Me encanta crear cosas atractivas y funcionales,
            combino mi amor por las matemáticas con el arte del código.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Ver proyectos
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-full font-medium hover:bg-secondary transition-colors"
            >
              Contacto
            </a>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative">
            {/* Coral/Pink gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-accent/40 rounded-[2rem] transform rotate-3 scale-105" />

            {/* Profile container */}
            <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary/70 to-accent/50">
              <Image
                src="https://avatars.githubusercontent.com/u/184716390?v=4"
                alt="Isa - Creative Developer"
                fill
                className="object-cover"
                priority
              />

              {/* Curved text effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="absolute w-full h-full opacity-70">
                  <defs>
                    <path id="circlePath" d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" fill="none" />
                  </defs>
                  <text fill="#e8e8f0" fontSize="10" fontWeight="500">
                    {/*<textPath href="#circlePath" startOffset="0%">
                      • Creative • Developer • Designer • Student •
                    </textPath>*/}
                  </text>
                </svg>
              </div>
            </div>

            {/* Name tag */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm px-6 py-2 rounded-full border border-border">
              <p className="text-foreground font-semibold">Isa</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full opacity-60" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-accent rounded-full opacity-40" />
      <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-primary rounded-full opacity-50" />
    </section>
  )
}
