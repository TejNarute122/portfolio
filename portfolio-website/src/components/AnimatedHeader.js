import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedHeader.css'; // Assuming you will create a CSS file for additional styles

const AnimatedHeader = () => {
    return (
        <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="animated-header"
        >
            <h1>Welcome to My Portfolio</h1>
            <p>Explore my projects and skills</p>
        </motion.header>
    );
};

export default AnimatedHeader;