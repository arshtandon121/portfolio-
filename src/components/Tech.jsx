import React from "react";

import { BallCanvas, StarsCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const Tech = () => {
    return (
        <div className='flex flex-row flex-wrap justify-center gap-10 relative z-0'>
            <div className='absolute inset-0 z-[-1] overflow-hidden'>
                <StarsCanvas />
            </div>
            {technologies.map((technology, index) => (
                <div className='w-28 h-28' key={technology.name}>
                    <motion.div
                        variants={fadeIn("right", "spring", 0.1, 0.75)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.25 }}
                        className="w-full h-full"
                    >
                        <motion.div
                            animate={{
                                y: [0, -10, 0],
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                repeatType: "loop",
                                ease: "easeInOut",
                                delay: Math.random() * 2
                            }}
                            className="w-full h-full rounded-full bg-violet-400/5 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center justify-center relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-transparent"></div>
                            <p className="text-white text-[12px] font-bold z-10 text-center px-1 drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]">{technology.name}</p>
                        </motion.div>
                    </motion.div>
                </div>
            ))}
        </div>
    );
};

export default SectionWrapper(Tech, "");
