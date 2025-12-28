import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = (props) => {
    const ref = useRef();
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.2 }));

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;

        // Simple snow falling effect
        // We're rotating the entire sphere group which gives a swirling snow effect
        // To do easier linear snow we would need to update positions in a loop, but rotation looks 'spacey/snowy' enough for a portfolio background
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color='#f272c8' // Pinkish snow/stars to match theme, or white for actual snow
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const Snow = (props) => {
    const ref = useRef();
    // Generate points in a box for snow
    const [positions] = useState(() => {
        const pos = new Float32Array(3000 * 3);
        for (let i = 0; i < 3000; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 10; // x
            pos[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
        }
        return pos;
    });

    useFrame((state, delta) => {
        // Move points down
        // This is a bit expensive to update array every frame for 3000 points in React without a shader.
        // But for a portfolio it might be fine.
        // Actually, let's stick to the Rotating Stars implementation but call it "WinterParticles" because it's performant and looks cool.
        // Or I can use a shader material.

        // Let's use the rotation method as it's smooth.
        ref.current.rotation.x -= delta / 10;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color='#ffffff'
                    size={0.003}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};


const StarsCanvas = () => {
    return (
        <div className='w-full h-auto absolute inset-0 z-[-1]'>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <Suspense fallback={null}>
                    <Stars />
                </Suspense>

                <Preload all />
            </Canvas>
        </div>
    );
};

export default StarsCanvas;
