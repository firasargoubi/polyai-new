import React, { FunctionComponent } from 'react';
import backgroundImage from '../../../images/qui-sommes-nous-background.jpeg';
import '../styles/qui-sommes-nous.scss';

interface AccueilQuiSommesNousProps {
    property: string;
}

const AccueilQuiSommesNous: FunctionComponent<AccueilQuiSommesNousProps> = (props) => {
    return (
        
        <section className="background-image">

        <img src={backgroundImage} alt="computer"/>
        </section>
    );
};

export default AccueilQuiSommesNous;
