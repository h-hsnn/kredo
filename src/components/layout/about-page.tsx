"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { MeshGradient } from "css-mesh"
import GradientASCII from "../ui/GradientASCII"

import type { ComponentProps } from "react";
import { Features } from "@/components/ui/features-bento";

interface AboutPageProps {
  achievements?: Array<{ label: string; value: string }>
}

const defaultAchievements = [
  { label: "Companies Supported", value: "300+" },
  { label: "Projects Finalized", value: "800+" },
  { label: "Happy Customers", value: "99%" },
  { label: "Recognized Awards", value: "10+" },
]

// ASCII gradient
function ASCIIGrad(){
    return (
        
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
            <GradientASCII
                colors={["#3d64b1","#f6f8ff","#a3c3e5","#5092da"]}
                shape="horizon"
                characters=" .·•●"
                cellSize={18}
                density={0.48}
                glyphOpacity={0.7}
                glow={1.5}
                softness={1}
                grain={0.21}
            />
        </div>
    )
}

export default function About({
  achievements = defaultAchievements,
}: AboutPageProps) {

  return (
    <div className="flex flex-col">

      {/* ---------------- ABOUT SECTION ---------------- */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-16 px-6">

          {/* Header */}
          <div className="relative rounded-xl overflow-hidden h-screen">

            <div className="absolute inset-0 w-full h-full">
              <ASCIIGrad />
            </div>

            <div className="absolute inset-0 z-10 text-center px-10 py-12 flex items-center justify-center">
              <h1 className="text-4xl md:text-5xl font-semibold text-white">
                About Kredo
              </h1>
            </div>
            
          </div>

          <div className="relative my-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-left">
              <p className="text-white/80 text-xl">
                Kredo is your digital wallet for everyday spending. You get a card, a
                wallet, and a savings account. Every payment you make is checked by an AI
                model before it goes through. If something looks like fraud, the
                transaction gets blocked. Simple and safe.
              </p>
            </div>
            
          </div>
          
          <div>
            <Features />
          </div>
        </div>
      </section>
    </div>
  )
}