import { motion } from "framer-motion";
import { staggerContainer } from "../utils/motion";

const RayoSection = ({ children, id, className = "" }) => {
    return (
        <motion.section
            variants={staggerContainer()}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className={`rayo-section ${className}`}
            id={id}
        >
            {children}
        </motion.section>
    );
};

export default RayoSection;
