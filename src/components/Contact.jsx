import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { StarsCanvas } from "./canvas";

const Contact = () => {


    return (
        <div className={`xl:mt-12 flex flex-col items-center gap-10 overflow-hidden relative`}>
            <motion.div
                variants={slideIn("up", "tween", 0.2, 1)}
                className='w-full max-w-4xl glass-morphism p-8 rounded-2xl relative z-10'
            >
                <p className={`${styles.sectionSubText} text-center`}>Get in touch</p>
                <h3 className={`${styles.sectionHeadText} text-center mb-10`}>Contact.</h3>

                <div className="grid md:grid-cols-3 gap-8 text-center">
                    {/* Location */}
                    <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 hover:bg-white/10 transition-all duration-300 group">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">Location</h4>
                            <p className="text-secondary group-hover:text-white transition-colors">Bangalore, India</p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 hover:bg-white/10 transition-all duration-300 group">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Phone className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">Phone</h4>
                            <p className="text-secondary group-hover:text-white transition-colors">+91 6239339850</p>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
                        onClick={() => window.location.href = 'mailto:arshtandon121@gmail.com'}
                    >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Mail className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">Email</h4>
                            <p className="text-secondary group-hover:text-white transition-colors">arshtandon121@gmail.com</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <StarsCanvas />
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
