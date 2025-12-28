import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, Center } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { PLYLoader } from "three/examples/jsm/loaders/PLYLoader";
import CanvasLoader from "../Loader";

const PlyModel = () => {
    // Loading the PLY file
    const geometry = useLoader(PLYLoader, "./models/dolphins.ply");

    // Rotating geometry to be upright if needed, or just standard
    geometry.computeVertexNormals();

    return (
        <mesh
            geometry={geometry}
            position={[0, 0, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={0.001}
        >
            {/* Using a standard material to look like the example (which usually has shadows) 
                 Or points if we want point cloud style. Use PointsMaterial for points.
                 The user linked webgl_loader_ply which renders a MESH.
             */}
            <meshStandardMaterial color="#915EFF" flatShading />
        </mesh>
    );
};

const PlyCanvas = () => {
    return (
        <Canvas
            shadows
            frameloop='demand'
            gl={{ preserveDrawingBuffer: true }}
            camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
        >
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                    autoRotate
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
                <group position={[-2.5, -1, 0]}>
                    <Center>
                        <PlyModel />
                    </Center>
                </group>
            </Suspense>

            <Preload all />
        </Canvas>
    );
};

export default PlyCanvas;
