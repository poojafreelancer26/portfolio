"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float, Environment } from "@react-three/drei"
import { useRef, useMemo, useEffect, useState } from "react"
import type * as THREE from "three"

function useScrollProgress() {
  const [scrollY, setScrollY] = useState(0)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
  
  return scrollY
}

function FloatingShape({ 
  position, 
  scale, 
  color, 
  speed = 1,
  scrollFactor = 0.001 
}: { 
  position: [number, number, number]
  scale: number
  color: string
  speed?: number
  scrollFactor?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scrollY = useScrollProgress()
  const initialY = position[1]
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3
      meshRef.current.rotation.y += 0.008 * speed
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * speed * 0.3) * 0.2
      meshRef.current.position.y = initialY + scrollY * scrollFactor
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial 
          color={color} 
          wireframe 
          transparent 
          opacity={0.5}
        />
      </mesh>
    </Float>
  )
}

function FloatingTorus({ 
  position, 
  scale, 
  color,
  scrollFactor = -0.0008
}: { 
  position: [number, number, number]
  scale: number
  color: string
  scrollFactor?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scrollY = useScrollProgress()
  const initialY = position[1]
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.25
      meshRef.current.position.y = initialY + scrollY * scrollFactor
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <torusGeometry args={[1, 0.35, 16, 48]} />
        <meshStandardMaterial 
          color={color} 
          wireframe 
          transparent 
          opacity={0.4}
        />
      </mesh>
    </Float>
  )
}

function FloatingOctahedron({ 
  position, 
  scale, 
  color,
  scrollFactor = 0.0012
}: { 
  position: [number, number, number]
  scale: number
  color: string
  scrollFactor?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scrollY = useScrollProgress()
  const initialY = position[1]
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.4
      meshRef.current.position.y = initialY + scrollY * scrollFactor
    }
  })

  return (
    <Float speed={2.2} rotationIntensity={0.5} floatIntensity={1.3}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color={color} 
          wireframe 
          transparent 
          opacity={0.45}
        />
      </mesh>
    </Float>
  )
}

function FloatingDodecahedron({ 
  position, 
  scale, 
  color,
  scrollFactor = -0.001
}: { 
  position: [number, number, number]
  scale: number
  color: string
  scrollFactor?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scrollY = useScrollProgress()
  const initialY = position[1]
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      meshRef.current.position.y = initialY + scrollY * scrollFactor
    }
  })

  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.9}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color={color} 
          wireframe 
          transparent 
          opacity={0.35}
        />
      </mesh>
    </Float>
  )
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null)
  const scrollY = useScrollProgress()
  
  const particles = useMemo(() => {
    const positions = new Float32Array(200 * 3)
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 25
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return positions
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.03 + scrollY * 0.0001
      particlesRef.current.rotation.x = scrollY * 0.00005
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={200}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.03} 
        color="#6366f1" 
        transparent 
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function CameraController() {
  const { camera } = useThree()
  const scrollY = useScrollProgress()
  
  useFrame(() => {
    camera.position.y = -scrollY * 0.001
    camera.position.z = 8 + scrollY * 0.0005
  })
  
  return null
}

export function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: "transparent" }}
      >
        <CameraController />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a78bfa" />
        <Environment preset="city" />
        
        {/* Main shapes with different scroll parallax factors */}
        <FloatingShape position={[-5, 2, -3]} scale={1.4} color="#6366f1" speed={0.7} scrollFactor={0.002} />
        <FloatingShape position={[5, -1.5, -4]} scale={1} color="#8b5cf6" speed={1} scrollFactor={-0.001} />
        <FloatingOctahedron position={[4, 3, -2]} scale={0.9} color="#a78bfa" scrollFactor={0.0015} />
        <FloatingOctahedron position={[-4, -2, -3]} scale={0.7} color="#6366f1" scrollFactor={-0.0012} />
        <FloatingTorus position={[0, 4, -5]} scale={0.8} color="#818cf8" scrollFactor={0.001} />
        <FloatingTorus position={[-6, 0, -4]} scale={0.6} color="#c4b5fd" scrollFactor={-0.0008} />
        <FloatingDodecahedron position={[6, 1, -3]} scale={0.7} color="#a78bfa" scrollFactor={0.0018} />
        <FloatingDodecahedron position={[-3, -3, -2]} scale={0.5} color="#818cf8" scrollFactor={-0.0015} />
        
        <Particles />
      </Canvas>
    </div>
  )
}
