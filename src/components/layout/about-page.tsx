"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { MeshGradient } from "css-mesh"

interface AboutPageProps {
  achievements?: Array<{ label: string; value: string }>
}

const defaultAchievements = [
  { label: "Companies Supported", value: "300+" },
  { label: "Projects Finalized", value: "800+" },
  { label: "Happy Customers", value: "99%" },
  { label: "Recognized Awards", value: "10+" },
]

const customConfigLeft = {
  "backgroundColor": "#000000",
  "shapes": [
    {
      "id": "ocean-1",
      "width": 150,
      "height": 59,
      "x": -20,
      "y": -18,
      "gradient": "radial-gradient(ellipse, #ffffff 0%, #ffffff 100%)",
      "blur": 19,
      "opacity": 1,
      "zIndex": 1
    },
    {
      "id": "ocean-2",
      "width": 150,
      "height": 25,
      "x": -20,
      "y": 24,
      "gradient": "radial-gradient(ellipse, #338fe6 0%, #338fe6 100%)",
      "blur": 16,
      "opacity": 1,
      "zIndex": 2
    },
    {
      "id": "ocean-3",
      "width": 150,
      "height": 25,
      "x": -20,
      "y": 80,
      "gradient": "radial-gradient(ellipse, #000000 0%, #000000 100%)",
      "blur": 18,
      "opacity": 1,
      "zIndex": 3
    }
  ]
};

const customConfigRight1 = {
  "backgroundColor": "#2f5d95",
  "shapes": [
    {
      "id": "shape-1",
      "width": 80,
      "height": 60,
      "x": 20,
      "y": 20,
      "gradient": "radial-gradient(ellipse, #000000 0%, #000000 100%)",
      "blur": 20,
      "opacity": 0.7,
      "zIndex": 1,
      "shape": "rectangle" as const
    }
  ]
};

const customConfigRight2 = {
  "backgroundColor": "#2f5d95",
  "shapes": [
    {
      "id": "shape-1",
      "width": 80,
      "height": 60,
      "x": 10,
      "y": -20,
      "gradient": "radial-gradient(ellipse, #000000 0%, #000000 100%)",
      "blur": 20,
      "opacity": 0.7,
      "zIndex": 1,
      "shape": "rectangle" as const
    }
  ]
};


export default function About({
  achievements = defaultAchievements,
}: AboutPageProps) {

  return (
    <div className="flex flex-col">

      {/* ---------------- ABOUT SECTION ---------------- */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-16 px-6">

          {/* Header */}
          <div className="grid gap-6 text-center md:grid-cols-2 md:gap-12 md:text-left">
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 dark:text-white">
              About Kredo
            </h1>
            <p className="text-foreground">
              Kredo is your digital wallet for everyday spending. You get a card, a wallet, and a savings account. Every payment you make is checked by an AI model before it goes through. If something looks like fraud, the transaction gets blocked. Simple and safe.
            </p>
          </div>

          {/* ---------------- LAST THREE CARDS (NEW LAYOUT) ---------------- */}
          <div className="flex flex-col md:flex-row gap-6 mt-16">
            
            {/* LEFT BIG IMAGE */}
            <div className="md:flex-1">
              <div className="relative w-full h-105 md:h-full rounded-xl overflow-hidden">
                <MeshGradient theme="ocean" customConfig={customConfigLeft} />
              </div>
            </div>

            {/* RIGHT THREE CARDS */}
            <div className="flex flex-col gap-6 md:flex-1">
              {/* FIRST CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative overflow-hidden rounded-xl bg-black text-white shadow-lg"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-40 sm:h-44 md:h-28 w-full overflow-hidden"
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                <MeshGradient theme="ocean" customConfig={customConfigRight1} />
              </div>
                  <div className="absolute bottom-0 h-32 w-full bg-linear-to-t from-black via-black/70 to-transparent" />
                </motion.div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Security first</h3>
                  <p className="mt-2 text-sm text-gray-300">
                    Every transaction is checked before it goes through.
                  </p>
                </div>
              </motion.div>

              {/* SECOND CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative overflow-hidden rounded-xl bg-black text-white shadow-lg"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-40 sm:h-44 md:h-28 w-full overflow-hidden"
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                <MeshGradient theme="ocean" customConfig={customConfigRight2} />
              </div>
                  <div className="absolute bottom-0 h-32 w-full bg-linear-to-t from-black via-black/70 to-transparent" />
                </motion.div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Clarity</h3>
                  <p className="mt-2 text-sm text-gray-300">
                    No hidden fees.
                  </p>
                </div>
              </motion.div>

              {/* THIRD CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative overflow-hidden rounded-xl bg-black text-white shadow-lg"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-40 sm:h-44 md:h-28 w-full overflow-hidden"
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                <MeshGradient theme="ocean" customConfig={customConfigRight1} />
              </div>
                  <div className="absolute bottom-0 h-32 w-full bg-linear-to-t from-black via-black/70 to-transparent" />
                </motion.div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Speed</h3>
                  <p className="mt-2 text-sm text-gray-300">
                    Instant transfers between Kredo users.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}