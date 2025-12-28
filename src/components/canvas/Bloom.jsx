import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Icosahedron, Environment } from "@react-three/drei";

const GlowingShape = ({ position, color, scale }) => {
    const mesh = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        mesh.current.rotation.x = t * 0.5;
        mesh.current.rotation.y = t * 0.7;
        mesh.current.position.y = position[1] + Math.sin(t * 1 + position[0]) * 0.5;
    });

    return (
        <mesh ref={mesh} position={position} scale={scale}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={2}
                toneMapped={false}
            />
        </mesh>
    );
};

const BloomCanvas = () => {
    return (
        <div className='w-[88vw] h-[100vh] absolute inset-0 z-[-1] overflow-hidden pointer-events-none'>
            <Canvas camera={{ position: [0, 2, 10] }}>
                <color attach="background" args={['#050816']} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 2, 10]} />

                <Suspense fallback={null}>
                    {/* Left Side */}
                    <GlowingShape position={[-7, 10, -5]} color="#ff0080" scale={2.5} />
                    <GlowingShape position={[-9, -4, -10]} color="#915eff" scale={2.0} />

                    {/* Right Side */}
                    <GlowingShape position={[7, -2, -5]} color="#00ffff" scale={2.2} />
                    <GlowingShape position={[9, 4, -10]} color="#ff0080" scale={2.0} />

                    {/* Top/Bottom */}
                    {/* <GlowingShape position={[0, 8, -8]} color="#ffffff" scale={1.5} /> */}
                    {/* <GlowingShape position={[0, -6, -5]} color="#915eff" scale={2.0} /> */}
                    {/* Removed central ones to avoid text overlap */}

                    <EffectComposer>
                        <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} height={300} intensity={1.5} />
                    </EffectComposer>
                </Suspense>
            </Canvas>
        </div>
    );
};

export default BloomCanvas;
