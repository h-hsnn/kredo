"use client"

import { motion, LayoutGroup } from 'motion/react'
import { useEffect, useState } from 'react'
import { IconSparkle  } from '@tabler/icons-react'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { Button } from "@/components/ui/origin-ui-button"
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavItem {
    name: string
    url: string
}

interface GlassmorphismNavBarProps{
    items?: NavItem[]
    classname?: string
}

export function GlassmorphismNavBar({
    items=[],
    classname, }: GlassmorphismNavBarProps) {
        const pathname = usePathname() // for active state from the url path
        const [open, setOpen] = useState(false)
        const [isScrolled, setIsScrolled] = useState(false)

        // local visual state
        const [activeVisualPath, setActiveVisualPath] = useState(pathname)

        // for scroll based transparency
        useEffect(() => {
            const handleScroll = () => {
                // sets isScrolled to true when scrolled down 20px
                setIsScrolled(window.scrollY > 20)
            }

            handleScroll()
            window.addEventListener("scroll", handleScroll, {passive: true})
            return () => {
                window.removeEventListener("scroll", handleScroll)
            }
        })

        // syncing visual state with actial path
        useEffect(() => {
            const raf = requestAnimationFrame(() =>{
                setActiveVisualPath(pathname)
            })
            return() => cancelAnimationFrame(raf)
        }, [pathname])

        return (
            <div>
                {/* Desktop */}
                <LayoutGroup id='kredo-nav-lamp'>
                    <div
                        className={cn(
                            "hidden md:flex fixed top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6",
                            classname
                        )}>
                        
                        <div
                            className={cn(
                                "flex items-center gap-3 py-1 px-1 rounded-full transition-all duration-300 backdrop-blur-xl",
                                isScrolled ? "bg-foreground/5 border border-muted/10 shadow-lg" : "bg-foreground/0 border border-muted/5 shadow-none"
                            )}
                            style={{
                                backdropFilter: "blur(20px) saturate(180%)",
                                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                            }}>
                                {items.map((item) => {
                                    const isActive = activeVisualPath === item.url

                                    return (

                                        <Link 
                                            href={item.url} 
                                            key={item.name} 
                                            className={cn(
                                                "relative cursor-pointer text-xs font-light px-6 py-2 rounded-full text-primary/70 hover:text-foreground hover:bg-primary/20",
                                                isActive ? "bg-foreground/5 text-primary-foreground" : "bg-foreground/2 text-primary/70"
                                            )}
                                            aria-current={isActive ? "page" : undefined}>                                            

                                            {/* active button state */}
                                            <span>{item.name}</span>
                                            {isActive && (
                                                <motion.div
                                                    layoutId='lamp'
                                                    className={cn(
                                                        "absolute inset-0 w-full rounded-full -z-10 bg-primary/10"
                                                    )}
                                                    initial={false}
                                                    transition={{
                                                        type: "spring",
                                                        stiffness: 300,
                                                        damping: 30,
                                                    }}>

                                                    <div
                                                        className={cn(
                                                            "absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-t-full bg-primary/80"
                                                        )}>

                                                        <div
                                                            className={cn(
                                                                "absolute w-12 h-6 rounded-full blur-md -bottom-2 -left-2 bg-primary/30"
                                                            )}/>

                                                        <div
                                                            className={cn(
                                                                "absolute w-8 h-6 rounded-full blur-md -bottom-1 bg-primary/30"
                                                            )}/>

                                                        <div
                                                            className={cn(
                                                                "absolute w-4 h-4 rounded-full blur-sm bottom-0 left-2 bg-primary/30"
                                                            )}/>
                                                    
                                                    </div>

                                                </motion.div>
                                            )}

                                        </Link>
                                    )
                                })}

                        </div>

                    </div>
                </LayoutGroup>
                
                
                {/* Mobile */}
                <div className={cn(
                    "fixed z-50 flex md:hidden pt-6",
                    classname
                    )}>

                    <Sheet onOpenChange={setOpen} open={open}>
                        <SheetTrigger 
                        className={cn(
                            "fixed top-6 right-4",
                            "flex items-center justify-center p-3 rounded-full backdrop-blur-xl",
                            "border border-muted/10 bg-foreground/5 shadow-lg",
                            "hover:bg-foreground/10 transition-colors duration-300"
                        )}
                        render={<Button variant="outline"/>}>
                            <IconSparkle size={24} strokeWidth={2}/>
                        </SheetTrigger>

                        <SheetContent 
                            side="right"
                            className={cn(
                                "w-full sm:w-95 h-[calc(100ch-4rem)]",
                                "bg-foreground/5 backdrop-blur-xl",
                                "border-b border-muted/10",
                                "p-6 pt-20 text-foreground"
                            )}
                        >
                            <nav className="flex flex-col gap-2 mt-8">
                                {items.map((item) => {
                                    const isActive = activeVisualPath === item.url;

                                    return(
                                        <Link
                                            key={item.name}
                                            href={item.url}
                                            onClick={() => setOpen(false)}
                                            className={cn(
                                                "group relative flex items-center px-4 py-3 rounded-lg",
                                                "transition-all duration-300 ease-out",
                                                isActive
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                            )}
                                        >

                                            {isActive && (
                                                <motion.div
                                                    layoutId="mobile-active-bar"
                                                    className="absolute left-0 -translate-x-1/2 w-1 h-4 bg-primary rounded-r-full"
                                                />
                                            )}

                                            <span>{item.name}</span>
                                        </Link>
                                    )
                                })}
                            </nav>

                            <div className="mt-auto pt-8 border-t border-muted/10 flex justify-between items-center">
                                <p className="text-xs font-mono text-muted-foreground">© Kredo 2026</p>
                            </div>                        
                                                           
                        </SheetContent>
                    </Sheet>

                </div>
            </div>
            
            
        )
}

