"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Dithering } from "@paper-design/shaders-react"
import { Waves, MessageCircle, Globe, BarChart3, Microscope, Zap, TrendingUp, Brain } from "lucide-react"

export default function LandingPage() {
  const [email, setEmail] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    document.body.className = "landing-page-body"
    // Simulate loading for smooth entrance
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => {
      document.body.className = ""
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Loading overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 bg-slate-900 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-400 rounded-full animate-spin"></div>
              <div className="absolute inset-2 border-2 border-cyan-500/20 border-t-cyan-300 rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
            </div>
            <p className="text-blue-200 font-medium">Loading Ocean Intelligence</p>
          </div>
        </div>
      )}
      {/* Simplified background particles - optimized for performance */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/15 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-cyan-500/15 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>

      {/* Optimized single dithering layer */}
      <div className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${isLoaded ? 'opacity-60' : 'opacity-0'}`}>
        <Dithering
          style={{ height: "100%", width: "100%" }}
          colorBack="hsl(220, 30%, 8%)"
          colorFront="hsl(200, 100%, 60%)"
          shape="wave"
          type="2x2"
          pxSize={3}
          offsetX={0}
          offsetY={0}
          scale={0.8}
          rotation={0}
          speed={0.05}
        />
      </div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>

      {/* Content overlay with entrance animation */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {/* Optimized header */}
        <header className="p-6 bg-black/20 border-b border-white/10">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center space-x-3 group">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-200">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-white tracking-tight">FloatChat</span>
                <div className="text-xs text-blue-300 font-medium">Ocean Intelligence Platform</div>
              </div>
            </div>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg transition-colors duration-200">
                Launch Dashboard
              </Button>
            </Link>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="text-center max-w-5xl mx-auto">
            {/* Optimized hero section */}
            <div className="mb-12 space-y-8">
              <div className="inline-block animate-fade-in">
                <div className="bg-gradient-to-r from-blue-400/25 to-cyan-400/25 border border-blue-400/30 rounded-full px-6 py-3 mb-8">
                  <span className="text-blue-200 text-sm font-medium flex items-center gap-3">
                    <div className="p-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    AI-Powered Ocean Analytics Platform
                  </span>
                </div>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-gradient-to-br from-white via-blue-50 to-cyan-100 bg-clip-text leading-tight tracking-tight mb-8">
                <span className="block">Explore</span>
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text">Ocean Data</span>
                <span className="block">with AI</span>
              </h1>

              <div className="max-w-5xl mx-auto">
                <p className="text-2xl md:text-3xl lg:text-4xl text-blue-100/90 font-light leading-relaxed tracking-wide mb-6">
                  Revolutionary 3D visualization meets 
                  <span className="text-transparent bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text font-medium"> conversational AI </span>
                  for real-time ocean intelligence
                </p>
                <p className="text-lg md:text-xl text-blue-200/70 leading-relaxed max-w-3xl mx-auto">
                  Discover patterns, ask questions, and unlock insights from 
                  <span className="text-cyan-300 font-medium">10,000+ Argo floats</span> across the Indian Ocean
                </p>
              </div>
            </div>

            {/* Enhanced CTA section */}
            <div className="mb-16 space-y-10">
              <div className="flex flex-col lg:flex-row gap-8 justify-center items-center max-w-4xl mx-auto">
                <div className="relative w-full lg:flex-1 group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                  <input
                    type="email"
                    placeholder="Enter your email to get early access"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="relative w-full px-10 py-6 rounded-3xl border border-white/30 bg-white/10 backdrop-blur-xl text-white placeholder-blue-200/70 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400/50 transition-all duration-300 text-lg font-medium shadow-2xl"
                  />
                </div>
                <Link href="/dashboard" className="w-full lg:w-auto group">
                  <Button
                    size="lg"
                    className="relative w-full lg:w-auto px-12 py-6 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 text-white hover:from-cyan-400 hover:via-blue-400 hover:to-indigo-500 shadow-2xl shadow-blue-500/40 transition-all duration-500 hover:shadow-cyan-500/60 hover:scale-110 text-lg font-bold tracking-wide overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <span className="relative z-10 flex items-center gap-3">
                      Launch Dashboard
                      <div className="p-1 bg-white/20 rounded-full group-hover:rotate-45 transition-transform duration-300">
                        <span className="text-xl">→</span>
                      </div>
                    </span>
                  </Button>
                </Link>
              </div>

              {/* Simplified trust indicators */}
              <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
                <div className="flex items-center space-x-3 bg-white/15 border border-white/20 rounded-xl px-6 py-3 text-white hover:bg-white/20 transition-colors">
                  <div className="p-2 bg-blue-500/30 rounded-lg">
                    <MessageCircle className="w-5 h-5 text-blue-200" />
                  </div>
                  <span className="font-medium">AI Assistant</span>
                </div>
                
                <div className="flex items-center space-x-3 bg-white/15 border border-white/20 rounded-xl px-6 py-3 text-white hover:bg-white/20 transition-colors">
                  <div className="p-2 bg-teal-500/30 rounded-lg">
                    <Globe className="w-5 h-5 text-teal-200" />
                  </div>
                  <span className="font-medium">3D Visualization</span>
                </div>
                
                <div className="flex items-center space-x-3 bg-white/15 border border-white/20 rounded-xl px-6 py-3 text-white hover:bg-white/20 transition-colors">
                  <div className="p-2 bg-cyan-500/30 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-cyan-200" />
                  </div>
                  <span className="font-medium">Real-time Analytics</span>
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative flex items-center space-x-4 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl px-8 py-4 text-white hover:bg-white/20 transition-all duration-500 hover:scale-110">
                    <div className="p-3 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 rounded-xl group-hover:from-purple-400/40 group-hover:to-indigo-400/40 transition-all duration-300 animate-breathe" style={{animationDelay: '1.5s'}}>
                      <Microscope className="w-6 h-6 text-purple-200 group-hover:text-purple-100" />
                    </div>
                    <span className="font-semibold text-lg">Scientific Data</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced stats section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-20">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur-lg opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative text-center space-y-6 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105 group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent group-hover:from-cyan-500/20 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-2xl group-hover:from-cyan-400/40 group-hover:to-blue-400/40 transition-all duration-300 animate-breathe">
                        <Waves className="w-10 h-10 text-cyan-300 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <div className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text mb-2">10K+</div>
                    <div className="text-blue-100 font-semibold text-lg">Active Floats</div>
                    <div className="text-blue-300/60 text-sm">Monitoring ocean conditions globally</div>
                  </div>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-lg opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative text-center space-y-6 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105 group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent group-hover:from-blue-500/20 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 rounded-2xl group-hover:from-blue-400/40 group-hover:to-indigo-400/40 transition-all duration-300 animate-breathe" style={{animationDelay: '0.5s'}}>
                        <Zap className="w-10 h-10 text-blue-300 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <div className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-br from-blue-300 to-indigo-400 bg-clip-text mb-2">Real-time</div>
                    <div className="text-blue-100 font-semibold text-lg">Data Updates</div>
                    <div className="text-blue-300/60 text-sm">Live oceanographic measurements</div>
                  </div>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-3xl blur-lg opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative text-center space-y-6 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105 group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent group-hover:from-teal-500/20 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-gradient-to-br from-teal-500/30 to-emerald-500/30 rounded-2xl group-hover:from-teal-400/40 group-hover:to-emerald-400/40 transition-all duration-300 animate-breathe" style={{animationDelay: '1s'}}>
                        <TrendingUp className="w-10 h-10 text-teal-300 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <div className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-br from-teal-300 to-emerald-400 bg-clip-text mb-2">AI-Powered</div>
                    <div className="text-blue-100 font-semibold text-lg">Insights</div>
                    <div className="text-blue-300/60 text-sm">Advanced pattern recognition</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced footer with animations */}
        <footer className="mt-20 p-8 backdrop-blur-xl bg-gradient-to-t from-black/20 to-white/5 border-t border-white/10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center space-x-2 mb-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-300 text-sm font-medium">Live Ocean Monitoring</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              </div>
              <p className="text-blue-200/80 text-lg font-medium">
                Powered by advanced oceanographic research and artificial intelligence
              </p>
              <div className="flex justify-center items-center space-x-6 text-blue-300/60 text-sm">
                <span className="hover:text-blue-200 transition-colors cursor-pointer">Research Partners</span>
                <div className="w-1 h-1 bg-blue-400/40 rounded-full"></div>
                <span className="hover:text-blue-200 transition-colors cursor-pointer">Data Sources</span>
                <div className="w-1 h-1 bg-blue-400/40 rounded-full"></div>
                <span className="hover:text-blue-200 transition-colors cursor-pointer">Privacy Policy</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
