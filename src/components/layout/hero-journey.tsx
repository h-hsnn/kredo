"use client"

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react'
import Heatwave from '../ui/Heatwave'
import { Gradient } from '../ui/card-mesh'
import { NfcIcon } from '../ui/nfc-icon'

// Heatwave hero background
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
    
    // Refs
    const ref = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)

    // Hooks
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"]
    })
    const [m, setM] = useState<{vw: number; vh: number; cx: number; cy: number; r: number; titleHalf: number;} | null>(null)

    useEffect(() => {
      const measure = () => {
        const el = cardRef.current
        const t = titleRef.current
        if (!el || !t) return

        const rect = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        const corner = parseFloat(cs.borderTopLeftRadius) || 32
        const titleHalf = t.getBoundingClientRect().width / 2

        const vw= window.innerWidth
        const vh = window.innerHeight

        const left = (vw - rect.width)/2
        const top = (vh - rect.height)/2

        const inset = corner * 1.8 // gap
        const dot = corner * 0.8 // size

        setM({vw, vh, cx: left + inset, cy: top + inset, r: dot, titleHalf: titleHalf})
      }

      measure()
      window.addEventListener('resize', measure)
      return () =>{ window.removeEventListener('resize', measure)}
    }, [])

    // Fallbacks if measure() fails
    const vw = m?.vw ?? 1920
    const vh = m?.vh ?? 1080
    const endX = m?.cx ?? vw*0.41
    const endY = m?.cy ?? vh*0.39
    const endR = m?.r ?? 24
    const coverR = Math.hypot(vw/2, vh/2)
    const titleHalf = m?.titleHalf?? 240

    // Transforms

    // Hero's circle clip
    const radius = useTransform(scrollYProgress, [0, 0.7, 0.9], [coverR, 70, endR])
    const cx = useTransform(scrollYProgress, [0, 0.7, 0.9], [vw/2, vw/2, endX])
    const cy = useTransform(scrollYProgress, [0, 0.7, 0.9], [vh/2, vh/2, endY])
    const clip = useMotionTemplate`circle(${radius}px at ${cx}px ${cy}px)`

    const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.5])
    const titleOpacity = useTransform(radius, [titleHalf * 1, titleHalf * 1.7], [0, 1])

    // Bank card
    const cardOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1])
    const cardY = useTransform(scrollYProgress, [0.7, 0.9], [40, 0])

    // Mock logo switch up
    const gSize = useTransform(radius, (r) => r*2)
    const gLeft = useTransform([cx, radius], ([c, r]: number[]) => c-r)
    const gTop = useTransform([cy, radius], ([c, r]: number[]) => c-r)

    const heatOpacity = useTransform(radius, [endR, endR*3], [0,1])
    const gradOpacity = useTransform(radius, [endR*3, endR], [0,1])

    return(

        <section ref={ref} className='w-full h-[500vh]'>
            <div className="sticky top-0 h-screen overflow-hidden"> 

                {/** Heatwave Hero */}
                <motion.div style={{ clipPath: clip, opacity: heatOpacity }} className='absolute inset-0 z-30 pointer-events-none'>
                    <motion.div style={{ scale: heroScale }} className='w-full h-full'>
                        <Hero />
                    </motion.div>                    
                </motion.div>

                {/** Title + tagline */}
                <motion.div 
                    style={{ opacity: titleOpacity }}
                    className='relative z-50 flex flex-col items-center justify-center gap-4 px-4 text-center h-full w-full'>
                      <div>
                          <h1 ref={titleRef} className="text-7xl md:text-9xl font-heading font-medium tracking-tight text-foreground">Kredo</h1>
                          <h3  className="font-light text-foreground max-w-2xl">Money that protects itself.</h3>
                      </div>
                </motion.div>

                {/** Bank card */}
                <motion.div ref={cardRef} style={{ opacity: cardOpacity, y: cardY }}
                  className='absolute inset-0 m-auto w-90 h-57 z-20 rounded-2xl overflow-hidden'>
                    <Gradient/>
                    <div className='absolute inset-0 z-50 flex flex-col h-full justify-between px-8 py-8 text-white'>
                        <div className='flex justify-end items-start'>
                            <NfcIcon stroke='#C3DEFF' />
                        </div>

                        <div className='font-mono font-extralight text-xl tracking-widest emboss mt-auto mb-4'>
                            4567 0228 9942 7935
                        </div>

                        <div className='flex justify-between items-end text-[8px]'>
                            <div>
                                <p className='uppercase opacity-60'>Card Holder</p>
                                <p className='font-light'>Mitchell Adams</p>
                            </div>
                            <div>
                                <p className='uppercase opacity-60'>Expires</p>
                                <p className='font-light'>12/08</p>
                            </div>

                            <div>
                                <p className='text-end text-xl font-medium font-heading leading-none'>Kredo</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/** Switched logo (floating) */}
                <motion.div style={{ width: gSize, height: gSize, left: gLeft, top: gTop, borderRadius: '50%', opacity: gradOpacity, backgroundColor: "#C3DEFF" }} className='absolute z-40 pointer-events-none'/>
                
            </div>
        </section>
    )
}