"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Sphere } from "@react-three/drei"
import { Suspense, useRef, useMemo } from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"

interface TemperatureGlobeProps {
  autoRotate?: boolean
  showTemperatureData?: boolean
}

function TemperatureEarth({ autoRotate = true, showTemperatureData = true }: TemperatureGlobeProps) {
  // Rotate the entire globe group so all layers stay aligned
  const globeRef = useRef<THREE.Group>(null)

  // Base Earth texture (realistic equirectangular map)
  const baseEarthTexture = useMemo(() => {
    const loader = new THREE.TextureLoader()
    const tex = loader.load("/earth-satellite-view.png")
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [])

  // Create temperature-based ocean texture with continents
  const temperatureTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 1024
    const ctx = canvas.getContext('2d')!

    // Transparent overlay: start with fully transparent
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Create subtle base ocean gradient to tint water areas
    const baseGradient = ctx.createLinearGradient(0, 0, 0, 1024)
    baseGradient.addColorStop(0, 'rgba(0, 40, 80, 0.10)')
    baseGradient.addColorStop(0.2, 'rgba(0, 60, 120, 0.10)')
    baseGradient.addColorStop(0.5, 'rgba(0, 80, 150, 0.10)')
    baseGradient.addColorStop(0.8, 'rgba(0, 110, 180, 0.10)')
    baseGradient.addColorStop(1, 'rgba(0, 40, 80, 0.10)')

    ctx.fillStyle = baseGradient
    ctx.fillRect(0, 0, 2048, 1024)

    // Keep text labels very subtle over base map
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'
    ctx.font = 'bold 22px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('ATLANTIC', 400, 450)
    ctx.fillText('PACIFIC', 1200, 450)
    ctx.fillText('INDIAN', 1000, 550)

    if (showTemperatureData) {
      // Add temperature gradient overlays for different ocean regions
      const regions = [
        // Equatorial Pacific (warm)
        { x: 1024, y: 512, temp: 30, radius: 300 },
        // Gulf Stream (warm)
        { x: 400, y: 300, temp: 25, radius: 150 },
        // Indian Ocean (warm)
        { x: 1400, y: 600, temp: 28, radius: 200 },
        // Arctic Ocean (cold)
        { x: 1024, y: 100, temp: 2, radius: 400 },
        // Antarctic (cold)
        { x: 1024, y: 900, temp: 1, radius: 350 },
        // Mediterranean (warm)
        { x: 600, y: 300, temp: 22, radius: 80 },
        // Red Sea (very warm)
        { x: 680, y: 400, temp: 32, radius: 60 },
      ]

      regions.forEach(region => {
        const intensity = Math.max(0, Math.min(1, region.temp / 35))
        
        // Create temperature-based color
        let r, g, b
        if (intensity < 0.5) {
          // Cold to medium: blue to yellow
          r = Math.floor(intensity * 2 * 255)
          g = Math.floor(intensity * 2 * 255)
          b = Math.floor(255 - intensity * 2 * 128)
        } else {
          // Medium to hot: yellow to red
          r = 255
          g = Math.floor(255 - (intensity - 0.5) * 2 * 255)
          b = 0
        }

        // Create radial gradient for temperature zone
        const tempGradient = ctx.createRadialGradient(
          region.x, region.y, 0,
          region.x, region.y, region.radius
        )
  tempGradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.65)`)
  tempGradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.35)`)
  tempGradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.08)`)

        ctx.fillStyle = tempGradient
        ctx.beginPath()
        ctx.arc(region.x, region.y, region.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Add some temperature flow patterns (currents)
  ctx.strokeStyle = 'rgba(255, 180, 0, 0.28)'
  ctx.lineWidth = 6
  ctx.setLineDash([18, 9])
      
      // Gulf Stream
      ctx.beginPath()
      ctx.moveTo(300, 350)
      ctx.quadraticCurveTo(500, 280, 800, 200)
      ctx.stroke()
      
      // Kuroshio Current
      ctx.beginPath()
      ctx.moveTo(1600, 350)
      ctx.quadraticCurveTo(1700, 250, 1800, 200)
      ctx.stroke()

      // Equatorial Counter Current
      ctx.strokeStyle = 'rgba(255, 120, 40, 0.35)'
      ctx.beginPath()
      ctx.moveTo(200, 512)
      ctx.lineTo(1800, 512)
      ctx.stroke()
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = THREE.RepeatWrapping
    tex.needsUpdate = true
    return tex
  }, [showTemperatureData])

  // Auto rotation
  useFrame((state, delta) => {
    if (globeRef.current && autoRotate) {
      globeRef.current.rotation.y += delta * 0.1
    }
  })

  return (
    <group ref={globeRef}>
      {/* Base Earth */}
      <Sphere args={[1, 128, 128]}>
        <meshStandardMaterial
          map={baseEarthTexture}
          roughness={0.9}
          metalness={0.05}
        />
      </Sphere>

      {/* Temperature overlay on a slightly larger sphere to avoid z-fighting */}
      <Sphere args={[1.0015, 128, 128]}>
        <meshBasicMaterial
          map={temperatureTexture}
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Atmosphere Glow */}
      <Sphere args={[1.015, 64, 64]}>
        <meshBasicMaterial
          color={0xff4400}
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Heat shimmer effect */}
      <Sphere args={[1.03, 64, 64]}>
        <meshBasicMaterial
          color={0xff6600}
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}

export function TemperatureGlobe({ autoRotate = true, showTemperatureData = true }: TemperatureGlobeProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <Environment preset="night" />
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffaa00" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#ff4400" />
          <directionalLight position={[5, 5, 5]} intensity={0.4} color="#ffcc00" />

          <TemperatureEarth 
            autoRotate={autoRotate} 
            showTemperatureData={showTemperatureData} 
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