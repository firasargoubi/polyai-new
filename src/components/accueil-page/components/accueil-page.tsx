import { motion } from 'framer-motion';
import React, { FunctionComponent } from 'react';
import '../styles/accueil-page.scss';
import AccueilEvenements from './evenements';
import AccueilHero from './hero';
import AccueilNotreEquipe from './notre-equipe';
import AccueilPartenaires from './partenaires';
import AccueilQuiSommesNous from './qui-sommes-nous';
import Separator from './separator';

const EVENT_TITLES = ['Séance d\'information et de recrutement', 'Semaine de l\'IA', 'Comment réussir une entrevue pour Data Scientist'];
const EVENT_DESCRIPTIONS = [
    `Venez nous rencontrer et en apprendre plus sur notre organisation! Si vous êtes interessé à vous impliquer, cette séance vous permettra
    de connaître tous les volets et de savoir comment tu peux t'impliquer! On recherche des personnes de tous les génies!`,

    `La semaine de l’IA est un nouvel événement ayant l’objectif de promouvoir 
    le domaine de l’intelligence artificielle au sein du campus de l’Université de Montréal! Nous vous réservons 
    un événement différent par jour en plus d’un défi kaggle créé par les membres pour vous amuser pendant la semaine! 
    Les meilleurs auront la chance de gagner des prix! Que se soit pour trouver un stage ou un emploi, en apprendre plus 
    sur l’intelligence ou apprendre ce qui se passe en recherche, nous avons quelque chose pour vous!
    `,
    
    `Est-ce que vous êtes interessé à travailler dans le domaine de l'intelligence artificielle, mais vous vous interrogé sur 
    le format de l'entrevue? Sinon, est-ce que vous êtes en période de recherche d'emploi et vous êtes inquiets par rapport
    à ce que peut ressembler votre entrevue? N'allez-pas plus loin! Vin Vashishta, une des meilleurs voix sur LinkedIn
    dans le domaine de l'IA, travaillant dans le domaine depuis plus de 9 ans et donnant des entrevues régulièrement, 
    offrira des conseils pour bien vous préparer et offrira une pratique d'entrevue en live!`,
];

const AccueilPage: FunctionComponent = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <AccueilHero property="" />
            <AccueilQuiSommesNous property="" />
            {/* <Separator marginTop="2rem" /> */}
            <AccueilEvenements
                eventTitles={EVENT_TITLES}
                eventDescriptions={EVENT_DESCRIPTIONS}
            />
            {/* <Separator marginTop="2rem" /> */}
            <AccueilNotreEquipe />
            {/* <Separator marginTop="4rem" /> */}
            <AccueilPartenaires property="" />
        </motion.div>
    );
};

export default AccueilPage;
