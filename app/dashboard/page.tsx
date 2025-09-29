"use client"

import { useState, useEffect } from "react"
import { OceanGlobe } from "@/components/ocean-globe"
import { ChatInterface } from "@/components/chat-interface"
import { TemperatureGlobe } from "@/components/temperature-globe"
import { SalinityGlobe } from "@/components/salinity-globe"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Waves, 
  MessageCircle, 
  Globe, 
  BarChart3, 
  Microscope,
  Settings,
  Search,
  Bell,
  User,
  Menu,
  X,
  TrendingUp,
  Activity,
  Thermometer,
  Navigation,
  Zap,
  Database,
  AlertCircle,
  Download,
  Plus,
  Filter,
  MoreHorizontal,
  Calendar,
  Target,
  Users,
  FileText,
  Mail,
  Phone
} from "lucide-react"

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")
  const [isDataStreaming, setIsDataStreaming] = useState(true)
  const [selectedRegion, setSelectedRegion] = useState("indian-ocean")
  const [liveMetrics, setLiveMetrics] = useState({
    activeFloats: 10247,
    dataPoints: 847000,
    avgTemperature: 24.7,
    aiInsights: 127
  })

  // Simulate real-time data updates
  useEffect(() => {
    if (!isDataStreaming) return

    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        activeFloats: prev.activeFloats + Math.floor(Math.random() * 3) - 1,
        dataPoints: prev.dataPoints + Math.floor(Math.random() * 1000) + 500,
        avgTemperature: prev.avgTemperature + (Math.random() - 0.5) * 0.1,
        aiInsights: prev.aiInsights + Math.floor(Math.random() * 2)
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [isDataStreaming])

  return (
    <div className="flex h-screen bg-[#0b1220] bg-gradient-to-b from-[#0b1220] via-[#0d1528] to-[#0b1220] text-slate-200">
      {/* Modern CRM Sidebar */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-16'} bg-[#0d1729]/80 backdrop-blur-xl border-r border-cyan-900/30 shadow-2xl transition-all duration-300 flex flex-col`}>
        {/* Modern Pro Branding */}
        <div className="p-6 border-b border-cyan-900/30">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Waves className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="text-2xl font-bold text-white font-display tracking-tight">FloatChat</h1>
                <p className="text-slate-400 text-sm font-medium">Argo AI Assistant</p>
              </div>
            )}
          </div>
        </div>

        {sidebarOpen && (
          <div className="px-6 mb-6 mt-8">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">MAIN MENU</p>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'overview', icon: BarChart3, label: 'Dashboard' },
            { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
            { id: 'data', icon: Database, label: 'Data Pipeline' },
            { id: 'globe', icon: Globe, label: 'Globe View' },
            { id: 'heatmap', icon: Thermometer, label: 'Heat Maps' },
            { id: 'chat', icon: MessageCircle, label: 'AI Assistant' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left font-medium ${
                activeTab === item.id 
                  ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/20 shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {sidebarOpen && (
          <>
            <div className="px-6 mb-4 mt-8">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">TOOLS & INSIGHTS</p>
            </div>

            <nav className="px-4 space-y-2 mb-8">
              {[
                { id: 'alerts', icon: Bell, label: 'Reports' },
                { id: 'research', icon: Microscope, label: 'Research' },
                { id: 'messages', icon: MessageCircle, label: 'Messages' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left text-slate-300 hover:bg-slate-800/40 hover:text-white font-medium"
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </>
        )}

        
        {/* User Profile */}
        <div className="p-4 border-t border-cyan-900/30 bg-gradient-to-r from-white/0 to-white/0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 via-teal-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <User className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && (
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-200">Alex Rivera</p>
                <p className="text-xs text-slate-400">Senior Researcher</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Modern Header */}
        <header className="bg-[#0d1729]/70 backdrop-blur-xl border-b border-cyan-900/30 shadow-lg px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-slate-400 hover:text-cyan-400 hover:bg-slate-800/40 rounded-xl transition-all"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              
              {/* Dashboard Branding */}
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-slate-100 font-display">System Overview</h1>
                <p className="text-slate-400 text-sm font-medium">Welcome back! Your system status at a glance</p>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search systems..."
                  className="pl-10 pr-4 py-2 bg-[#0b1220]/80 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-500 w-64 font-medium shadow-sm"
                />
              </div>
              
              {/* Notifications */}
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-cyan-400 hover:bg-slate-800/40 rounded-xl relative transition-all">
                <Bell className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full shadow-sm"></div>
              </Button>
              
              {/* Add Data */}
              <Button className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-cyan-500/20 transition-all duration-200">
                <Plus className="w-4 h-4 mr-2" />
                Add Data
              </Button>
            </div>
          </div>
        </header>

  {/* Dashboard Content */}
  <div className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-8">
              {/* Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#0d1729] rounded-2xl p-6 border border-slate-800 shadow-lg hover:shadow-cyan-500/10 transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-slate-400 text-sm font-semibold">Total Data Points</div>
                    <Waves className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="text-4xl font-bold text-slate-100 mb-2">
                    {(liveMetrics.activeFloats / 1000).toFixed(1)}K
                  </div>
                  <div className="text-sm text-cyan-400 font-medium">+12% growth</div>
                </div>

                <div className="bg-[#0d1729] rounded-2xl p-6 border border-slate-800 shadow-lg hover:shadow-cyan-500/10 transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-slate-400 text-sm font-semibold">Active Sensors</div>
                    <Activity className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="text-4xl font-bold text-slate-100 mb-2">
                    {Math.floor(liveMetrics.activeFloats * 0.87)}
                  </div>
                  <div className="text-sm text-emerald-400 font-medium">+8% growth</div>
                </div>

                <div className="bg-[#0d1729] rounded-2xl p-6 border border-slate-800 shadow-lg hover:shadow-cyan-500/10 transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-slate-400 text-sm font-semibold">Data Volume</div>
                    <Thermometer className="w-6 h-6 text-sky-400" />
                  </div>
                  <div className="text-4xl font-bold text-slate-100 mb-2">
                    {(liveMetrics.dataPoints / 100000).toFixed(1)}M
                  </div>
                  <div className="text-sm text-sky-400 font-medium">+23% growth</div>
                </div>

                <div className="bg-[#0d1729] rounded-2xl p-6 border border-slate-800 shadow-lg hover:shadow-cyan-500/10 transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-slate-400 text-sm font-semibold">AI Insights</div>
                    <Microscope className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="text-4xl font-bold text-slate-100 mb-2">
                    {liveMetrics.aiInsights}
                  </div>
                  <div className="text-sm text-cyan-400 font-medium">+5% growth</div>
                </div>
              </div>

              {/* Main Content Area - Modern Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Data - Left Panel */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-[#0d1729] rounded-2xl p-6 border border-slate-800 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-xl font-semibold text-slate-100">Recent Activity</h3>
                        <div className="flex items-center space-x-1">
                          <Waves className="w-4 h-4 text-cyan-400" />
                          <span className="text-cyan-400 text-xs font-medium">Live</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button className="flex items-center space-x-2 text-slate-400 hover:text-cyan-400 transition-colors font-medium">
                          <Filter className="w-4 h-4" />
                          <span className="text-sm">Filter</span>
                        </button>
                        <button className="flex items-center space-x-2 text-slate-400 hover:text-cyan-400 transition-colors font-medium">
                          <Download className="w-4 h-4" />
                          <span className="text-sm">Export</span>
                        </button>
                      </div>
                    </div>
                    
                    {/* Activity Entries */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors cursor-pointer border border-slate-700">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700">
                            <span className="text-cyan-400 font-bold text-sm">BG</span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-100">Bay of Bengal Station</p>
                            <p className="text-slate-400 text-sm font-medium">Station ID: BG-4567 • +91 (555) 123-4567</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-emerald-400">{liveMetrics.avgTemperature.toFixed(1)}°C</p>
                          <span className="inline-block px-3 py-1 bg-emerald-600/20 text-emerald-300 text-xs rounded-full font-semibold border border-emerald-500/30">Active</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors cursor-pointer border border-slate-700">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700">
                            <span className="text-fuchsia-400 font-bold text-sm">AS</span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-100">Arabian Sea Monitor</p>
                            <p className="text-slate-400 text-sm font-medium">Station ID: AS-9821 • +91 (555) 987-6543</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-amber-400">28.2°C</p>
                          <span className="inline-block px-3 py-1 bg-amber-600/20 text-amber-300 text-xs rounded-full font-semibold border border-amber-500/30">Maintenance</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors cursor-pointer border border-slate-700">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700">
                            <span className="text-emerald-400 font-bold text-sm">IO</span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-100">Indian Ocean Central</p>
                            <p className="text-slate-400 text-sm font-medium">Station ID: IO-5543 • Autonomous Deployment</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-emerald-400">26.8°C</p>
                          <span className="inline-block px-3 py-1 bg-emerald-600/20 text-emerald-300 text-xs rounded-full font-semibold border border-emerald-500/30">Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Analytics Target - Right Panel */}
                <div className="bg-[#0d1729] rounded-2xl p-6 border border-slate-800 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-semibold text-slate-100">Analytics</h3>
                      <TrendingUp className="w-6 h-6 text-cyan-400" />
                    </div>
                  </div>
                  
                  {/* Monthly Analysis */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-slate-400 font-medium">Monthly Coverage</span>
                      <span className="text-2xl font-bold text-cyan-300">85%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
                      <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full shadow-sm" style={{width: '85%'}}></div>
                    </div>
                    <p className="text-sm text-slate-400 font-medium">68% coverage achieved</p>
                  </div>
                  
                  {/* Quarterly Analysis */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-slate-400 font-medium">Quarterly Insights</span>
                      <span className="text-2xl font-bold text-emerald-300">$245K</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
                      <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-3 rounded-full shadow-sm" style={{width: '45%'}}></div>
                    </div>
                    <p className="text-sm text-slate-400 font-medium">45% of quarterly goal</p>
                  </div>
                  
                  {/* AI Analysis Summary */}
                  <div className="mt-8 p-5 bg-slate-800/60 rounded-2xl border border-slate-700">
                    <div className="flex items-center space-x-2 mb-3">
                      <Microscope className="w-6 h-6 text-cyan-400" />
                      <span className="text-slate-100 font-semibold text-base">AI Intelligence</span>
                    </div>
                    <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                      Advanced models identified 3 new patterns and predicted seasonal changes with 94% accuracy.
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Generated 2 hours ago</span>
                      <span className="text-cyan-400 text-sm font-medium hover:text-cyan-300 cursor-pointer">View Details →</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Attribution */}
              <div className="flex items-center justify-center">
                <div className="bg-[#0d1729] rounded-2xl px-8 py-4 border border-slate-800 shadow-lg">
                  <p className="text-slate-400 text-sm font-medium">
                    Built by Team Hydra <span className="text-rose-400"></span> for <span className="text-cyan-400 font-semibold">FloatChat AI</span>
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Enhanced Globe Tab */}
            <TabsContent value="globe" className="space-y-8">
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                {/* Main Globe View */}
                <div className="xl:col-span-3">
                  <Card className="border border-slate-800 bg-[#0d1729] shadow-2xl">
                    <CardHeader className="pb-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-xl font-semibold text-slate-100">Interactive 3D Globe</CardTitle>
                          <CardDescription className="text-slate-400 font-medium">Real-time data with interactive markers</CardDescription>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-2 bg-emerald-900/30 px-3 py-1 rounded-full border border-emerald-700/40">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                            <span className="text-xs text-emerald-300 font-medium">Live Data</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="h-[700px] relative bg-[#0b1220] rounded-2xl overflow-hidden">
                        <OceanGlobe />

                        {/* Data Point Legend */}
                        <div className="absolute bottom-6 left-6">
                          <Card className="bg-[#0d1729]/90 backdrop-blur-xl border border-slate-800 shadow-xl">
                            <CardContent className="p-4">
                              <h4 className="font-semibold text-sm text-slate-100 mb-3">Station Status</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-sm"></div>
                                  <span className="text-sm text-slate-300">Active (8,947)</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-3 h-3 bg-amber-400 rounded-full shadow-sm"></div>
                                  <span className="text-sm text-slate-300">Maintenance (1,156)</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-3 h-3 bg-rose-400 rounded-full shadow-sm"></div>
                                  <span className="text-sm text-slate-300">Offline (144)</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Real-time Data Stream */}
                        <div className="absolute top-6 left-6">
                          <Card className="bg-[#0d1729]/90 backdrop-blur-xl border border-slate-800 shadow-xl">
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-cyan-600/20 border border-cyan-500/30 rounded-xl">
                                  <Zap className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                  <p className="font-semibold text-sm text-slate-100">Live Data Stream</p>
                                  <p className="text-xs text-slate-400">247 stations updated in last hour</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Side Panel */}
                <div className="space-y-6">
                  {/* Selected Station Info */}
                  <Card className="border border-slate-800 bg-[#0d1729] shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-slate-100">Station Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-5 bg-slate-800/60 rounded-2xl border border-slate-700">
                        <p className="text-sm text-slate-300 mb-3">Select a station to view details</p>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-xs text-slate-400">ID:</span>
                            <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded border border-slate-700 text-slate-200">ARG-2902747</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-slate-400">Temperature:</span>
                            <span className="text-xs font-semibold text-rose-300 bg-rose-500/10 px-2 py-1 rounded border border-rose-500/20">24.7°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-slate-400">Salinity:</span>
                            <span className="text-xs font-semibold text-sky-300 bg-sky-500/10 px-2 py-1 rounded border border-sky-500/20">35.8 PSU</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-slate-400">Last Update:</span>
                            <span className="text-xs font-medium text-emerald-300">2 hours ago</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Stats */}
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-lg">Region Statistics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg">
                        <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">Indian Ocean</p>
                        <p className="text-xs text-emerald-600 dark:text-emerald-300">4,247 active floats</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
                        <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">Arabian Sea</p>
                        <p className="text-xs text-blue-600 dark:text-blue-300">2,156 active floats</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-lg">
                        <p className="text-sm font-semibold text-cyan-800 dark:text-cyan-200">Bay of Bengal</p>
                        <p className="text-xs text-cyan-600 dark:text-cyan-300">2,544 active floats</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* New Heat Map Tab */}
            <TabsContent value="heatmap" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Temperature Heat Map */}
                <Card className="border border-slate-800 bg-[#0d1729] shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg font-semibold flex items-center space-x-2 text-slate-100">
                          <Thermometer className="w-6 h-6 text-rose-400" />
                          <span>Temperature Heat Map</span>
                        </CardTitle>
                        <CardDescription className="text-slate-400">Real-time ocean temperature distribution across the globe</CardDescription>
                      </div>
                      <Badge className="bg-rose-600/20 text-rose-300 border border-rose-500/30">Live</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="h-[500px] bg-[#0b1220] rounded-lg relative overflow-hidden">
                      {/* Interactive 3D Temperature Globe */}
                      <TemperatureGlobe autoRotate={true} showTemperatureData={true} />
                      
                      {/* Temperature Scale Legend */}
                      <div className="absolute bottom-4 right-4 bg-[#0d1729]/90 backdrop-blur-md rounded-lg p-4 shadow-lg border border-slate-800">
                        <p className="text-sm font-semibold text-slate-100 mb-3">Ocean Temperature (°C)</p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                            <span className="text-xs text-slate-300">0-5° Arctic</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                            <span className="text-xs text-slate-300">10-15° Temperate</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                            <span className="text-xs text-slate-300">20-25° Warm</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-rose-500 rounded-full"></div>
                            <span className="text-xs text-slate-300">25-35° Tropical</span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Controls */}
                      <div className="absolute top-4 left-4 bg-[#0d1729]/90 backdrop-blur-md rounded-lg p-3 shadow-lg border border-slate-800">
                        <p className="text-xs font-semibold text-slate-100 mb-2">Controls</p>
                        <div className="text-xs text-slate-400 space-y-1">
                          <p>🖱️ Drag to rotate</p>
                          <p>🔍 Scroll to zoom</p>
                          <p>🌡️ Live temperature data</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Salinity Heat Map */}
                <Card className="border border-slate-800 bg-[#0d1729] shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg font-semibold flex items-center space-x-2 text-slate-100">
                          <Waves className="w-6 h-6 text-sky-400" />
                          <span>Salinity Heat Map</span>
                        </CardTitle>
                        <CardDescription className="text-slate-400">Ocean salinity levels and distribution patterns</CardDescription>
                      </div>
                      <Badge className="bg-cyan-600/20 text-cyan-300 border border-cyan-500/30">Live</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="h-[500px] bg-[#0b1220] rounded-lg relative overflow-hidden">
                      {/* Interactive 3D Salinity Globe */}
                      <SalinityGlobe autoRotate={true} showSalinityData={true} />
                      
                      {/* Salinity Scale Legend */}
                      <div className="absolute bottom-4 right-4 bg-[#0d1729]/90 backdrop-blur-md rounded-lg p-4 shadow-lg border border-slate-800">
                        <p className="text-sm font-semibold text-slate-100 mb-3">Ocean Salinity (PSU)</p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                            <span className="text-xs text-slate-300">28-30 Low</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                            <span className="text-xs text-slate-300">30-34 Normal</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                            <span className="text-xs text-slate-300">34-36 High</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-indigo-500 rounded-full"></div>
                            <span className="text-xs text-slate-300">36-45 Very High</span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Controls */}
                      <div className="absolute top-4 left-4 bg-[#0d1729]/90 backdrop-blur-md rounded-lg p-3 shadow-lg border border-slate-800">
                        <p className="text-xs font-semibold text-slate-100 mb-2">Controls</p>
                        <div className="text-xs text-slate-400 space-y-1">
                          <p>🖱️ Drag to rotate</p>
                          <p>🔍 Scroll to zoom</p>
                          <p>🧂 Live salinity data</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Combined Analysis */}
                <Card className="lg:col-span-2 border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold flex items-center space-x-2">
                      <Activity className="w-6 h-6 text-purple-500" />
                      <span>Multi-Parameter Analysis</span>
                    </CardTitle>
                    <CardDescription>Correlations between temperature, salinity, and ocean dynamics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg">
                        <div className="flex items-center space-x-2 mb-3">
                          <Activity className="w-5 h-5 text-purple-600" />
                          <h4 className="font-semibold text-purple-800 dark:text-purple-200">Anomaly Detection</h4>
                        </div>
                        <p className="text-sm text-purple-600 dark:text-purple-300">3 temperature anomalies detected in the last 24 hours</p>
                        <div className="mt-2 space-y-1">
                          <div className="text-xs text-purple-500 dark:text-purple-400">Bay of Bengal: +2.1°C</div>
                          <div className="text-xs text-purple-500 dark:text-purple-400">Arabian Sea: -1.8°C</div>
                          <div className="text-xs text-purple-500 dark:text-purple-400">Maldives: +1.5°C</div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                        <div className="flex items-center space-x-2 mb-3">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <h4 className="font-semibold text-green-800 dark:text-green-200">Trend Analysis</h4>
                        </div>
                        <p className="text-sm text-green-600 dark:text-green-300">Ocean warming trend: +0.3°C over 6 months</p>
                        <div className="mt-2 space-y-1">
                          <div className="text-xs text-green-500 dark:text-green-400">Surface: +0.45°C</div>
                          <div className="text-xs text-green-500 dark:text-green-400">200m depth: +0.22°C</div>
                          <div className="text-xs text-green-500 dark:text-green-400">1000m depth: +0.08°C</div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
                        <div className="flex items-center space-x-2 mb-3">
                          <Microscope className="w-5 h-5 text-blue-600" />
                          <h4 className="font-semibold text-blue-800 dark:text-blue-200">Data Quality</h4>
                        </div>
                        <p className="text-sm text-blue-600 dark:text-blue-300">96.7% data reliability across all sensors</p>
                        <div className="mt-2 space-y-1">
                          <div className="text-xs text-blue-500 dark:text-blue-400">Temperature: 98.2%</div>
                          <div className="text-xs text-blue-500 dark:text-blue-400">Salinity: 97.1%</div>
                          <div className="text-xs text-blue-500 dark:text-blue-400">Pressure: 94.9%</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Chat Tab */}
            <TabsContent value="chat" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>AI Ocean Assistant</CardTitle>
                  <CardDescription>Ask questions about ocean data, request analysis, or get insights</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-[600px]">
                    <ChatInterface />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Data Tab */}
            <TabsContent value="data" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Float Network Status</CardTitle>
                  <CardDescription>Real-time status and data from Argo float network</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Float Status Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="font-medium text-green-800 dark:text-green-200">Active Floats</span>
                        </div>
                        <p className="text-2xl font-bold text-green-900 dark:text-green-100 mt-2">8,947</p>
                      </div>
                      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="font-medium text-yellow-800 dark:text-yellow-200">Maintenance</span>
                        </div>
                        <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100 mt-2">1,156</p>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="font-medium text-red-800 dark:text-red-200">Offline</span>
                        </div>
                        <p className="text-2xl font-bold text-red-900 dark:text-red-100 mt-2">144</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Advanced Analytics</CardTitle>
                  <CardDescription>Deep insights and predictive analysis of ocean patterns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/10 dark:to-purple-900/10 rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <TrendingUp className="w-12 h-12 text-indigo-500 mx-auto" />
                      <p className="text-slate-500 dark:text-slate-400">Advanced analytics dashboard coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Alerts Tab */}
            <TabsContent value="alerts" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>System Alerts & Notifications</CardTitle>
                  <CardDescription>Important updates and anomaly alerts from the ocean monitoring system</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { type: 'warning', title: 'Temperature Spike Detected', message: 'Unusual temperature increase in sector 7-G', time: '2 minutes ago' },
                    { type: 'info', title: 'New Float Deployed', message: 'Float ID: ARG-2547 successfully deployed', time: '1 hour ago' },
                    { type: 'success', title: 'Data Sync Complete', message: 'All float data synchronized successfully', time: '3 hours ago' },
                  ].map((alert, i) => (
                    <div key={i} className={`p-4 rounded-lg border-l-4 ${
                      alert.type === 'warning' ? 'bg-yellow-50 border-yellow-400 dark:bg-yellow-900/20' :
                      alert.type === 'info' ? 'bg-blue-50 border-blue-400 dark:bg-blue-900/20' :
                      'bg-green-50 border-green-400 dark:bg-green-900/20'
                    }`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-slate-900 dark:text-white">{alert.title}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-300">{alert.message}</p>
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
