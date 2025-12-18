"use client"

import { useEffect, useState } from "react"
import { BookOpen, Brain, CheckCircle2, Rocket, TrendingUp } from "lucide-react"

export default function Journey() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const currentLearning = [
    { topic: "Data Structures & Algorithms", icon: "🧩", progress: 70 },
    { topic: "Advanced DBMS", icon: "🗄️", progress: 75 },
    { topic: "Large Language Models", icon: "🤖", progress: 60 },
    { topic: "Excel & Tableau", icon: "📊", progress: 80 },
  ]

  const principles = [
    {
      title: "Consistency over intensity",
      description: "Small, daily progress compounds into mastery",
      icon: "📅",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Learning over shortcuts",
      description: "Understanding fundamentals leads to better solutions",
      icon: "📚",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Growth mindset",
      description: "Challenges are opportunities, not obstacles",
      icon: "🌱",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Quality over quantity",
      description: "Every line of code should have purpose and clarity",
      icon: "✨",
      color: "from-orange-500 to-red-500"
    }
  ]

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-300/20 dark:bg-purple-600/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 dark:bg-pink-600/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className={`max-w-5xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 glass-light dark:glass rounded-full text-sm font-medium text-green-700 dark:text-green-300 mb-6 shadow-lg">
            <Rocket className="w-4 h-4" />
            <span>Continuous Growth</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-slate-100 mb-6">
            My Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 dark:from-pink-400 dark:via-purple-400 dark:to-indigo-400">Journey</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Every day is a new opportunity to grow and evolve
          </p>
        </div>

        <div className="space-y-8">
          <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-slide-left">
            <div className="flex items-start gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Currently Learning</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentLearning.map((item, i) => (
                <div 
                  key={item.topic}
                  className="p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl hover:scale-105 transition-all duration-300 animate-bounce-in"
                  style={{animationDelay: `${0.1 + i * 0.1}s`}}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{item.icon}</span>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{item.topic}</h3>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${item.progress}%` : '0%',
                        transitionDelay: `${0.2 + i * 0.1}s`
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 text-right">{item.progress}%</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-slide-right" style={{animationDelay: '0.3s'}}>
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Beyond the Code</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full"></div>
              </div>
            </div>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              Right now, I'm diving deep into Data Structures & Algorithms and advanced Database Management Systems. I'm also exploring the fascinating world of Large Language Models to understand how AI is shaping the future of development.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              Beyond coding, I'm building industry-ready skills with Excel and Tableau for data visualization. These tools complement my technical abilities and help me understand the bigger picture of how technology serves business needs.
            </p>
          </div>

          <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-fade-up" style={{animationDelay: '0.5s'}}>
            <div className="flex items-start gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">My Approach</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {principles.map((principle, i) => (
                <div 
                  key={principle.title}
                  className="group p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl hover:scale-105 transition-all duration-300 animate-bounce-in"
                  style={{animationDelay: `${0.6 + i * 0.1}s`}}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${principle.color} text-white text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {principle.icon}
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2 text-lg">
                    {principle.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
