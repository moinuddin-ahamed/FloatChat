"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense, useState, useRef, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Settings, ExternalLink, ZoomIn, ZoomOut, Clock, Waves, MessageCircle, X } from "lucide-react"
import { Globe } from "./globe"
import { useFloatData } from "@/hooks/use-float-data"
import { ChatInterface } from "./chat-interface"

function GlobeLoadingSpinner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-blue-50/80 backdrop-blur-sm z-30">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-20 h-20 relative">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 border-r-teal-400 rounded-full animate-spin"></div>
            {/* Inner globe wireframe */}
            <div className="absolute inset-2 border-2 border-blue-300 rounded-full">
              {/* Horizontal lines */}
              <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-blue-300 rounded-full"></div>
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-blue-400 rounded-full"></div>
              <div className="absolute top-3/4 left-0 right-0 h-0.5 bg-blue-300 rounded-full"></div>
              {/* Vertical line */}
              <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-blue-300 rounded-full transform -translate-x-1/2"></div>
            </div>
            {/* Center pulse */}
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-600 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
          </div>
        </div>
        <p className="text-sm text-slate-600 font-medium">Loading Ocean Data</p>
      </div>
    </div>
  )
}

export function OceanGlobe() {
  const [timeRange, setTimeRange] = useState([7]) // days from now, default 7 days
  const [dataMode, setDataMode] = useState("all") // all, real-time, delayed-mode
  const [floatType, setFloatType] = useState("all") // all, core, bgc
  const [showTrajectories, setShowTrajectories] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [showChat, setShowChat] = useState(false)
  const [visualizationMode, setVisualizationMode] = useState("points") // points, heatmap, both
  const [selectedMetric, setSelectedMetric] = useState("temperature") // temperature, salinity, oxygen
  const [animationSpeed, setAnimationSpeed] = useState([1])
  const [showDataStream, setShowDataStream] = useState(true)
  const [globeRotation, setGlobeRotation] = useState(true)
  const [hoveredFloat, setHoveredFloat] = useState<any>(null)
  const [selectedFloat, setSelectedFloat] = useState<any>(null)
  const [zoomLevel, setZoomLevel] = useState(5)
  const [currentTime, setCurrentTime] = useState(new Date())
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const controlsRef = useRef<any>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false)

  const { floats, loading, error, lastUpdated } = useFloatData(timeRange[0])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const timeRangeOptions = [
    { value: 1, label: "1 day" },
    { value: 3, label: "3 days" },
    { value: 7, label: "1 week" },
    { value: 14, label: "2 weeks" },
    { value: 30, label: "1 month" },
  ]

  const getTimeRangeLabel = (days: number) => {
    const option = timeRangeOptions.find((opt) => opt.value === days)
    return option ? option.label : `${days}d`
  }

  const handleZoomIn = () => {
    setZoomLevel((prevZoomLevel) => prevZoomLevel + 1)
  }

  const handleZoomOut = () => {
    setZoomLevel((prevZoomLevel) => Math.max(prevZoomLevel - 1, 2))
  }

  const filteredFloats = useMemo(() => {
    if (!floats || !Array.isArray(floats)) return []

    return floats.filter((float) => {
      if (!float || typeof float !== "object") return false
      if (!float.properties || typeof float.properties !== "object") return false
      if (!float.geometry || typeof float.geometry !== "object") return false
      if (!float.geometry.coordinates || !Array.isArray(float.geometry.coordinates)) return false

      // Filter by data mode
      if (dataMode !== "all" && float.properties.data_mode !== dataMode) return false

      // Filter by float type
      if (floatType !== "all") {
        const isBGC = float.properties.platform_type?.includes("BGC")
        if (floatType === "bgc" && !isBGC) return false
        if (floatType === "core" && isBGC) return false
      }

      return true
    })
  }, [floats, dataMode, floatType])

  const formatISTTime = (timestamp: number | string) => {
    const date = new Date(timestamp)
    // Add 5 hours 30 minutes for IST
    const istDate = new Date(date.getTime() + 5.5 * 60 * 60 * 1000)
    return istDate
      .toISOString()
      .replace("T", " ")
      .replace(/\.\d{3}Z$/, " IST")
  }

  const handleFloatQuery = (query: string) => {
    // Handle chat queries - could trigger map updates, filters, etc.
    console.log("[v0] Float query received:", query)
  }

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-blue-50 to-blue-100 overflow-hidden">
      {loading && <GlobeLoadingSpinner />}

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-white/90 backdrop-blur-md border-b border-blue-200/50">
        <div className="flex items-center justify-between px-3 md:px-6 py-3 md:py-4">
          <div className="flex-1 flex items-center justify-center gap-2 md:gap-3">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-blue-500 to-teal-600 rounded-lg flex items-center justify-center">
              <Waves className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
            <div className="text-center">
              <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                FloatChat
              </h1>
              <p className="text-xs text-slate-600 hidden sm:block">AI-powered ocean data discovery</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomIn}
              className="hover:bg-blue-100 p-2 rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomOut}
              className="hover:bg-blue-100 p-2 rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>

            <Button
              variant={showChat ? "default" : "ghost"}
              size="sm"
              onClick={() => setShowChat(!showChat)}
              className={`p-2 rounded-lg transition-colors ${showChat ? "bg-blue-600 hover:bg-blue-700 text-white" : "hover:bg-blue-100"}`}
              title="Toggle Chat"
            >
              <MessageCircle className="w-4 h-4" />
            </Button>

            <Button
              variant={showControls ? "default" : "ghost"}
              size="sm"
              onClick={() => (isMobile ? setMobileControlsOpen(!mobileControlsOpen) : setShowControls(!showControls))}
              className={`p-2 rounded-lg transition-colors ${showControls ? "bg-blue-600 hover:bg-blue-700 text-white" : "hover:bg-blue-100"}`}
              title="Toggle Controls"
            >
              {isMobile ? (
                <Settings className="w-4 h-4" />
              ) : showControls ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Chat Interface - Only shows when showChat is true */}
      {showChat && (
        <div className="absolute left-6 top-24 bottom-6 w-80 z-10">
          <div className="relative h-full">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowChat(false)}
              className="absolute top-2 right-2 z-20 bg-white/80 hover:bg-white rounded-full p-1 shadow-sm"
              title="Close Chat"
            >
              <X className="w-4 h-4" />
            </Button>
            <ChatInterface onFloatQuery={handleFloatQuery} />
          </div>
        </div>
      )}

      {/* 3D Globe - Properly centered without chat offset when chat is hidden */}
      <div className={`absolute inset-0 mt-16 transition-all duration-300 ${showChat ? "ml-80 pl-6" : ""}`}>
        <Canvas ref={canvasRef} camera={{ position: [0, 0, zoomLevel], fov: 45 }} className="w-full h-full">
          <Suspense fallback={null}>
            <Environment preset="night" />
            <ambientLight intensity={0.8} />
            <pointLight position={[10, 10, 10]} intensity={1.2} />
            <pointLight position={[-10, -10, -10]} intensity={0.6} />

            <Globe
              earthquakes={filteredFloats || []} // Reusing earthquake prop for floats
              densityMode={showTrajectories}
              reducedMotion={reducedMotion}
              onHover={setHoveredFloat}
              selectedEvent={selectedFloat}
              onSelect={setSelectedFloat}
              timeRange={timeRange[0]}
            />

            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={10}
              autoRotate={!reducedMotion}
              autoRotateSpeed={0.3}
              enableDamping={true}
              dampingFactor={0.05}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Controls Panel */}
      {((isMobile && mobileControlsOpen) || (!isMobile && showControls)) && (
        <Card
          className={`absolute ${
            isMobile
              ? "bottom-0 left-0 right-0 rounded-t-lg rounded-b-none max-h-[60vh] overflow-y-auto"
              : showChat
                ? "right-6 top-24 w-80"
                : "left-6 top-24 w-80"
          } bg-white/90 backdrop-blur-md border-blue-200/50 shadow-xl`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg text-slate-800">
              <Settings className="w-4 h-4 md:w-5 md:h-5" />
              Ocean Data Controls
              {isMobile && (
                <Button variant="ghost" size="sm" onClick={() => setMobileControlsOpen(false)} className="ml-auto p-1">
                  <EyeOff className="w-4 h-4" />
                </Button>
              )}
            </CardTitle>
            {lastUpdated && <p className="text-xs text-slate-600">Last updated: {formatISTTime(lastUpdated)}</p>}
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Clock className="w-3 h-3" />
              <span>Current IST: {formatISTTime(currentTime.getTime())}</span>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 md:space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-700">Time Range</label>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  {getTimeRangeLabel(timeRange?.[0] || 7)}
                </Badge>
              </div>
              <Slider
                value={[timeRangeOptions.findIndex((opt) => opt.value === timeRange[0])]}
                onValueChange={(value) => {
                  const selectedOption = timeRangeOptions[value[0]]
                  if (selectedOption) {
                    setTimeRange([selectedOption.value])
                  }
                }}
                max={timeRangeOptions.length - 1}
                min={0}
                step={1}
                className="w-full"
              />
            </div>

            <Separator className="bg-blue-200" />

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Data Mode</label>
              <div className="flex gap-2">
                {[
                  { key: "all", label: "All" },
                  { key: "real-time", label: "Real-time" },
                  { key: "delayed-mode", label: "Delayed" },
                ].map((mode) => (
                  <button
                    key={mode.key}
                    onClick={() => setDataMode(mode.key)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-all duration-200 ${
                      dataMode === mode.key
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                    }`}
                    style={{
                      backgroundColor: dataMode === mode.key ? "#2563eb" : "#ffffff",
                      color: dataMode === mode.key ? "#ffffff" : "#374151",
                      borderColor: dataMode === mode.key ? "#2563eb" : "#d1d5db",
                    }}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <Separator className="bg-blue-200" />

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Float Type</label>
              <div className="flex gap-2">
                {[
                  { key: "all", label: "All" },
                  { key: "core", label: "Core" },
                  { key: "bgc", label: "BGC" },
                ].map((type) => (
                  <button
                    key={type.key}
                    onClick={() => setFloatType(type.key)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-all duration-200 ${
                      floatType === type.key
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                    }`}
                    style={{
                      backgroundColor: floatType === type.key ? "#2563eb" : "#ffffff",
                      color: floatType === type.key ? "#ffffff" : "#374151",
                      borderColor: floatType === type.key ? "#2563eb" : "#d1d5db",
                    }}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <Separator className="bg-blue-200" />

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">Show Trajectories</label>
              <Switch checked={showTrajectories} onCheckedChange={setShowTrajectories} />
            </div>

            <div className="pt-2 text-xs text-slate-600">
              <p>Showing {filteredFloats?.length || 0} active floats</p>
              {loading && <p className="text-blue-600">Loading new data...</p>}
              {error && <p className="text-red-600">Error loading data</p>}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Float Details Panel */}
      {(hoveredFloat || selectedFloat) && (hoveredFloat?.properties || selectedFloat?.properties) && (
        <Card
          className={`absolute ${isMobile ? "bottom-20 right-2 left-2" : "top-24 right-6 w-80"} bg-white/95 backdrop-blur-md border-blue-200/50 shadow-xl`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm md:text-base flex items-center justify-between text-slate-800">
              <span className="break-words overflow-wrap-anywhere pr-2 leading-tight">
                Float {(selectedFloat || hoveredFloat).properties.wmo_id || "Unknown ID"}
              </span>
              {selectedFloat && (
                <Badge variant="outline" className="border-blue-500 text-blue-600 flex-shrink-0 ml-2">
                  Selected
                </Badge>
              )}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-slate-600">Type:</span>
                <Badge
                  variant={
                    (selectedFloat || hoveredFloat).properties.platform_type?.includes("BGC") ? "default" : "secondary"
                  }
                  className={`text-xs ${
                    (selectedFloat || hoveredFloat).properties.platform_type?.includes("BGC")
                      ? "bg-teal-500 hover:bg-teal-600"
                      : ""
                  }`}
                >
                  {(selectedFloat || hoveredFloat).properties.platform_type || "N/A"}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-600">Status:</span>
                <span className="font-medium text-slate-800">
                  {(selectedFloat || hoveredFloat).properties.status || "N/A"}
                </span>
              </div>
            </div>

            <div className="text-sm">
              <span className="text-slate-600">Data Mode:</span>
              <span className="ml-2 font-medium text-slate-800">
                {(selectedFloat || hoveredFloat).properties.data_mode || "N/A"}
              </span>
            </div>

            <div className="text-sm">
              <span className="text-slate-600">Last Location:</span>
              <span className="ml-2 font-medium text-slate-800 text-xs md:text-sm break-words">
                {(selectedFloat || hoveredFloat).properties.last_location_date
                  ? formatISTTime((selectedFloat || hoveredFloat).properties.last_location_date)
                  : "N/A"}
              </span>
            </div>

            <div className="flex gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent hover:bg-blue-50 border-blue-300 text-xs md:text-sm transition-colors"
                onClick={() => {
                  const float = selectedFloat || hoveredFloat
                  if (float?.properties?.wmo_id) {
                    const detailUrl = `https://www.ocean-ops.org/board/wa/Platform?ref=${float.properties.wmo_id}`
                    window.open(detailUrl, "_blank")
                  }
                }}
              >
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                View Details
              </Button>

              {selectedFloat && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedFloat(null)}
                  className="hover:bg-blue-100 text-xs md:text-sm transition-colors"
                >
                  Clear
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-white/80 backdrop-blur-md border-t border-blue-200/50 px-3 md:px-6 py-2">
        <div
          className={`flex ${isMobile ? "flex-row justify-between items-center gap-2" : "flex-col items-center gap-1"} text-xs text-slate-600`}
        >
          <div className="flex items-center gap-4">
            <span>
              Data source:{" "}
              <a
                href="https://argo.ucsd.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Argo Global Data Assembly Centre
              </a>
            </span>
          </div>
          <div>
            Powered by{" "}
            <a
              href="https://incois.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              INCOIS
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
