import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Float } from "@react-three/drei";
import CanvasLoader from "../Loader";
import * as THREE from "three";

const Laptop = () => {
    const group = useRef();

    // Simple rotation animation
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        group.current.rotation.z = -0.1 + (1 + Math.sin(t / 1.5)) / 20;
        group.current.rotation.x = Math.cos(t / 4) / 8;
        group.current.rotation.y = Math.sin(t / 4) / 8;
    });

    return (
        <group ref={group} dispose={null} position={[-2, -1, 0]} rotation={[0, -0.5, 0]}>
            {/* Base */}
            <mesh position={[0, -0.5, 0]}>
                <boxGeometry args={[4, 0.2, 3]} />
                <meshStandardMaterial color="#2b2b2b" roughness={0.5} metalness={0.8} />
            </mesh>

            {/* Screen Hinge */}
            <group position={[0, -0.4, -1.4]} rotation={[Math.PI / 10, 0, 0]}>
                {/* Screen Frame */}
                <mesh position={[0, 1.5, 0]}>
                    <boxGeometry args={[4, 3, 0.2]} />
                    <meshStandardMaterial color="#2b2b2b" roughness={0.5} metalness={0.8} />
                </mesh>

                {/* Screen Display (Emissive glowing part) */}
                <mesh position={[0, 1.5, 0.11]}>
                    <planeGeometry args={[3.8, 2.8]} />
                    <meshBasicMaterial color="#915EFF" />
                </mesh>

                {/* Code Content lines on screen */}
                <group position={[-1.5, 2.5, 0.12]}>
                    {[...Array(6)].map((_, i) => (
                        <mesh key={i} position={[0, -i * 0.3, 0]}>
                            <planeGeometry args={[1 + Math.random(), 0.1]} />
                            <meshBasicMaterial color="#ffffff" opacity={0.5} transparent />
                        </mesh>
                    ))}
                    {[...Array(6)].map((_, i) => (
                        <mesh key={i + 10} position={[1, -i * 0.3 - 0.15, 0]}>
                            <planeGeometry args={[1 + Math.random(), 0.1]} />
                            <meshBasicMaterial color="#ffffff" opacity={0.3} transparent />
                        </mesh>
                    ))}
                </group>
            </group>
        </group>
    );
};

const TechCanvas = () => {
    return (
        <Canvas
            shadows
            frameloop='demand'
            dpr={[1, 2]}
            gl={{ preserveDrawingBuffer: true }}
            camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
        >
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
                <pointLight position={[10, 10, 10]} intensity={1.5} />
                <ambientLight intensity={0.5} />
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
                    <Laptop />
                </Float>
            </Suspense>

            <Preload all />
        </Canvas>
    );
};

export default TechCanvas;
