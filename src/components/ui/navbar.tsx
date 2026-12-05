"use client"

import { motion, LayoutGroup } from 'motion/react'
import { useEffect, useState } from 'react'
import { IconSquareRoundedPercentage } from '@tabler/icons-react'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { Button } from "@/components/ui/button"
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

        return (
            <div>
                <LayoutGroup id='kredo-nav-lamp'>
                    {/* Desktop */}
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
                                    const isActive = pathname === item.url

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
                    "fixed top-0 left-1/2 -translate-x-1/2 z-50 flex md:hidden pt-6",
                    classname
                    )}>

                    <Sheet onOpenChange={setOpen} open={open}>
                        <SheetTrigger 
                        className={cn("m-auto bg-foreground/10")}
                        render={<Button variant="outline"/>}>
                            <IconSquareRoundedPercentage />
                        </SheetTrigger>

                        <SheetContent className={"bg-foreground/5 border border-muted/10 backdrop-blur-xl"}>
                            <motion.div
                                initial={{ x: "100%" }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}>
                                <div className="flex flex-col gap-4 mt-8 px-6">
                                    {items.map((item) => (
                                        <a 
                                        className={cn("min-h-11 relative cursor-pointer text-xs px-6 py-2 rounded-full transition-all duration-300 text-primary/70 hover:text-foreground hover:bg-primary/50")}
                                        onClick={() => setOpen(false)}
                                        href={item.url} key={item.name}>
                                            <span>{item.name}</span>
                                        </a>
                                    ))} 
                                </div>
                            </motion.div>
                            
                                                           
                        </SheetContent>
                    </Sheet>

                </div>
            </div>
            
            
        )
}

