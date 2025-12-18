"use client"

import { useEffect, useState } from "react"
import { BookOpen, Heart, Lightbulb, Target } from "lucide-react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-rose-300/30 dark:bg-rose-600/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-pink-300/30 dark:bg-pink-600/15 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className={`max-w-5xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 glass-light dark:glass rounded-full text-sm font-medium text-rose-700 dark:text-rose-300 mb-6 shadow-lg">
            <BookOpen className="w-4 h-4" />
            <span>Getting to Know Me</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-rose-900 dark:text-rose-100 mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 dark:from-pink-400 dark:via-rose-300 dark:to-purple-400">Me</span>
          </h1>
          <p className="text-lg text-rose-800/80 dark:text-rose-200/90 max-w-2xl mx-auto font-light">
            Where passion meets purpose, and dreams become reality
          </p>
        </div>

        <div className="space-y-8">
          <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-slide-left">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-lg">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-rose-900 dark:text-rose-100 mb-2">My Journey</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full"></div>
              </div>
            </div>
            <p className="text-lg text-rose-900/80 dark:text-rose-100/90 leading-relaxed font-light">
              Ever since I started my journey in tech, I have been fascinated by the magic that happens when creativity meets logic. Every pixel I design tells a story, and every line of code brings ideas to life. Completing my BTech in Computer Science at Chandigarh University gave me the foundation I needed, but front-end development became my true passion. Designing interfaces that feel alive and intuitive is what drives me every day.
            </p>
          </div>

          <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-slide-right" style={{animationDelay: '0.2s'}}>
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 text-white shadow-lg">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-rose-900 dark:text-rose-100 mb-2">What Ignites My Soul</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
              </div>
            </div>
            <p className="text-lg text-rose-900/80 dark:text-rose-100/90 leading-relaxed font-light">
              I get a deep sense of fulfillment from turning abstract ideas into experiences that people can actually feel and interact with. I’m drawn to the balance between aesthetics and functionality, where beauty meets purpose. Every challenge is an opportunity to learn and grow, and I love creating interfaces that don’t just look good—they feel right.
            </p>
          </div>

          <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-slide-left" style={{animationDelay: '0.4s'}}>
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-lg">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-rose-900 dark:text-rose-100 mb-2">What Inspires Me </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full"></div>
              </div>
            </div>
            <p className="text-lg text-rose-900/80 dark:text-rose-100/90 leading-relaxed font-light mb-6">
             I love crafting web experiences that feel alive and intuitive. From picking colors that speak to emotions, to designing layouts that give ideas space to breathe, I’m fascinated by how design and functionality can come together seamlessly. Every project is a chance to learn, experiment, and grow—making each day a little more creative than the last.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Modern Web Technologies",
                "UI/UX Design Principles",
                "User Experience Design",
                "Problem Solving",
                "Continuous Learning",
                "Engaging and Interactive Coding"
              ].map((interest, i) => (
                <div 
                  key={interest} 
                  className="flex items-center gap-3 p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl hover:scale-105 transition-all duration-300 animate-fade-up"
                  style={{animationDelay: `${0.5 + i * 0.1}s`}}
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-500"></div>
                  <span className="text-rose-900/80 dark:text-rose-100/90 font-light">{interest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
