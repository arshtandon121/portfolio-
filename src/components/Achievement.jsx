import React from 'react';
import { motion } from 'framer-motion';

const Achievement = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="neon-border flex flex-col sm:flex-row items-center justify-between bg-black-200 p-6 rounded-2xl gap-4 max-w-2xl mx-auto my-8 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-neon-purple rounded-full blur-[50px] opacity-20"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-neon-blue rounded-full blur-[50px] opacity-20"></div>

            <div className="flex flex-col z-10">
                <h3 className="text-neon-blue font-bold text-[24px]">Latest Achievement</h3>
                <p className="text-white text-[16px] mt-2">
                    Published <span className="font-bold text-neon-pink">Route Tracker</span> Gem
                </p>
            </div>

            <div className="flex items-center gap-4 z-10">
                <div className="flex flex-col items-center">
                    <span className="text-white font-black text-[30px]">400+</span>
                    <span className="text-secondary text-[12px] uppercase tracking-wider">Downloads</span>
                </div>
                <div className='h-12 w-[1px] bg-white-100 opacity-20 mx-2 hidden sm:block'></div>
                <a
                    href="https://rubygems.org/gems/route_tracker_arsh/versions/0.1.1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-tertiary hover:bg-black-100 border border-neon-purple text-white py-2 px-6 rounded-full transition-all duration-300 hover:shadow-[0_0_15px_rgba(180,0,255,0.5)]"
                >
                    View Gem
                </a>
            </div>
        </motion.div>
    );
};

export default Achievement;
