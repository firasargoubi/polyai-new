import React, { FunctionComponent } from 'react';
import { Button, Col, Container, Row } from 'reactstrap';
import PersonCard from '../person-card/person-card';
import './collaborators.scss';

const URL = 'mailto:comitepolyai@gmail.com';

const Collaborators: FunctionComponent = () => (

<Container data-testid="collaborators-test" className="container-collaborator">
    <Row>
        <div className="heading">Nos Collaborateurs</div>
    </Row>

    <Row xs={1} lg={3}>
        <PersonCard 
            image="levistheriault" 
            name="Lévis Thériault" 
            poste="Maître d'enseignement"
            texte="Lévis est un maître d'enseignement à Polytechnique au sein du département génie informatique et génie logiciel. Son expertise de recherche passe de conception de systèmes d'informations, théorie de l'apprentissage et de l'inférence à l'intelligence artificielle." 
            backBackgroundColor="#9A808E" 
            folder="collaborators"
            linkedin="https://www.linkedin.com/in/l%C3%A9vis-th%C3%A9riault-7bbaab1/"
        />
    </Row>

    <Row className="center">
        <Button className="purple" onClick={ () => window.open(URL, '_blank')}>
          Devenez un collaborateur!
        </Button>
    </Row>
</Container>

);

export default Collaborators;