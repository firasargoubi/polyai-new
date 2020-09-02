import React, { FunctionComponent } from 'react';
import { Col, Container, Form, FormGroup, FormText, Input, Label, Row } from 'reactstrap';
import Accordion from './accordion/accordion';
import './faq.scss';

const blockElements = {
    content: 'tabs-content',
    panel: 'tabs-panel',
    label: 'tabs-title',
};

const Faq: FunctionComponent = () => (

    <Container data-testid="faq-test" className="container-faq">
        <Row className="header-faq">
            <div className="heading"> FAQ </div>
        </Row>
        <Accordion
            title="Qu'est-ce que vous organisez comme événements?"
            content="On organise de tout, de conférences, ateliers à des compétitions comme notre hackathon CodeML! Pour voir les prochains événements qui arrivent, visiter notre onglet Événements!"
        />
        <Accordion
            title="Si j'ai de l'expérience en IA, est-ce que je peux rejoindre PolyAI?"
            content="Biensur! On recherche des personnes ayant de l'expérience pour créer nos tutoriels, créer les défis pour notre hackathon, travailler sur des projets de recherche, donner des formations et plus encore!"
        />
        <Accordion
            title="Si je n'ai pas d'expérience en IA, est-ce que je peux quand même rejoindre PolyAI?"
            content="Oui! si l'intelligence artificielle t'intéresse et tu veux en savoir plus, tu seras formé à l'interne et tu auras la chance d'appliquer ce que tu as appris dans des projets concrets!"
        />
        <Accordion
            title="Si je ne suis pas interessé par l'IA, mais que je cherches un comité pour m'impliquer, est-ce que je peux quand même rejoindre PolyAI?"
            content="Absolument! nous avons besoin de tout type de profils! Que se soit pour créer des bannières, vidéos, rechercher des commandites, 
            gérer et/ou développer nos plateformes, organiser des événements... rejoins-nous!
            Il y a de la place pour toi! Si tu es interessé à rejoindre l'exécutif, nous avons des postes vacants en ce moment aussi! 
            "
        />
    </Container>
);

export default Faq;