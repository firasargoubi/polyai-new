import {motion} from 'framer-motion';
import React, { FunctionComponent } from 'react';

// interface ExampleComponentProps {
//     title: string;
//     function: () => void;
// }

const ExampleComponent: FunctionComponent = () => {
    return (
        <motion.div
        initial={{opacity: 0}}
        exit={{opacity: 0}}
        animate={{opacity: 1}}
        >
            <p>this is example</p>
        </motion.div>
    );
};

export default ExampleComponent;