"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { showcaseItems, type ShowcaseItem } from "@/data/showcase"
import Link from "next/link"

const categories = ["All", "Website Systems", "Automation Systems"]

function ShowcaseCard({ item, index }: { item: ShowcaseItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/showcase/${item.id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-xl cursor-pointer">
          <div className="aspect-video bg-muted relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-primary">{item.title.charAt(0)}</span>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <span className="text-background text-sm font-medium flex items-center gap-2">
                View Details
                <ExternalLink className="h-4 w-4" />
              </span>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-3">
              {item.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              {item.title}
            </h3>
            
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2">
              {item.shortDescription}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {item.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <p className="text-xs text-muted-foreground">
              Live Preview Available on Request
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export function ShowcaseListClient() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems = activeCategory === "All" 
    ? showcaseItems 
    : activeCategory === "Website Systems"
    ? showcaseItems.filter(item => item.category === "website")
    : showcaseItems.filter(item => item.category === "automation")

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button variant="ghost" asChild className="mb-8 -ml-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Built for Real Business Use
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of systems and interfaces designed for performance, 
              automation, and real-world usage.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted border border-border"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <ShowcaseCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-muted-foreground">New builds will be added here.</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 p-8 bg-muted/30 rounded-2xl border border-border"
        >
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Interested in working together?
          </h2>
          <p className="text-muted-foreground mb-6">
            Let&apos;s discuss how I can help bring your ideas to life.
          </p>
          <Button asChild>
            <Link href="/#contact">Start a Conversation</Link>
          </Button>
        </motion.div>
      </div>
    </main>
  )
}
