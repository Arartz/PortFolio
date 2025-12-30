import { useRef, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial, Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import { easing } from 'maath'

// Geometry & Material helpers
const Geometries = [
    { type: 'Sphere', args: [0.5, 32, 32] },
    { type: 'Torus', args: [0.35, 0.15, 16, 32] },
    { type: 'Icosahedron', args: [0.5, 0] },
    { type: 'Box', args: [1, 1, 1] }
]

const FloatingElement = ({ position, geometryType, materialType, scale = 1, index }: any) => {
    const mesh = useRef<THREE.Mesh>(null)
    const { pointer, viewport } = useThree()

    // Random phase for breathing
    const phase = useRef(Math.random() * 10)

    useFrame((state, delta) => {
        if (!mesh.current) return

        // Breathing
        mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + phase.current) * 0.1
        mesh.current.rotation.x += delta * 0.2
        mesh.current.rotation.y += delta * 0.1

        // Mouse Parallax (subtle)
        const xOffset = (pointer.x * viewport.width) * 0.05
        const yOffset = (pointer.y * viewport.height) * 0.05
        easing.damp3(mesh.current.position, [position[0] + xOffset, mesh.current.position.y + yOffset, position[2]], 0.5, delta)
    })

    const Geometry = geometryType === 'Sphere' ? THREE.SphereGeometry :
        geometryType === 'Torus' ? THREE.TorusGeometry :
            geometryType === 'Icosahedron' ? THREE.IcosahedronGeometry : THREE.BoxGeometry

    return (
        <mesh ref={mesh} position={position} scale={scale}>
            <primitive object={new Geometry(...Geometries.find(g => g.type === geometryType)!.args)} />
            {materialType === 'metal' ? (
                <meshStandardMaterial color="#333" roughness={0.2} metalness={1} />
            ) : (
                <MeshTransmissionMaterial
                    backside samples={4} thickness={0.5} chromaticAberration={0.1}
                    anisotropy={0.1} distortion={0.1} clearcoat={1} ior={1.5}
                />
            )}
        </mesh>
    )
}

// 1. Hero Cluster (The Void)
const HeroCluster = () => {
    const items = useMemo(() => new Array(15).fill(0).map((_, i) => ({
        position: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5],
        geometryType: ['Sphere', 'Torus', 'Icosahedron'][Math.floor(Math.random() * 3)],
        materialType: Math.random() > 0.4 ? 'glass' : 'metal',
        scale: 0.5 + Math.random() * 0.5,
        index: i
    })), [])
    return <group>{items.map((props, i) => <FloatingElement key={i} {...props} />)}</group>
}

// 2. About Cluster (The Structure)
const AboutCluster = () => {
    const ref = useRef<THREE.Group>(null)
    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.y += delta * 0.05
            ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
        }
    })
    return (
        <group ref={ref} position={[0, 0, -20]}>
            {/* Large Wireframe Icosahedron */}
            <mesh scale={4}>
                <icosahedronGeometry args={[1, 1]} />
                <meshBasicMaterial wireframe color="#444" transparent opacity={0.3} />
            </mesh>
            {/* Center Core */}
            <mesh scale={0.5}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={2} />
            </mesh>
            {/* Orbiting Satellites */}
            <FloatingElement position={[3, 2, 0]} geometryType="Box" materialType="glass" scale={0.5} />
            <FloatingElement position={[-3, -1, 1]} geometryType="Box" materialType="metal" scale={0.5} />
        </group>
    )
}

// 3. Works Cluster (The Gallery)
const WorksCluster = () => {
    return (
        <group position={[0, 0, -40]}>
            {/* 3 Monoliths */}
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <mesh position={[-3.5, 0, 0]} rotation={[0, 0.5, 0]}>
                    <boxGeometry args={[2, 3.5, 0.2]} />
                    <MeshTransmissionMaterial distortion={0.2} color="#aaf" thickness={1} anisotropy={0.5} />
                </mesh>
            </Float>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.2, 0.2]}>
                <mesh position={[0, 0.5, 1]} rotation={[0, 0, 0]}>
                    <boxGeometry args={[2.5, 4, 0.2]} />
                    <MeshTransmissionMaterial distortion={0.3} color="#faa" thickness={1} anisotropy={0.5} />
                </mesh>
            </Float>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <mesh position={[3.5, 0, 0]} rotation={[0, -0.5, 0]}>
                    <boxGeometry args={[2, 3.5, 0.2]} />
                    <MeshTransmissionMaterial distortion={0.2} color="#afa" thickness={1} anisotropy={0.5} />
                </mesh>
            </Float>
        </group>
    )
}

// 4. Contact Cluster (The Nexus)
const ContactCluster = () => {
    const points = useRef<THREE.Points>(null)
    const count = 2000
    const [positions] = useState(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const r = 5 + Math.random() * 5
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            pos[i * 3 + 2] = r * Math.cos(phi)
        }
        return pos
    })

    useFrame((state, delta) => {
        if (points.current) {
            points.current.rotation.y += delta * 0.1
            points.current.rotation.x += delta * 0.05
        }
    })

    return (
        <group position={[0, 0, -60]}>
            <points ref={points}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" count={count} args={[positions, 3]} />
                </bufferGeometry>
                <pointsMaterial size={0.05} color="#fff" transparent opacity={0.6} />
            </points>
            <mesh>
                <sphereGeometry args={[2, 32, 32]} />
                <meshStandardMaterial color="#000" roughness={0} metalness={1} envMapIntensity={2} />
            </mesh>
        </group>
    )
}


export const AntigravityScene = () => {
    const group = useRef<THREE.Group>(null)

    useFrame(() => {
        if (!group.current) return

        // Calculate Scroll Progress
        // Entire Document Height vs Window Height
        const fullHeight = document.body.scrollHeight - window.innerHeight
        const scrollOffset = window.scrollY / (fullHeight || 1)

        // Map 0..1 to Z Position 0..60
        // We want to move FORWARD, so we move the world BACKWARDS?
        // Actually, easiest is to move the CAMERA or move the GROUP towards camera (Positive Z).
        // Let's move the CAMERA? No, R3F camera is managed.
        // Let's move the GROUP.
        // Hero is at 0. About is -20. Works is -40. Contact is -60.
        // We want to visit them.
        // So at Scroll 0, Group Z = 0 (Camera looks at Hero).
        // At Scroll 0.33, Group Z = 20 (Camera looks at About (which was at -20, now at 0)).
        // At Scroll 0.66, Group Z = 40 (Camera looks at Works).
        // At Scroll 1.0, Group Z = 60 (Camera looks at Contact).

        const targetZ = scrollOffset * 60

        easing.damp3(group.current.position, [0, 0, targetZ], 0.3, 0.1) // Smooth follow
    })

    return (
        <>
            <fog attach="fog" args={['#050505', 5, 30]} /> {/* Fade distant objects */}
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.5} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#4444ff" />

            <group ref={group}>
                <HeroCluster />
                <AboutCluster />
                <WorksCluster />
                <ContactCluster />
            </group>
        </>
    )
}
