import { motion } from 'framer-motion';
import React, { FunctionComponent } from 'react';
import '../styles/accueil-page.scss';
import AccueilEvenements from './evenements';
import AccueilHero from './hero';
import AccueilNotreEquipe from './notre-equipe';
import AccueilPartenaires from './partenaires';
import AccueilQuiSommesNous from './qui-sommes-nous';
import Separator from './separator';

const EVENT_TITLES = ['sauce', 'lol', 'ok'];
const EVENT_DESCRIPTIONS = [
    `Lorem ipsum dolor sit amet, 
    consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
    minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur`,
    `Lorem ipsum dolor sit amet, 
    consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
    minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur`,
    `Lorem ipsum dolor sit amet, 
    consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
    minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur`,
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
