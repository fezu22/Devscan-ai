import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function CodeCube({ position, color, code, delay }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    const time = state.clock.elapsedTime + delay
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.2
    meshRef.current.rotation.y = Math.sin(time * 0.2) * 0.3
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.3
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={meshRef} position={position}>
        <mesh>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} emissive={color} emissiveIntensity={0.2} transparent opacity={0.9} />
        </mesh>
        <mesh>
          <boxGeometry args={[1.52, 1.52, 1.52]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
        </mesh>
        <Text position={[0, 0, 0.76]} fontSize={0.15} color="white" anchorX="center" anchorY="middle">
          {code}
        </Text>
        <pointLight position={[0, 0, 2]} intensity={0.5} color={color} distance={5} />
      </group>
    </Float>
  )
}

function ParticleField() {
  const count = 200
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return positions
  }, [])
  
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00d4ff" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function FloatingCodeCubes() {
  const codeSnippets = [
    { code: "{ }", color: "#00d4ff", position: [-3, 1, -2], delay: 0 },
    { code: "</>", color: "#7c3aed", position: [3, -1, -1], delay: 1 },
    { code: "( )", color: "#f472b6", position: [-2, -2, -3], delay: 2 },
    { code: "[ ]", color: "#10b981", position: [2, 2, -2], delay: 3 },
    { code: "fn", color: "#f59e0b", position: [0, 0, -4], delay: 4 },
    { code: "=>", color: "#ef4444", position: [-4, 0, -1], delay: 5 },
    { code: "&&", color: "#8b5cf6", position: [4, 1, -3], delay: 6 },
  ]
  
  return (
    <div className="w-full h-[500px] relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
        <Stars radius={50} depth={50} count={1000} factor={4} saturation={0.5} fade />
        <ParticleField />
        {codeSnippets.map((snippet, index) => (
          <CodeCube key={index} position={snippet.position} color={snippet.color} code={snippet.code} delay={snippet.delay} />
        ))}
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
    </div>
  )
}
