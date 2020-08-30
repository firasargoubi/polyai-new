import React, { FunctionComponent } from 'react';
import '../styles/separator.scss';

interface SeparatorProps {
    marginTop: string;
}

const Separator: FunctionComponent<SeparatorProps> = (props) => {
    return (
        <div
            style={props.marginTop ? { marginTop: `${props.marginTop}` } : {}}
            className="separator"
        />
    );
};

export default Separator;
