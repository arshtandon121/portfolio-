import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Html, OrbitControls, Preload } from "@react-three/drei";
import { FaLaptop, FaGitAlt } from "react-icons/fa";
import { SiRubyonrails, SiGithubcopilot } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import CanvasLoader from "../Loader";

const FloatingIcon = ({ position, rotation, icon: Icon, color, size = 50, label }) => {
    return (
        <group position={position} rotation={rotation}>
            <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
                <Html transform distanceFactor={10}>
                    <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-black-200/50 backdrop-blur-sm border border-white/10 hover:border-neon-blue/50 transition-all duration-300 group cursor-pointer">
                        <Icon size={size} style={{ color: color, filter: `drop-shadow(0 0 10px ${color})` }} />
                        {label && (
                            <p className="text-white text-xs mt-2 font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {label}
                            </p>
                        )}
                    </div>
                </Html>
            </Float>
        </group>
    );
};

const TechIcons = () => {
    return (
        <group rotation={[0, 0, 0.1]}>
            <FloatingIcon
                position={[0, 0.5, 0]}
                icon={FaLaptop}
                color="#00E5FF"
                size={80}
                label="Full Stack Dev"
            />

            <FloatingIcon
                position={[-2.5, 1.5, -1]}
                rotation={[0, 0.5, 0]}
                icon={SiRubyonrails}
                color="#CC0000"
                size={60}
                label="Ruby on Rails"
            />

            <FloatingIcon
                position={[2.5, 1.5, -1]}
                rotation={[0, -0.5, 0]}
                icon={FaGitAlt}
                color="#F05032"
                size={60}
                label="Git Version Control"
            />

            <FloatingIcon
                position={[-2, -1.5, 0.5]}
                rotation={[0, 0.2, 0]}
                icon={VscVscode}
                color="#007ACC"
                size={55}
                label="VS Code"
            />

            <FloatingIcon
                position={[2, -1.5, 0.5]}
                rotation={[0, -0.2, 0]}
                icon={SiGithubcopilot}
                color="#FFFFFF"
                size={55}
                label="GitHub Copilot"
            />
        </group>
    );
};

const TechIconsCanvas = () => {
    return (
        <Canvas
            className="w-full h-full"
            camera={{ position: [0, 0, 10], fov: 45 }}
            gl={{ preserveDrawingBuffer: true, alpha: true }}
        >
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                    enableZoom={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <TechIcons />
            </Suspense>
            <Preload all />
        </Canvas>
    );
};

export default TechIconsCanvas;
