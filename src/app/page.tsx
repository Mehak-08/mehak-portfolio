"use client"

import Link from "next/link"
import { ArrowRight, Code, Sparkles, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-200/40 via-transparent to-purple-200/40 dark:from-purple-900/20 dark:via-transparent dark:to-pink-900/20"></div>

      {/* Floating blurred circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300/20 dark:bg-pink-600/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300/20 dark:bg-purple-600/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-300/20 dark:bg-indigo-600/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Main content */}
      <div className={`max-w-5xl w-full mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex flex-col items-center text-center gap-8">

          {/* Profile Picture in Animated Circle */}
          <div className="flex-shrink-0 animate-bounce-in" style={{animationDelay: '0.2s'}}>
            <div className="relative">
              {/* Gradient pulse behind */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 animate-pulse-ring"></div>
              
              {/* Circular container for profile image */}
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-white/50 dark:border-white/20 shadow-2xl">
                <img
                  src="/images/profile.jpg"
                  alt="Mehak"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Tagline & info */}
          <div className="space-y-6">
            <div className="mb-4 inline-flex items-center gap-2 px-5 py-2 glass-light dark:glass rounded-full text-sm font-medium text-rose-700 dark:text-rose-300 animate-fade-up shadow-lg">
              <Sparkles className="w-4 h-4" />
              <span>Computer Science Student</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold animate-fade-up" style={{animationDelay: '0.3s'}}>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 dark:from-pink-400 dark:via-purple-400 dark:to-indigo-400">
                Hi, I'm Mehak
              </span>
            </h1>

            <div className="flex items-center justify-center gap-3 animate-fade-up" style={{animationDelay: '0.4s'}}>
              <Code className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-800 dark:text-slate-200">
                Front-End Developer
              </p>
              <Zap className="w-8 h-8 text-pink-600 dark:text-pink-400" />
            </div>

            <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{animationDelay: '0.5s'}}>
              Designing intuitive web experiences with clarity and care.
              Where creativity meets clean, purposeful code.
            </p>

            {/* Buttons */}
            <div className="flex gap-4 justify-center flex-wrap mt-8 animate-fade-up" style={{animationDelay: '0.6s'}}>
              <Link href="/about" className="group px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl font-semibold hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
                <span>Explore My Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link href="/contact" className="px-8 py-4 glass-light dark:glass text-slate-800 dark:text-slate-200 rounded-2xl font-semibold hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300">
                Get in Touch
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-up" style={{animationDelay: '0.7s'}}>
              <div className="glass-light dark:glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">4+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">Projects</div>
              </div>
              <div className="glass-light dark:glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">9+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">Skills</div>
              </div>
              <div className="glass-light dark:glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-600">∞</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">Learning</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
