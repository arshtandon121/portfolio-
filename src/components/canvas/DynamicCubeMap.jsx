import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, CubeCamera, PerspectiveCamera, Environment, useCubeTexture, Sphere } from "@react-three/drei";
import CanvasLoader from "../Loader";
import * as THREE from "three";

const ReflectiveSphere = () => {
    return (
        <CubeCamera resolution={256} frames={Infinity}>
            {(texture) => (
                <mesh>
                    <sphereGeometry args={[2.5, 64, 64]} />
                    <meshStandardMaterial
                        envMap={texture}
                        roughness={0.05}
                        metalness={1}
                        color="#ffffff"
                    />
                </mesh>
            )}
        </CubeCamera>
    );
};

const OrbitingObjects = () => {
    const group = useRef();
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        group.current.rotation.y = t * 0.2;
        group.current.rotation.z = t * 0.1;
    });

    return (
        <group ref={group}>
            {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const radius = 5;
                return (
                    <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle * 3) * 2, Math.sin(angle) * radius]}>
                        <icosahedronGeometry args={[0.5, 0]} />
                        <meshStandardMaterial color={i % 2 === 0 ? "#915EFF" : "#ffffff"} emissive={0x111111} />
                    </mesh>
                )
            })}
        </group>
    );
};

const DynamicCubeMapCanvas = () => {
    return (
        <Canvas
            shadows
            frameloop='always'
            gl={{ preserveDrawingBuffer: true }}
            camera={{ fov: 45, near: 0.1, far: 200, position: [-5, 2, 8] }}
        >
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                    autoRotate
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />


                {/* Background environment for reflections and scene background */}
                <Environment
                    files="./textures/quarry_01_1k.hdr"
                    background
                    blur={0}
                />

                <ReflectiveSphere />
                <OrbitingObjects />

            </Suspense>

            <Preload all />
        </Canvas>
    );
};

export default DynamicCubeMapCanvas;
