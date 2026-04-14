"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Check, Handshake } from "lucide-react"

const reasons = [
  "I focus on solving real business problems",
  "I build complete systems (idea to deployment)",
  "Strong combination of web + AI automation",
  "Hands-on experience with modern AI tools",
  "Clean, scalable, performance-driven builds",
  "Clear communication and fast execution",
]

export function WhyWorkWithMe() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const rotateCard = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5])
  const scaleCard = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block text-primary font-medium px-4 py-1 rounded-full bg-primary/10"
            >
              Why Choose Me
            </motion.span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Why Work With Me
            </h2>
            
            <div className="mt-10 space-y-5">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  whileHover={{ x: 10, transition: { duration: 0.2 } }}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0 group-hover:from-primary/30 group-hover:to-accent/30 transition-all"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    <Check className="h-4 w-4 text-primary" />
                  </motion.div>
                  <span className="text-foreground text-lg group-hover:text-primary transition-colors">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ 
              rotateY: rotateCard,
              scale: scaleCard,
              transformStyle: "preserve-3d"
            }}
            className="relative"
          >
            <motion.div 
              className="p-10 glass-card rounded-3xl shadow-2xl"
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-8"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Handshake className="h-8 w-8 text-primary" />
              </motion.div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Client Trust Hook
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To make things easier, I can create a small working version based on your 
                requirement before you commit — so you can see exactly how it works.
              </p>
            </motion.div>
            
            {/* Decorative elements */}
            <div className="absolute -z-10 -top-6 -right-6 w-full h-full rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20" />
            <div className="absolute -z-20 -top-12 -right-12 w-full h-full rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
