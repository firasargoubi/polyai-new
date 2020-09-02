import React, { FunctionComponent } from 'react';
import backgroundImage from '../../../images/qui-sommes-nous-background.jpeg';
import '../styles/qui-sommes-nous.scss';

interface AccueilQuiSommesNousProps {
    property: string;
}

const AccueilQuiSommesNous: FunctionComponent<AccueilQuiSommesNousProps> = (
    props,
) => {
    return (
        <section className="section-qui-sommes-nous">
                            <img className="qui-sommes-nous-image"src={backgroundImage} alt="computer" />
            <div className="text-grid">
                <div>notre <span style={{color: '#ef485d'}}>mission</span></div>
                <div />
                <div/>
                <div>
                La branche PolyAI vise à rendre l'intelligence 
                artificielle plus accessible aux étudiants. En effet, 
                il y a un grand enthousiasme et une grande curiosité au sein 
                de la communauté de Polytechnique pour apprendre et explorer 
                ce domaine. Montréal étant le centre de l'intelligence artificielle, 
                il a été estimé qu'un comité sur l'intelligence artificielle devrait être créé.
                 Nous voulons rendre l'intelligence artificielle plus accessible en créant une communauté 
                 qui s'entraide, en encourageant et en aidant les étudiants à mettre en œuvre des projets d'IA et 
                 en créant des opportunités professionnelles pour les étudiants.
                </div>

            </div>
        </section>
    );
};

export default AccueilQuiSommesNous;
