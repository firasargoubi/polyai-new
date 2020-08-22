import React, { FunctionComponent } from 'react';
import heroAccueil from '../../../images/hero-accueil.jpg';
import '../styles/hero.scss';

interface AccueilHeroProps {
    property: string;
}

const AccueilHero: FunctionComponent<AccueilHeroProps> = (props) => {
    return (
        <div className="container-hero">
                    <img src={heroAccueil} alt="Data has a better idea"/>
                    <div className="triangle"/>
        </div>

    );
};

export default AccueilHero;
