import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const Spiral = (props: any) => {
    const points = useRef<THREE.Points>(null)

    // Generate spiral particles
    const particles = useMemo(() => {
        const count = 3000
        const positions = new Float32Array(count * 3)
        const colors = new Float32Array(count * 3)
        const colorInside = new THREE.Color('#e0e0e0')
        const colorOutside = new THREE.Color('#333333')

        for (let i = 0; i < count; i++) {
            const i3 = i * 3

            // Helix/Spiral logic
            const radius = Math.random() * 6 + 2 // Radius between 2 and 8
            const spinAngle = radius * 5 // Tighter spiral further out
            const branchAngle = (i % 3) * ((Math.PI * 2) / 3) // 3 branches

            const angle = spinAngle + branchAngle

            // Randomness/Spread
            const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5
            const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5
            const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5

            positions[i3] = Math.cos(angle) * radius + randomX
            positions[i3 + 1] = (Math.random() - 0.5) * 10 + randomY // Spread vertically
            positions[i3 + 2] = Math.sin(angle) * radius + randomZ

            // Color mix based on radius
            const mixedColor = colorInside.clone()
            mixedColor.lerp(colorOutside, radius / 8)

            colors[i3] = mixedColor.r
            colors[i3 + 1] = mixedColor.g
            colors[i3 + 2] = mixedColor.b
        }

        return { positions, colors }
    }, [])

    useFrame((state) => {
        if (points.current) {
            // Rotate the entire spiral slowly
            points.current.rotation.y = state.clock.elapsedTime * 0.05
        }
    })

    return (
        <points ref={points} {...props}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.positions.length / 3}
                    args={[particles.positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={particles.colors.length / 3}
                    args={[particles.colors, 3]}
                />    </bufferGeometry>
            <pointsMaterial
                size={0.03}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexColors
                transparent
                opacity={0.8}
            />
        </points>
    )
}
