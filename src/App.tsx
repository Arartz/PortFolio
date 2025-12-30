import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { AntigravityScene } from './components/canvas/AntigravityScene'
import { Overlay } from './components/dom/Overlay'
import { CommandPalette } from './components/dom/CommandPalette'

function App() {
    return (
        <>
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0 }}>
                <Canvas camera={{ position: [0, 0, 15], fov: 35 }}>
                    <Suspense fallback={null}>
                        <color attach="background" args={['#050505']} />
                        <AntigravityScene />
                        <Environment preset="city" />
                    </Suspense>
                </Canvas>
            </div>

            <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
                <div style={{ pointerEvents: 'auto' }}>
                    <Overlay />
                </div>
            </div>

            <CommandPalette />
        </>
    )
}

export default App
