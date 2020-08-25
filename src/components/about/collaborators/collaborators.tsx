import React, { FunctionComponent } from 'react';
import { Col, Container, Row } from 'reactstrap';
import CollaboratorsCard from '../collaborators-card/collaborators-card';
import './collaborators.scss';


const Collaborators: FunctionComponent = () => (

<Container data-testid='collaborators-test' className='container-collaborator'>
        <Row className='header-collaborator'>
            <h1>Nos Collaborateurs</h1>
        </Row>

        <Row xs={1} lg={3}>
            <CollaboratorsCard image='levistheriault' name='Lévis Thériault' poste="Maître d'enseignement"
                texte="texte à mettre nanananananananananananananana" />
        </Row>
</Container>

);

export default Collaborators;