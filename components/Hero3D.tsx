'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { motion, AnimatePresence } from 'motion/react'
import type { Group } from 'three'
import { MathUtils } from 'three'

const RADIUS = 0.3
const LENGTH = 1.5
const OFFSET = 0.6
const START_X = 2.5
const FINAL_X = 1.5

function easeOutElastic(x: number) {
  const c4 = (2 * Math.PI) / 3
  if (x <= 0) return 0
  if (x >= 1) return 1
  return Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1
}

function Arm({
  position,
  rotationZ,
  color,
}: {
  position: [number, number, number]
  rotationZ: number
  color: string
}) {
  return (
    <mesh position={position} rotation={[0, 0, rotationZ]}>
      <capsuleGeometry args={[RADIUS, LENGTH, 32, 32]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.1}
        transmission={0.5}
        thickness={1}
      />
    </mesh>
  )
}

function Emblem({ onPassed }: { onPassed: () => void }) {
  const root = useRef<Group>(null)
  const left = useRef<Group>(null)
  const right = useRef<Group>(null)
  const start = useRef<number | null>(null)
  const passed = useRef(false)
  const { size } = useThree()
  const isMobile = size.width < 768

  const DURATION = 2.4
  const ZOOM_DURATION = 1.8

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (start.current === null) start.current = t
    const elapsed = t - start.current
    const shapeP = Math.min(elapsed / DURATION, 1)
    const shapeEase = easeOutElastic(shapeP)
    const zoomP = Math.max(0, Math.min((elapsed - DURATION) / ZOOM_DURATION, 1))

    if (left.current) {
      left.current.position.x = MathUtils.lerp(-START_X, -FINAL_X, shapeEase)
      left.current.rotation.y = (1 - shapeP) * 3.2 + Math.sin(t * 0.6) * 0.04 * shapeP
      left.current.rotation.z = (1 - shapeEase) * -0.5
    }
    if (right.current) {
      right.current.position.x = MathUtils.lerp(START_X, FINAL_X, shapeEase)
      right.current.rotation.y = (1 - shapeP) * -3.2 + Math.sin(t * 0.6 + 1) * 0.04 * shapeP
      right.current.rotation.z = (1 - shapeEase) * 0.5
    }

    const capsuleScale = MathUtils.lerp(0.2, 1, shapeEase)
    root.current?.traverse((child) => {
      if (child.type === 'Mesh') child.scale.y = capsuleScale
    })
    const startZ = isMobile ? 7.5 : 6
    const endZ = isMobile ? -2.2 : -3
    state.camera.position.z = MathUtils.lerp(startZ, endZ, zoomP)
    if (zoomP >= 1 && !passed.current) {
      passed.current = true
      onPassed()
    }

    // Mouse parallax + gentle float once mostly settled.
    if (root.current) {
      const settle = Math.max(0, (shapeP - 0.7) / 0.3)
      const targetY = state.pointer.x * 0.35 * settle
      const targetX = -state.pointer.y * 0.25 * settle
      root.current.rotation.y = MathUtils.lerp(root.current.rotation.y, targetY, 0.06)
      root.current.rotation.x = MathUtils.lerp(root.current.rotation.x, targetX, 0.06)
      root.current.position.y = Math.sin(t * 0.9) * 0.08 * settle
    }
  })

  return (
    <group ref={root} scale={isMobile ? 0.6 : 1}>
      {/* Left bracket "<" — vertex on the left, arms open right */}
      <group ref={left}>
        {/* upper arm: red, points up-right */}
        <Arm position={[0, OFFSET, 0]} rotationZ={-Math.PI / 4} color="#EA4335" />
        {/* lower arm: blue, points down-right */}
        <Arm position={[0, -OFFSET, 0]} rotationZ={Math.PI / 4} color="#4285F4" />
      </group>

      {/* Right bracket ">" — vertex on the right, arms open left */}
      <group ref={right}>
        {/* upper arm: green, points up-left */}
        <Arm position={[0, OFFSET, 0]} rotationZ={Math.PI / 4} color="#34A853" />
        {/* lower arm: yellow, points down-left */}
        <Arm position={[0, -OFFSET, 0]} rotationZ={-Math.PI / 4} color="#FBBC04" />
      </group>
    </group>
  )
}

function Scene({ onPassed }: { onPassed: () => void }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 6, 5]} intensity={2.2} castShadow color="#ffffff" />
      <directionalLight position={[-6, 2, 3]} intensity={1.1} color="#8ab4f8" />
      <pointLight position={[0, -3, 4]} intensity={1.4} color="#fbbc04" />
      <Emblem onPassed={onPassed} />

    </>
  )
}

export default function Hero3D({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true)

  const finish = () => {
    setVisible(false)
    onDone()
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const timer = setTimeout(finish, 6500)
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[60] bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 gdg-grid opacity-40" aria-hidden="true" />
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.5], fov: 42 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <Suspense fallback={null}>
              <Scene onPassed={finish} />
            </Suspense>
          </Canvas>

          {/* Overlay UI */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[16%] flex flex-col items-center gap-3 px-6 text-center">
            <motion.h1
              className="font-mono text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.8 }}
            >
              GDG VITM
            </motion.h1>
            <motion.p
              className="text-xs font-medium uppercase tracking-[0.4em] text-muted-foreground sm:text-sm"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.8 }}
            >
              Core Recruitment 2026–27
            </motion.p>
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  )
}
