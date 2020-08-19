import {motion} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import './about.scss';

const AboutComponent: FunctionComponent = () => {
    return (
        <motion.div className="about-container"
        initial={{opacity: 0}}
        exit={{opacity: 0}}
        animate={{opacity: 1}}
        >
        <p>this is about</p>
        </motion.div>
    );
};

export default AboutComponent;