import React, { FunctionComponent } from 'react';
import '../styles/separator.scss';

interface SeparatorProps {
    property: string;
}

const Separator: FunctionComponent<SeparatorProps> = (props) => {
    return (
        
        <div className="separator"/>
    );
};

export default Separator;
