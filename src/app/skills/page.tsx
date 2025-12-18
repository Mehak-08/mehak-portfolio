"use client"

import { useEffect, useState } from "react"
import { Code2, Sparkles, Wrench } from "lucide-react"

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const skills = [
    { name: "HTML5 & CSS3", level: 90, color: "from-rose-400 via-pink-400 to-purple-400", category: "Frontend" },
    { name: "JavaScript", level: 85, color: "from-amber-400 via-rose-400 to-pink-400", category: "Programming" },
    { name: "Responsive Design", level: 90, color: "from-emerald-400 via-teal-400 to-cyan-400", category: "Frontend" },
    { name: "SQL & Databases", level: 75, color: "from-blue-400 via-indigo-400 to-purple-400", category: "Backend" },
    { name: "Java & DSA", level: 70, color: "from-red-400 via-rose-400 to-pink-400", category: "Programming" },
    { name: "Node.js", level: 65, color: "from-green-400 via-emerald-400 to-teal-400", category: "Backend" },
    { name: "Git & Version Control", level: 85, color: "from-slate-400 via-gray-400 to-zinc-400", category: "Tools" },
    { name: "Research & Documentation", level: 88, color: "from-violet-400 via-purple-400 to-fuchsia-400", category: "Soft Skills" },
    { name: "Creative Coding", level: 80, color: "from-amber-400 via-orange-400 to-red-400", category: "Frontend" }
  ]

  const tools = [
    { name: "VS Code", icon: "💻", color: "from-blue-500 to-indigo-600" },
    { name: "Git", icon: "🔀", color: "from-orange-500 to-rose-600" },
    { name: "MySQL Workbench", icon: "🗄️", color: "from-cyan-500 to-blue-600" },
    { name: "Figma", icon: "🎨", color: "from-purple-500 to-pink-600" },
     { name: "Google Chrome", icon: "🌐", color: "from-blue-400 to-indigo-500" }
    
  ]

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-300/30 dark:bg-purple-600/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/30 dark:bg-pink-600/15 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 glass-light dark:glass rounded-full text-sm font-medium text-purple-700 dark:text-purple-300 mb-6 shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span>Technical Expertise</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-rose-900 dark:text-rose-100 mb-6">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 dark:from-pink-400 dark:via-rose-300 dark:to-purple-400">Expertise</span>
          </h1>
          <p className="text-lg text-rose-800/80 dark:text-rose-200/90 max-w-2xl mx-auto font-light">
            Constantly evolving, always learning, forever improving
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skills.map((skill, i) => (
            <div 
              key={skill.name} 
              className="glass-light dark:glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-bounce-in group relative overflow-hidden" 
              style={{animationDelay: `${i * 0.1}s`}}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-rose-900 dark:text-rose-100 text-lg">
                    {skill.name}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/70 dark:bg-slate-800/70 text-rose-700 dark:text-rose-300 font-medium">
                    {skill.category}
                  </span>
                </div>
                
                <div className="w-full bg-rose-100/50 dark:bg-slate-800/50 rounded-full h-3.5 overflow-hidden mb-2 relative">
                  <div 
                    className={`h-3.5 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1500 ease-out shadow-lg relative overflow-hidden`}
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      transitionDelay: `${i * 0.15}s`
                    }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-light text-rose-800/70 dark:text-rose-200/70">Proficiency</span>
                  <span className="text-sm font-semibold text-rose-900 dark:text-rose-100">{skill.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl animate-fade-up" style={{animationDelay: '0.5s'}}>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 text-white shadow-lg">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-rose-900 dark:text-rose-100">Tools I Love</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mt-2"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {tools.map((tool, i) => (
              <div
                key={tool.name}
                className="group relative overflow-hidden rounded-2xl p-6 bg-white/70 dark:bg-slate-800/70 hover:scale-110 hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-slide-right shadow-lg"
                style={{animationDelay: `${0.6 + i * 0.1}s`}}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${tool.color} opacity-0 group-hover:opacity-15 transition-opacity duration-300`}></div>
                <div className="relative flex flex-col items-center">
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">{tool.icon}</div>
                  <h3 className="font-medium text-rose-900 dark:text-rose-100 text-center">
                    {tool.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
