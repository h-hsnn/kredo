"use client"

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, animate, } from 'motion/react'
import Heatwave from '../ui/Heatwave'
import GradientASCII from '../ui/GradientASCII'
import { Gradient } from '../ui/card-mesh'
import { NfcIcon } from '../ui/nfc-icon'
import { cn } from '@/lib/utils'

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
export default function HeroJourney(){
    
    // Refs
    const ref = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const emblemRef = useRef<HTMLDivElement>(null)

    // Hooks
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"]
    })
    const [m, setM] = useState<{vw: number; vh: number; cx: number; cy: number; r: number; titleHalf: number; nodeBottom: number;} | null>(null)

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

        const nodeBottom = top + rect.height + 28

        setM({vw, vh, cx: left + inset, cy: top + inset, r: dot, titleHalf: titleHalf, nodeBottom})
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
    const heroP = useTransform(scrollYProgress, [0, 0.55], [0, 1])
    const stepP = useTransform(scrollYProgress, [0.55, 1], [0, 1])

    // Hero's circle clip
    const radius = useTransform(heroP, [0, 0.7, 1], [coverR, 70, endR])
    const cx = useTransform(heroP, [0, 0.7, 1], [vw/2, vw/2, endX])
    const cy = useTransform(heroP, [0, 0.7, 1], [vh/2, vh/2, endY])
    const clip = useMotionTemplate`circle(${radius}px at ${cx}px ${cy}px)`

    const heroScale = useTransform(heroP, [0, 0.7], [1, 1.5])
    const titleOpacity = useTransform(radius, [titleHalf * 1, titleHalf * 1.7], [0, 1])

    // Bank card
    const cardOpacity = useTransform(heroP, [0.7, 1], [0, 1])
    const cardY = useTransform(heroP, [0.7, 1], [40, 0])

    // Mock logo switch up
    const gSize = useTransform(radius, (r) => r*2)
    const gLeft = useTransform([cx, radius], ([c, r]: number[]) => c-r)
    const gTop = useTransform([cy, radius], ([c, r]: number[]) => c-r)

    const heatOpacity = useTransform(radius, [endR, endR*3], [0,1])
    const gradOpacity = useTransform(radius, [endR*3, endR], [0,1])

    // Transaction journey
    const STEPS = [
        {label: "Tap", desc: "Kredo wakes up at terminal."},
        {label: "Verify", desc: "Biometric handshake, without password."},
        {label: "Encrypt", desc: "The heatwave seals the amount."},
        {label: "Authorize", desc:"Settled before you lift your finger."},
        {label: "Protected", desc: "Money that defends itself."},
    ]

    const nodeW = Math.min(vw * 0.42, 360)  // node width
    const gap = vw *  0.04          // gap between nodes
    const PITCH = nodeW + gap // node width + the gap 
    const startX = (vw -nodeW)/2 //to center the first step
    const lineOpacity = useTransform(stepP, [0, 0.01], [0, 1])

    const [active, setActive] = useState(0)
    useMotionValueEvent(stepP, "change", (v) => setActive(Math.round(v * (STEPS.length - 1))))

    const targetX = useMotionValue(startX)
    const smoothX = useSpring(targetX, {stiffness: 50, damping:15})
    useEffect(() =>{
        targetX.set(startX - active * PITCH)
    }, [active, startX, PITCH, targetX])

    // Step 0: Tap
    const [inStepper, setInStepper] = useState(false)
    useMotionValueEvent(stepP, "change", (v) => {
        setInStepper(v > 0.02)
    })

    const atStep0 = active === 0 && inStepper
    const prevAtStep0 = useRef(false)

    useEffect(() => {
        if (atStep0 && !prevAtStep0.current){
            animate(
                emblemRef.current, 
                { scale: [1, 0.85, 1], }, 
                { duration: 0.5, ease: 'easeOut', times: [0, 0.35, 1]}
            )
        } 
        prevAtStep0.current = atStep0
    }, [atStep0])

    // Step 1: Verify
    const ROWS = 9
    const COLS = 16
    const atStep1 = active === 1 && inStepper

    // Step 2: Encrypt
    const REAL = "4567 0228 9942 7935"
    const [display, setDisplay] = useState(REAL)

    const atStep2 = active >= 2 && inStepper

    useEffect(() => { 
        if (!atStep2) return
        let i = 0
        const id = setInterval(() => {
            setDisplay(
                REAL.split("").map((ch, idx) => {
                    if (ch === " ") return " "
                    const keepLast4 = idx >= REAL.length -4
                    return idx < i && !keepLast4 ? "•" : ch
            }).join("")
            )
            i++

            if (i > REAL.length){
                clearInterval(id)
            }
        }, 80);

        return () => {
            clearInterval(id)
            setDisplay(REAL)
        }
    }, [atStep2])

    return(

        <section ref={ref} className='w-full h-[900vh]'>
            <div className="sticky top-0 h-screen overflow-hidden"> 

                {/** Heatwave Hero */}
                <motion.div 
                    style={{ clipPath: clip, opacity: heatOpacity }} className='absolute inset-0 z-30 pointer-events-none'>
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

                {/** Step 3: Authorized card */}
                <motion.div
                    className='absolute inset-0 z-10 m-auto w-90 h-57 rounded-2xl border border-foreground/25 bg-secondary/20 backdrop-blur-md flex items-start justify-center pt-3'
                    initial={{ opacity: 0, y: -28 }}
                    animate={{
                        y: active === 3 ? -28 : 0,
                        opacity: active === 3 ? 1: 0,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 220,
                        damping:30,
                    }}
                >
                    <span className='text-[10px] tracking-[0.3em] uppercase text-primary'>Autorized</span>

                </motion.div>

                {/**STep 4: Protected */}
                <motion.div
                    className='absolute inset-0 z-10 pointer-events-none'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: active >= 4 ? 1 : 0, }}
                    transition={{
                        type: "spring",
                        stiffness: 90,
                        damping: 20,
                    }}
                >
                    <div className='w-full h-full'>
                        <ASCIIGrad />
                    </div>
                    

                </motion.div>

                {/** Bank card */}
                <motion.div 
                    ref={cardRef} style={{ opacity: cardOpacity, y: cardY }}
                    className='absolute inset-0 m-auto w-90 h-57 z-20 rounded-2xl overflow-hidden '>
                    
                    <Gradient />

                    {atStep1 && (
                        <div
                            className='absolute inset-0 grid'
                            style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)`, }}
                        >

                            {Array.from({ length: ROWS }).map((_, r) => 
                                Array.from({ length: COLS }).map((_, c) => (
                                    <motion.div
                                        key={`${r}-${c}`}    
                                        className='bg-foreground'
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 0.5, 0], }}
                                        transition={{ delay: (r+c) * 0.05, duration: 0.7, ease: "easeOut" }}
                                    />
                                ))
                            )}

                        </div>
                    )}

                    <div className='absolute inset-0 z-50 flex flex-col h-full justify-between px-8 py-8 text-white'>
                        <div className='flex justify-end items-start'>
                            <NfcIcon stroke='#C3DEFF' />
                        </div>

                        <div className='font-mono font-extralight text-xl tracking-widest emboss mt-auto mb-4'>
                            {display}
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

                {/** Transaction journey */}
                <div className='absolute left-0 right-0 z-30 overflow-hidden' style={{ top: m?.nodeBottom }}>
                    <motion.div style={{ x: smoothX, opacity: lineOpacity, gap: gap }} className='flex'>

                        {STEPS.map((s: {label: string, desc: string}, i) => (
                            <div key={s.label} style={{ width: nodeW }} className='shrink-0'>
                                <div className='relative h-4 flex items-center justify-start'>
                                    
                                    <div style={{ width: PITCH, left: -gap/2 }} className={cn('absolute top-1/2 -translate-y-1/2 h-px', i<= active ? 'bg-foreground': 'bg-foreground/20')}/>
                                        
                                    <div className={cn('relative rounded-full mx-auto', i <= active ? 'bg-primary': 'bg-foreground/20', i === active ? 'h-4 w-4 shadow-white shadow-lg' : 'h-2 w-2')}/>
                                </div>

                                <p className={cn('text-sm text-white font-heading', i === active ? 'text-lg font-medium': 'opacity-50')}>{s.label}</p>
                                <p className={cn('text-xs text-white/55', i===active ? 'text-[13px]': 'opacity-70')}>{s.desc}</p>
                                
                            </div>
                            
                            
                        ))}
                    </motion.div>
                </div>

                {/** Emblem (floating) */}
                <motion.div 
                    ref={emblemRef}
                    style={{ width: gSize, height: gSize, left: gLeft, top: gTop, borderRadius: '50%', opacity: gradOpacity, backgroundColor: "#fff" }} 
                    className={cn('absolute z-40 pointer-events-none')}
                />
                
            </div>
        </section>
    )
}