"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Award, Zap, Target, Code2 } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Modern Development",
    description: "Building with cutting edge tools and frameworks for optimal performance",
  },
  {
    icon: Zap,
    title: "AI & Automation",
    description: "Hands-on experience with Cursor, n8n, and AI-powered platforms",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "Focus on execution, clarity, and delivering solutions that work",
  },
  {
    icon: Award,
    title: "Certified Developer",
    description: "Certified Application Developer by American Council on Education",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Animated background elements */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-primary font-medium px-4 py-1 rounded-full bg-primary/10"
          >
            About Me
          </motion.span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Building Smart, High-Performing Digital Systems
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-6 text-muted-foreground">
              {[
                <>I&apos;m <span className="text-foreground font-semibold">Pooja</span>, a Web Developer and AI Automation Developer focused on building smart, high-performing digital systems.</>,
                <>I specialize in creating websites that are not just visually clean, but strategically designed to convert visitors into customers. Alongside that, I build AI-powered automation systems that reduce manual work and streamline business operations.</>,
                <>My work combines modern web development with advanced AI tools and workflow automation platforms to create systems that are practical, scalable, and results-driven.</>,
                <>I have hands-on experience working with tools like <span className="text-foreground font-semibold">Cursor</span>, <span className="text-foreground font-semibold">n8n</span>, and other AI-powered platforms to design and implement automation workflows and intelligent systems.</>,
                <>I am also a <span className="text-foreground font-semibold">Certified Application Developer (American Council on Education)</span>, reflecting my commitment to building reliable and scalable systems.</>,
                <span className="font-semibold text-foreground block pt-2">I focus on execution, clarity, and delivering solutions that actually work.</span>
              ].map((text, i) => (
                <motion.p 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="text-lg leading-relaxed"
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.2 } 
                }}
                className="p-6 glass-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <item.icon className="h-7 w-7 text-primary" />
                </motion.div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
