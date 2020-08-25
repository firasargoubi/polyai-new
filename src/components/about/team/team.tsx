import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import TeamCard from '../team-card/team-card';
import './team.scss';

const Team: FunctionComponent = () => (
  <Container data-testid="team-test" className="container-team">
    <Row className="header-team">
      <h1> Notre équipe</h1>
    </Row>

    <Row xs={1} lg={3}>
      <Col>
        <TeamCard
          image="alexandreM"
          poste="Développement"
          name="Alexandre Musaraganyi"
          texte="Alexandre est un étudiant en génie informatique. Curieux du fonctionnement de l'ensemble de l'infrastructure informatique, du microcontrôleur jusqu'au centre de données infonuagique. Il s'est vu dernièrement grandir un intérêt pour l'intelligence artificielle. Il espère secrètement pouvoir créer une ponceuse à bande intelligente pour les projets DIY du dimanche."
          linkedin="https://www.linkedin.com/in/alexandre-musaraganyi-5295a7117/"
        />
      </Col>
      <Col>
        <TeamCard
          image="alexandreR"
          poste="Développement"
          name="Alexandre Ramtoula"
          texte="Alexandre est un étudiant de troisième année en Ingénierie logiciel avec une concentration en intelligence artificielle et science des données. Il s'intéresse fortement aux stratégies d’utilisation et d'implémentation d’analytique avancé en développement d’affaire et finance et souhaite devenir plus tard consultant dans ce domaine. Pour pallier à son manque de vie sociale il s’investi dans beaucoup d’initiatives et projets étudiant."
          linkedin="https://www.linkedin.com/in/alexandre-ramtoula/"
        />
      </Col>
      <Col>
        <TeamCard
          image="andre"
          poste="Développement"
          name="André Diler"
          texte="André est étudiant en dernière année de licence en génie informatique. Il a cumulé plusieurs expériences professionnelles et de recherche en Intelligence Artificielle, notamment en vision par ordinateur (classification des tumeurs cancéreuses à l'aide des scans CT du CRCHUM) et en analyse séquentielle (prise de décision boursière automatique). Il adore voyager et échanger des idées avec des personnes curieuses !"
          linkedin="https://www.linkedin.com/in/andre-diler/"
        />
      </Col>
      <Col>
        <TeamCard
          image="beining"
          poste="Commandites"
          name="Bei Ning Pan"
          texte="Bei Ning est un étudiant en troisième année en génie logiciel à Polytechnique Montréal qui se spécialise en intelligence artificiel et science des données. Ex-stagiaire à Microsoft, Bei Ning a travaillé sur le développement Gears of Wars 5 durant son stage. Bei Ning est aussi un amateurs de photographie dans ses temps libres."
          linkedin="https://www.linkedin.com/in/bei-ning-pan-303172164/"
        />
      </Col>
      <Col>
        <TeamCard
          image="charles"
          poste="Commandites"
          name="Charles Jiang"
          texte="Charles est un étudiant en deuxième année en génie logiciel. Il est intéressé par l’apprentissage machine pour simplifier les tâches de tous les jours. Dans ses temps libres, il s’amuse beaucoup trop à prendre des vidéos avec son drone lors de randonnées. On dit que sa garde-robe contient seulement des hoodies."
          linkedin="https://www.linkedin.com/in/charles-jiang/"
        />
      </Col>
      <Col>
        <TeamCard
          image="esther"
          poste="VP AI"
          name="Esther Guerrier"
          texte="Esther est une étudiante en 3ème année en génie logiciel. Elle a participé à plusieurs compétitions en intelligence artificielle et apprends dans son temps libre par curiosité. Elle est intéressée par le développement Web et l'ingénierie des données. Le traitement d’images est son domaine favori de l’intelligence artificielle. "
          linkedin="https://www.linkedin.com/in/esther-guerrier-973865179/"
        />
      </Col>
      <Col>
        <TeamCard
          image="fabriceAI"
          poste="Événements"
          name="Fabrice Simo Defo"
          texte="Fabrice est un étudiant de dernière année à polytechnique en Physique. Il a pris intérêt à l’intelligence artificielle et surtout les mathématiques derrière. Il s’intéresse plus à la partie projet du comité. Pour l’instant il aimerait générer des images fakes de lui pour remplacer cette photo. "
          linkedin="https://www.linkedin.com/in/fabrice-simo-defo-b76160114/"
        />
      </Col>

      <Col>
        <TeamCard
          image="fabriceC"
          poste="Développement"
          name="Fabrice Charbonneau"
          texte="Fabrice a étudié le génie informatique à Polytechnique et est actuellement un étudiant à la maîtrise professionnelle, toujours à Poly, se spécialisant en intelligence artificielle et en apprentissage machine. Dans ses temps libres, il aime faire des randonnées et de l’escalade!"
          linkedin="https://www.linkedin.com/in/fabricecharbonneau/"
        />
      </Col>
      <Col>
        <TeamCard
          image="paulclas"
          poste="Événements"
          name="Paul Clas"
          texte="Paul Clas est un étudiant de troisième année en génie informatique à Polytechnique Montréal. Il travaille présentement sur un projet de développement durable qui utilise de l’apprentissage profond. "
          linkedin="https://www.linkedin.com/in/paulclas/"
        />
      </Col>
      <Col>
        <TeamCard
          image="pierrejean"
          poste="Commandites"
          name="Pierre Jean"
          texte="Pierre est un étudiant de génie physique de troisième année à polytechnique Montreal ainsi que data scientist junior dans une agence de marketing digital. Toujours en train de travailler sur un laboratoire de spectroscopie ou de creuser dans une tâche mathématique, il affectionne aussi appliquer des concepts abstraits à cette nouvelle science qu’est le Deep Learning. Son domaine préféré en ML est tout ce qui touche au recurrent neural net et les transformers, en particulier pour les appliquer à la prédiction de time series"
          linkedin="https://www.linkedin.com/in/pierre-jean-65019614b/"
        />
      </Col>
    </Row>
  </Container>
);

export default Team;