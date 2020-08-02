import React, { FunctionComponent } from 'react';
import './home.scss';
import {motion} from 'framer-motion'


// interface HomeComponentProps {
//     title: string;
//     function: () => void;
// }

// placeholder home component
const HomeComponent: FunctionComponent = () => {
    return (
        <motion.div className='home-container'
        initial={{opacity: 0}}
        exit={{opacity: 0}}
        animate={{opacity: 1}}
        >
        <p>this is home</p>
        </motion.div>
    );
};

export default HomeComponent;