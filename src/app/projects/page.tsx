"use client"

import { useEffect, useState } from "react"
import { Briefcase, ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const projects = [
    {
      title: "Smart PathFinder",
      description: "Research project focused on helping visually impaired individuals navigate their surroundings. Features real-time video analysis with audio output for obstacle detection and context-aware guidance.",
      tags: ["Flutter", "Dart", "Gemini API", "Mobile Development"],
      gradient: "from-pink-600 to-purple-600",
      bgGradient: "from-pink-500/10 to-purple-500/10",
      highlight: "Focus: Low latency, context-aware guidance",
      icon: "🎯"
    },
    {
      title: "Multi-Layer Blockchain Framework",
      description: "Research-oriented project exploring secure data management in healthcare systems. Implementing blockchain technology for enhanced data security and privacy protection.",
      tags: ["Blockchain", "Healthcare", "Security", "Research"],
      gradient: "from-green-600 to-teal-600",
      bgGradient: "from-green-500/10 to-teal-500/10",
      highlight: "Research Focus: Healthcare Data Security",
      icon: "🔒"
    },
    {
      title: "Bank Management System",
      description: "Full-stack banking application with dual signup pages and complete database integration. Demonstrates data persistence and retrieval using MySQL Workbench.",
      tags: ["MySQL", "Database Design", "SQL Workbench", "Full Stack"],
      gradient: "from-orange-600 to-red-600",
      bgGradient: "from-orange-500/10 to-red-500/10",
      highlight: "Complete Database Integration",
      icon: "🏦"
    },
    {
      title: "E-Commerce Website",
      description: "Comprehensive e-commerce platform built with modern web technologies. Features product catalog, shopping cart, and complete backend integration.",
      tags: ["HTML/CSS/JS", "Node.js", "SQL", "E-Commerce"],
      gradient: "from-blue-600 to-indigo-600",
      bgGradient: "from-blue-500/10 to-indigo-500/10",
      highlight: "Full E-Commerce Functionality",
      icon: "🛍️"
    }
  ]

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-300/20 dark:bg-indigo-600/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-pink-300/20 dark:bg-pink-600/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 glass-light dark:glass rounded-full text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-6 shadow-lg">
            <Briefcase className="w-4 h-4" />
            <span>Portfolio Showcase</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-slate-100 mb-6">
            Built with Purpose <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 dark:from-pink-400 dark:via-purple-400 dark:to-indigo-400">Projects</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From concept to code, each project tells a unique story
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div 
              key={project.title}
              className="group relative glass-light dark:glass rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] animate-bounce-in overflow-hidden"
              style={{animationDelay: `${i * 0.15}s`}}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{project.icon}</div>
                    <h3 className={`text-2xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${project.gradient} transition-all duration-300`}>
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <button className={`p-2 rounded-full bg-gradient-to-r ${project.gradient} text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110`}>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className={`p-2 rounded-full bg-gradient-to-r ${project.gradient} text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110`}>
                      <Github className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 bg-white/50 dark:bg-slate-800/50 rounded-full text-sm text-slate-700 dark:text-slate-300 hover:scale-110 transition-transform duration-300"
                      style={{
                        animation: `fadeInUp 0.5s ease-out forwards ${0.2 + tagIndex * 0.05}s`
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${project.gradient} text-white text-sm font-medium shadow-lg`}>
                  <span>💡</span>
                  <span>{project.highlight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
