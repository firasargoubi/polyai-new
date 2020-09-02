import React, { FunctionComponent } from 'react';
import { Button, Col, Container, Row } from 'reactstrap';
import PersonCard from '../person-card/person-card';
import './team.scss';

const URL = 'https://docs.google.com/forms/d/e/1FAIpQLSf6giHap-r7tGXrn7yawK_Lh3DfWfkanLhagaqrJmvWJT8nPA/viewform?usp=pp_url';

const Team: FunctionComponent = () => (
  <Container data-testid="team-test" className="container-team">
    <Row className="header-team">
      <div className="heading">Notre équipe</div>
    </Row>

    <Row xs={1} md={2} lg={3}>
      <Col>
        <PersonCard
            image="esther"
            poste="Présidente"
            name="Esther Guerrier"
            texte="Esther est une étudiante en 4ème année en génie logiciel. Elle a participé à plusieurs compétitions en intelligence artificielle et apprends dans son temps libre. Elle est intéressée par le développement Web et l'ingénierie des données."
            linkedin="https://www.linkedin.com/in/esther-guerrier-973865179/"
            backBackgroundColor="#EF485D"
            folder="members"
        />
      </Col>
      <Col>
        <PersonCard
          image="alexandreR"
          poste="Ambassadeur"
          name="Alexandre Ramtoula"
          texte="Alexandre est un étudiant de troisième année en ingénierie logiciel avec une concentration en intelligence artificielle et science des données. Il s'intéresse fortement aux stratégies d’utilisation et d'implémentation d’analytique avancé en développement d’affaire et finance."
          linkedin="https://www.linkedin.com/in/alexandre-ramtoula/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>
      <Col>
        <PersonCard
          image="andre"
          poste="Directeur Commandites"
          name="André Diler"
          texte="André est étudiant en dernière année en génie informatique. Il a cumulé plusieurs expériences professionnelles et de recherche en intelligence artificielle, notamment en vision par ordinateur (classification des tumeurs cancéreuses) et en analyse séquentielle (prise de décision boursière automatique)."
          linkedin="https://www.linkedin.com/in/andre-diler/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>
      <Col>
        <PersonCard
          image="beining"
          poste="Directeur Événements"
          name="Bei Ning Pan"
          texte="Bei Ning est un étudiant en troisième année en génie logiciel qui se spécialise en intelligence artificiel et science des données. Ex-stagiaire à Microsoft, Bei Ning a travaillé sur le développement Gears of Wars 5 durant son stage. Bei Ning est aussi un amateurs de photographie dans ses temps libres."
          linkedin="https://www.linkedin.com/in/bei-ning-pan-303172164/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>
      <Col>
        <PersonCard
            image="alexandreM"
            poste="Secrétaire"
            name="Alexandre Musaraganyi"
            texte="Alexandre est un étudiant en génie informatique. Curieux du fonctionnement de l'ensemble de l'infrastructure informatique, il s'est vu dernièrement grandir un intérêt pour l'intelligence artificielle."
            linkedin="https://www.linkedin.com/in/alexandre-musaraganyi-5295a7117/"
            backBackgroundColor="#EF485D"
            folder="members"
        />
      </Col>
      <Col>
        <PersonCard
          image="fabriceAI"
          poste="Directeur Projets"
          name="Fabrice Simo Defo"
          texte="Fabrice est un étudiant de dernière année à polytechnique en Physique. Il a pris intérêt à l’intelligence artificielle et surtout les mathématiques derrière. Il s’intéresse plus à la partie projet du comité. Pour l’instant il aimerait générer des images fakes de lui pour remplacer cette photo. "
          linkedin="https://www.linkedin.com/in/fabrice-simo-defo-b76160114/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>

      <Col>
        <PersonCard
          image="fabriceC"
          poste="Membre Événements"
          name="Fabrice Charbonneau"
          texte="Fabrice a étudié le génie informatique et est actuellement un étudiant à la maîtrise professionnelle se spécialisant en intelligence artificielle et en apprentissage machine."
          linkedin="https://www.linkedin.com/in/fabricecharbonneau/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>
      <Col>
        <PersonCard
          image="manu"
          poste="Développeur"
          name="Manuel Pellerin"
          texte="Manuel Pellerin est un étudiant de troisième année en génie logiciel. Ayant récemment pris intérêt à l’intelligence artificielle, il cherche présentement à approfondir ses connaissances en IA et à contribuer à des projets excitants."
          linkedin="https://www.linkedin.com/in/manuel-pellerin-220523174/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>
      <Col>
        <PersonCard
          image="michelle"
          poste="Membre Événements"
          name="Michelle Sepkap"
          texte="Michelle est une étudiante en 2eme année en génie informatique. Curieuse, elle aime apprendre et s’intéresse à plusieurs domaines de l’informatique dont l’intelligence artificielle. Elle aime aussi la nature, la danse, la musique, le théâtre, etc (la liste est longue!)."
          linkedin="https://www.linkedin.com/in/michelle-sepkap-78aa19145/"
          backBackgroundColor="#EF485D"
          folder="members"
        />
      </Col>
    </Row>

    <Row id="rejoindre-lequipe" className="center">
        <Button className="pink" onClick={ () => window.open(URL, '_blank')}>
          Rejoignez notre équipe!
        </Button>
    </Row>
  </Container>
);

export default Team;