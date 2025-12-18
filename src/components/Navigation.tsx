"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, Code, Briefcase, BookOpen, Mail } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  
  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: User },
    { href: "/skills", label: "Skills", icon: Code },
    { href: "/projects", label: "Projects", icon: Briefcase },
    { href: "/journey", label: "Journey", icon: BookOpen },
    { href: "/contact", label: "Contact", icon: Mail },
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass-light dark:glass backdrop-blur-xl border-b border-white/20 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 dark:from-pink-400 dark:via-purple-400 dark:to-indigo-400 hover:scale-105 transition-transform duration-300">
            Mehak
          </Link>
          
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const Icon = link.icon
              const isActive = mounted && pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-gradient-to-r from-rose-400 via-pink-500 to-purple-500 text-white shadow-lg scale-105"
                      : "text-rose-900/80 dark:text-rose-100/90 hover:bg-white/50 dark:hover:bg-white/10 hover:scale-105"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>
          
          <div className="md:hidden flex gap-1 overflow-x-auto">
            {links.map((link) => {
              const Icon = link.icon
              const isActive = mounted && pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-lg"
                      : "text-slate-700 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/10"
                  }`}
                  aria-label={link.label}
                >
                  <Icon className="w-5 h-5" />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}