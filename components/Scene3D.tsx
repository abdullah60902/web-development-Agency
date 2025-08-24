"use client"

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Torus } from '@react-three/drei'

export default function Scene3D() {
  return (
    <div className="w-full h-96">
      <Canvas>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
        <Torus args={[2, 0.5, 32, 100]}>
            <meshStandardMaterial color="hsl(var(--primary))" wireframe />
        </Torus>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={4} />
      </Canvas>
    </div>
  )
}
