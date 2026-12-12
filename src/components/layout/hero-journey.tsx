"use client"

import { useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react'
import Heatwave from '../ui/Heatwave'

function Hero() {
    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Heatwave
                colors={["#2f5d95","#5584bf","#79aae8","#afc3db"]}
                source="bottom"
                spacing={0.8}
                spread={1.25}
                heat={1}
                speed={0.6}
                mouseInteraction={true}
                clickWave={true}
                stretch={1.23}
                fill={0.21}
                shimmer={0.15}
            />
        </div>
    )
}

export default function HeroJourney(){
    
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"]
    })
    const radius = useTransform(scrollYProgress, [0, 0.7, 1], [150, 6, 2.5])
    const cx = useTransform(scrollYProgress, [0, 0.7, 1], [50, 50, 41])
    const cy = useTransform(scrollYProgress, [0, 0.7, 1], [50, 50, 39])
    const clip = useMotionTemplate`circle(${radius}% at ${cx}% ${cy}%)`

    const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.5])
    const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

    const cardOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1])
    const cardY = useTransform(scrollYProgress, [0.7, 0.9], [40, 0])
    
    return(

        <section ref={ref} className='w-full h-[500vh]'>
            <div className="sticky top-0 h-screen overflow-hidden"> 
              
                <motion.div style={{ clipPath: clip }} className='absolute inset-0 z-10'>
                    <motion.div style={{ scale: heroScale }} className='w-full h-full'>
                        <Hero />
                    </motion.div>                    
                </motion.div>

                <motion.div 
                    style={{ opacity: titleOpacity }}
                    className='relative z-50 flex flex-col items-center justify-center gap-4 px-4 text-center h-full w-full'>
                      <div>
                          <h1 className="text-7xl md:text-9xl font-heading font-medium tracking-tight text-foreground">Kredo</h1>
                          <h3  className="font-light text-foreground max-w-2xl">Money that protects itself.</h3>
                      </div>
                </motion.div>

                <motion.div style={{ opacity: cardOpacity, y: cardY }}
                  className='absolute inset-0 m-auto w-[320px] h-50 rounded-2xl bg-blue-950'>

                </motion.div>
            </div>
        </section>
    )
}