import {motion} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import '../styles/accueil-page.scss';
import AccueilEvenemnets from './evenements';
import AccueilHero from './hero';
import AccueilNotreEquipe from './notre-equipe';
import AccueilPartenaires from './partenaires';
import AccueilQuiSommesNous from './qui-sommes-nous';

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
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur`];

const AccueilPage: FunctionComponent = () => {
  return (
    <motion.div
    initial={{opacity: 0}}
    exit={{opacity: 0}}
    animate={{opacity: 1}}
    >
        
      <h2>There would be a navbar at the top</h2>
      <AccueilHero property=""/>
      <AccueilEvenemnets eventTitles={EVENT_TITLES} eventDescriptions={EVENT_DESCRIPTIONS}/>     
      <AccueilQuiSommesNous property=""/>
      <AccueilNotreEquipe property=""/>
      <AccueilPartenaires property=""/>
    </motion.div>
  );
};

export default AccueilPage;
