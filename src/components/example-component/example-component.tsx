import React, { FunctionComponent } from 'react';

interface ExampleComponentProps {
    title: string;
    function: () => void;
}

const ExampleComponent: FunctionComponent<ExampleComponentProps> = (props) => {
    return (
        <p>{props.title}</p>
    );
};

export default ExampleComponent;