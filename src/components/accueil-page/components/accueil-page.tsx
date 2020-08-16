import React, { FunctionComponent } from 'react';
import '../styles/accueil-page.scss';
import AccueilHero from './hero';
import AccueilNotreEquipe from './notre-equipe';
import AccueilPartenaires from './partenaires';
import AccueilQuiSommesNous from './qui-sommes-nous';
import Separator from './separator';

const AccueilPage: FunctionComponent = () => {
  return (
    <div className="accueil-page">
      <h2>There would be a navbar at the top</h2>
      <AccueilHero property=""/>
       <AccueilQuiSommesNous property=""/> 
      <Separator property=""/>
      <AccueilNotreEquipe property=""/>
      <AccueilPartenaires property=""/>
    </div>
  );
};

export default AccueilPage;
