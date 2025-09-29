"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Sphere } from "@react-three/drei"
import { Suspense, useRef, useMemo } from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"

interface SalinityGlobeProps {
  autoRotate?: boolean
  showSalinityData?: boolean
}

function SalinityEarth({ autoRotate = true, showSalinityData = true }: SalinityGlobeProps) {
  const globeRef = useRef<THREE.Group>(null)

  // Base Earth texture
  const baseEarthTexture = useMemo(() => {
    const loader = new THREE.TextureLoader()
    const tex = loader.load("/earth-satellite-view.png")
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [])

  // Create salinity-based transparent overlay (no fake continents)
  const salinityTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 1024
    const ctx = canvas.getContext('2d')!

    // Transparent start
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Very subtle vertical gradient for ocean tinting
    const baseGradient = ctx.createLinearGradient(0, 0, 0, 1024)
    baseGradient.addColorStop(0, 'rgba(0, 26, 46, 0.10)')
    baseGradient.addColorStop(0.5, 'rgba(0, 64, 96, 0.10)')
    baseGradient.addColorStop(1, 'rgba(0, 26, 46, 0.10)')
    ctx.fillStyle = baseGradient
    ctx.fillRect(0, 0, 2048, 1024)

    // Add ocean labels for identification
  ctx.fillStyle = 'rgba(200, 220, 255, 0.35)'
  ctx.font = 'bold 22px Arial'
    ctx.textAlign = 'center'
    
    // Atlantic Ocean
    ctx.fillText('ATLANTIC', 400, 450)
    ctx.fillText('OCEAN', 400, 480)
    
    // Pacific Ocean
    ctx.fillText('PACIFIC', 1200, 450)
    ctx.fillText('OCEAN', 1200, 480)
    
    // Indian Ocean
    ctx.fillText('INDIAN', 1000, 550)
    ctx.fillText('OCEAN', 1000, 580)
    
    // Arctic Ocean
    ctx.fillText('ARCTIC OCEAN', 1024, 50)
    
    // Southern Ocean
    ctx.fillText('SOUTHERN OCEAN', 1024, 950)
    
  // Add smaller font for regional seas (subtle)
  ctx.font = 'bold 14px Arial'
    
    // Mediterranean Sea
    ctx.fillText('Mediterranean', 630, 320)
    
    // Red Sea
    ctx.fillText('Red Sea', 700, 450)
    
    // Arabian Sea
    ctx.fillText('Arabian Sea', 850, 500)
    
    // Bay of Bengal
    ctx.fillText('Bay of Bengal', 1100, 450)
    
    // Caribbean Sea
    ctx.fillText('Caribbean', 320, 500)
    
    // Baltic Sea
    ctx.fillText('Baltic', 600, 180)

  if (showSalinityData) {
      // Add salinity gradient overlays for different ocean regions
      const regions = [
        // Mediterranean (high salinity)
        { x: 600, y: 300, salinity: 38, radius: 100 },
        // Red Sea (very high salinity)
        { x: 680, y: 400, salinity: 41, radius: 70 },
        // Dead Sea region (extremely high salinity)
        { x: 650, y: 350, salinity: 45, radius: 40 },
        // Atlantic mid-latitudes (medium-high)
        { x: 400, y: 400, salinity: 36, radius: 200 },
        // Pacific equatorial (medium)
        { x: 1200, y: 512, salinity: 34, radius: 250 },
        // Arctic Ocean (low salinity due to ice melt)
        { x: 1024, y: 100, salinity: 30, radius: 300 },
        // Baltic Sea (very low salinity)
        { x: 580, y: 200, salinity: 28, radius: 80 },
        // Amazon outflow (low salinity)
        { x: 300, y: 600, salinity: 32, radius: 120 },
        // Indian Ocean (medium-high)
        { x: 1400, y: 600, salinity: 35, radius: 180 },
      ]

      regions.forEach(region => {
        // Normalize salinity (28-45 PSU range)
        const intensity = Math.max(0, Math.min(1, (region.salinity - 28) / 17))
        
        // Create salinity-based color (blue to purple/magenta)
        let r, g, b
        if (intensity < 0.3) {
          // Low salinity: dark blue to blue
          r = Math.floor(intensity * 3.33 * 100)
          g = Math.floor(100 + intensity * 3.33 * 100)
          b = Math.floor(200 + intensity * 3.33 * 55)
        } else if (intensity < 0.7) {
          // Medium salinity: blue to teal
          r = Math.floor(30 + (intensity - 0.3) * 2.5 * 50)
          g = Math.floor(150 + (intensity - 0.3) * 2.5 * 105)
          b = Math.floor(255 - (intensity - 0.3) * 2.5 * 55)
        } else {
          // High salinity: teal to purple/magenta
          r = Math.floor(80 + (intensity - 0.7) * 3.33 * 175)
          g = Math.floor(200 - (intensity - 0.7) * 3.33 * 100)
          b = Math.floor(200 + (intensity - 0.7) * 3.33 * 55)
        }

        // Create radial gradient for salinity zone
        const salinityGradient = ctx.createRadialGradient(
          region.x, region.y, 0,
          region.x, region.y, region.radius
        )
        salinityGradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.8)`)
        salinityGradient.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, 0.5)`)
        salinityGradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.1)`)

        ctx.fillStyle = salinityGradient
        ctx.beginPath()
        ctx.arc(region.x, region.y, region.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Add ocean current patterns that affect salinity
  ctx.strokeStyle = 'rgba(0, 200, 255, 0.35)'
  ctx.lineWidth = 5
  ctx.setLineDash([16, 8])
      
      // Thermohaline circulation
      ctx.beginPath()
      ctx.moveTo(200, 200) // North Atlantic
      ctx.quadraticCurveTo(600, 300, 1000, 600) // To Indian Ocean
      ctx.quadraticCurveTo(1400, 700, 1600, 400) // Pacific
      ctx.stroke()
      
      // Mediterranean outflow
  ctx.strokeStyle = 'rgba(150, 0, 255, 0.4)'
  ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(600, 300)
      ctx.lineTo(400, 350)
      ctx.stroke()
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = THREE.RepeatWrapping
    tex.needsUpdate = true
    return tex
  }, [showSalinityData])

  // Auto rotation
  useFrame((state, delta) => {
    if (globeRef.current && autoRotate) {
      globeRef.current.rotation.y += delta * 0.08
    }
  })

  return (
    <group ref={globeRef}>
      {/* Base Earth */}
      <Sphere args={[1, 128, 128]}>
        <meshStandardMaterial map={baseEarthTexture} roughness={0.92} metalness={0.05} />
      </Sphere>

      {/* Salinity overlay slightly above surface to avoid z-fighting */}
      <Sphere args={[1.0015, 128, 128]}>
        <meshBasicMaterial
          map={salinityTexture}
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Atmosphere Glow - bluish for salinity */}
      <Sphere args={[1.015, 64, 64]}>
        <meshBasicMaterial
          color={0x0088ff}
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Secondary glow effect */}
      <Sphere args={[1.03, 64, 64]}>
        <meshBasicMaterial
          color={0x00aaff}
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}

export function SalinityGlobe({ autoRotate = true, showSalinityData = true }: SalinityGlobeProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <Environment preset="night" />
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.2} color="#0088ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00aaff" />
          <directionalLight position={[5, 5, 5]} intensity={0.4} color="#0066cc" />

          <SalinityEarth 
            autoRotate={autoRotate} 
            showSalinityData={showSalinityData} 
          />

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={1.5}
            maxDistance={5}
            autoRotate={false} // We handle rotation manually
            enableDamping={true}
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}