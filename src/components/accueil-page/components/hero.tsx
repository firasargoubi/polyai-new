import React, { FunctionComponent } from 'react';
import heroAccueil from '../../../images/hero-accueil.jpeg';
import logoPolyAI from '../../../images/logo_polyai_transparent.png';
import '../styles/hero.scss';

interface AccueilHeroProps {
    property: string;
}

const AccueilHero: FunctionComponent<AccueilHeroProps> = (props) => {
    return (
        <div className="container-hero">
            <img src={heroAccueil} className="hero-image-accueil" alt="Data has a better idea" />
            <div className="hero-text">
                <div className="headline">Nous sommes <span><img className="logo-polyai" src={logoPolyAI} alt=""/></span></div>
                <div className="headline">le regroupement
                étudiant sur l'intelligence artificielle de Polytechnique Montréal</div>
            </div>
        </div>
    );
};

export default AccueilHero;
