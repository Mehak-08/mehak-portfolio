"use client"

import { useEffect, useRef, useState } from "react"
import { Github, Linkedin, Mail, MapPin, MessageSquare, Send } from "lucide-react"

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thanks for reaching out! This is a demo form.")
    formRef.current?.reset()
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-rose-300/30 dark:bg-rose-600/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-pink-300/30 dark:bg-pink-600/15 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className={`max-w-4xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 glass-light dark:glass rounded-full text-sm font-medium text-rose-700 dark:text-rose-300 mb-6 shadow-lg">
            <MessageSquare className="w-4 h-4" />
            <span>Let's Connect</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-rose-900 dark:text-rose-100 mb-6">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 dark:from-pink-400 dark:via-rose-300 dark:to-purple-400">Touch</span>
          </h1>
          <p className="text-lg text-rose-800/80 dark:text-rose-200/90 max-w-2xl mx-auto font-light">
            Have a project in mind or just want to connect? I'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="glass-light dark:glass rounded-2xl p-6 hover:scale-105 hover:-translate-y-2 transition-all duration-300 animate-slide-left">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 text-white shadow-lg">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-rose-900 dark:text-rose-100">Email</h3>
                <p className="text-sm text-rose-800/70 dark:text-rose-200/70 font-light">mehakmdn08@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="glass-light dark:glass rounded-2xl p-6 hover:scale-105 hover:-translate-y-2 transition-all duration-300 animate-fade-up" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
  <h3 className="font-semibold text-rose-900 dark:text-rose-100">LinkedIn</h3>
  <p className="text-sm text-rose-800/70 dark:text-rose-200/70 font-light">
    <a 
      href="https://www.linkedin.com/in/mehak0804/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="underline hover:text-rose-600 dark:hover:text-rose-300"
    >
      Connect with me
    </a>
  </p>
</div>

            </div>
          </div>

          <div className="glass-light dark:glass rounded-2xl p-6 hover:scale-105 hover:-translate-y-2 transition-all duration-300 animate-slide-right" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-white shadow-lg">
                <Github className="w-5 h-5" />
              </div>
             <div>
  <h3 className="font-semibold text-rose-900 dark:text-rose-100">GitHub</h3>
  <p className="text-sm text-rose-800/70 dark:text-rose-200/70 font-light">
    <a 
      href="https://github.com/Mehak-08"
      target="_blank" 
      rel="noopener noreferrer"
      className="underline hover:text-rose-600 dark:hover:text-rose-300"
    >
      View my Projects & Work 
    </a>
  </p>
</div>

            </div>
          </div>
        </div>

        <div className="glass-light dark:glass rounded-3xl p-8 sm:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 animate-fade-up" style={{animationDelay: '0.3s'}}>
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="animate-slide-left" style={{animationDelay: '0.4s'}}>
                <label htmlFor="name" className="block text-sm font-medium text-rose-900/80 dark:text-rose-100/90 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border-2 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:shadow-lg hover:scale-105"
                  placeholder="ABC"
                />
              </div>

              <div className="animate-slide-right" style={{animationDelay: '0.4s'}}>
                <label htmlFor="email" className="block text-sm font-medium text-rose-900/80 dark:text-rose-100/90 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-800/70 border-2 border-rose-200 dark:border-rose-800/30 text-rose-900 dark:text-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all duration-300 hover:shadow-lg hover:scale-105 font-light"
                  placeholder="abc@email.com"
                />
              </div>
            </div>

            <div className="animate-fade-up" style={{animationDelay: '0.5s'}}>
              <label htmlFor="message" className="block text-sm font-medium text-rose-900/80 dark:text-rose-100/90 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-800/70 border-2 border-rose-200 dark:border-rose-800/30 text-rose-900 dark:text-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all duration-300 hover:shadow-lg resize-none font-light"
                placeholder=" I’m always open to collaboration or opportunities. Drop me a message and I’ll get back to you as soon as possible."
              ></textarea>
            </div>

            <button
              type="submit"
              className="group w-full py-4 bg-gradient-to-r from-rose-400 via-pink-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 animate-bounce-in"
              style={{animationDelay: '0.6s'}}
            >
              <span>Send Message</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>
        </div>

        <div className="mt-12 text-center animate-fade-up" style={{animationDelay: '0.7s'}}>
          <p className="text-rose-800/70 dark:text-rose-200/70 mb-6 font-light">Or connect with me on social media</p>
          <div className="flex justify-center gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group p-4 glass-light dark:glass rounded-full hover:scale-110 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <Linkedin className="w-6 h-6 text-rose-700 dark:text-rose-300 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="group p-4 glass-light dark:glass rounded-full hover:scale-110 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <Github className="w-6 h-6 text-rose-700 dark:text-rose-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300" />
            </a>
            <a href="mailto:mehak@example.com" className="group p-4 glass-light dark:glass rounded-full hover:scale-110 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <Mail className="w-6 h-6 text-rose-700 dark:text-rose-300 group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors duration-300" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
