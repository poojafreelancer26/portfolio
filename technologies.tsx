"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Bot, Globe, Server } from "lucide-react"

const techCategories = [
  {
    icon: Bot,
    title: "AI & Automation",
    items: [
      "Cursor (AI-assisted development)",
      "n8n (workflow automation)",
      "OpenAI APIs (GPT-based systems)",
      "Prompt Engineering",
      "AI Agents (task automation)",
      "Workflow Design & Orchestration",
      "No-code / Low-code tools",
    ],
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    icon: Globe,
    title: "Web Development",
    items: [
      "HTML, CSS, JavaScript",
      "React / Next.js",
      "Responsive design systems",
      "Landing page optimization",
      "Performance optimization",
      "SEO fundamentals",
    ],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Server,
    title: "Backend & Systems",
    items: [
      "Python",
      "FastAPI / Flask / Django",
      "API development & integration",
      "Authentication systems",
      "Data processing pipelines",
    ],
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
]

export function Technologies() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section id="technologies" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Animated background */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            Tech Stack
          </motion.span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Technologies & Systems I Work With
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I work with modern AI tools, automation platforms, and development frameworks
            to build scalable, intelligent systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40, rotateY: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3 } 
              }}
              className="group relative"
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative p-8 glass-card rounded-2xl hover:shadow-2xl transition-shadow h-full">
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <category.icon className="h-7 w-7 text-primary" />
                  </motion.div>
                  <h3 className="font-bold text-xl text-foreground">{category.title}</h3>
                </div>

                <ul className="space-y-3">
                  {category.items.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 + i * 0.05 }}
                      className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors"
                    >
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors"
                        whileHover={{ scale: 1.5 }}
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
