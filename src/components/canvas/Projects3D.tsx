import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface ProjectPlinthProps {
    position: [number, number, number]
    index: number
    scale?: number
}

const ProjectPlinth = ({ position, index, scale = 1 }: ProjectPlinthProps) => {
    const ref = useRef<THREE.Group>(null)
    const [hovered, setHover] = useState(false)

    useFrame((state) => {
        if (ref.current) {
            // Subtle breathing motion
            ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.05
        }
    })

    return (
        <group ref={ref} position={position} scale={scale}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
        >
            {/* Abstract Panel representation */}
            <mesh rotation={[0, Math.PI / 6, 0]}>
                <boxGeometry args={[1.5, 2, 0.05]} />
                <meshPhysicalMaterial
                    color={hovered ? "#333" : "#000"}
                    roughness={0.2}
                    metalness={0.8}
                    transmission={0.5}
                    thickness={1}
                    clearcoat={1}
                />
                {/* Inner rim light */}
                <meshBasicMaterial attach="material-1" color="#222" />
            </mesh>

            {/* Label Number */}
            <Text
                position={[-0.5, 0.8, 0.1]}
                rotation={[0, Math.PI / 6, 0]}
                fontSize={0.2}
                color={hovered ? "#fff" : "#444"}

            >
                0{index + 1}
            </Text>
        </group>
    )
}

export const Projects3D = () => {
    const { viewport } = useThree()
    const isMobile = viewport.width < 5

    // Adjust positions/scales based on viewport width
    const gap = isMobile ? 1.8 : 2.5
    const scale = isMobile ? 0.7 : 1

    return (
        <group position={[0, isMobile ? 0 : 0, 0]}>
            <ProjectPlinth
                position={[isMobile ? 0 : -gap, isMobile ? 2.5 : 0, 0]}
                index={0}
                scale={scale}
            />
            <ProjectPlinth
                position={[0, isMobile ? 0 : 0.5, isMobile ? 0 : -1]}
                index={1}
                scale={scale}
            />
            <ProjectPlinth
                position={[isMobile ? 0 : gap, isMobile ? -2.5 : 0, 0]}
                index={2}
                scale={scale}
            />
        </group>
    )
}
