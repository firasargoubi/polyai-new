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
                {/* <p>
                Lorem Ipsum is simply dummy text of the printing and`
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a
                    type specimen book. It has survived not only five centuries,
                    but also the leap into electronic typesetting, remaining
                    essentially unchanged. It was popularised in the 1960s with
                    the release of Letraset sheets containing Lorem Ipsum
                    passages, and more recently with desktop publishing software
                    like Aldus PageMaker including versions of Lorem Ipsum.
                </p> */}
            </div>
            {/* <div className="triangle" /> */}
        </div>
    );
};

export default AccueilHero;
