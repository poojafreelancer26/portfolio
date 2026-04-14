"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { 
  Globe, 
  Bot, 
  Sparkles
} from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "High-performing websites designed to convert visitors into customers.",
    features: [
      "Business websites",
      "Portfolio websites",
      "High-converting landing pages",
      "SEO-friendly structure",
      "Fast, responsive design",
    ],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Bot,
    title: "AI Automation Systems",
    description: "Intelligent automation that saves time and streamlines operations.",
    features: [
      "Workflow automation using n8n",
      "Automated email & lead handling",
      "Lead nurturing workflows",
      "Business process automation",
      "AI-based productivity systems",
    ],
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    icon: Sparkles,
    title: "Smart Web Systems",
    description: "Advanced web solutions with AI integration and custom functionality.",
    features: [
      "AI-integrated websites",
      "CRM-based systems",
      "Admin dashboards",
      "Custom business tools",
    ],
    gradient: "from-pink-500/20 to-rose-500/20",
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const rotateX = useTransform(scrollYProgress, [0, 0.5], [10, 0])

  return (
    <section id="services" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-full blur-3xl" />
      </div>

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
            What I Offer
          </motion.span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Services That Drive Results
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From websites that convert to automation systems that work around the clock, 
            I build solutions that help your business grow.
          </p>
        </motion.div>

        <motion.div 
          style={{ perspective: 1000 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                transition: { duration: 0.3 } 
              }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative p-8 glass-card rounded-2xl h-full hover:shadow-2xl transition-shadow">
                <motion.div 
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-6"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon className="h-8 w-8 text-primary" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-primary"
                        whileHover={{ scale: 1.5 }}
                      />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
