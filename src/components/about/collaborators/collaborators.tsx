import React, { FunctionComponent } from 'react';
import { Button, Col, Container, Row } from 'reactstrap';
import COLLABORATORS from '../../../common/collaborators';
import PersonCard from '../person-card/person-card';
import './collaborators.scss';

const URL = 'mailto:comitepolyai@gmail.com';

const Collaborators: FunctionComponent = () => (

<Container data-testid="collaborators-test" className="container-collaborator">
    <Row>
        <div className="heading">Nos Collaborateurs</div>
    </Row>

    <Row xs={1} md={2} lg={3}>
        <PersonCard 
            member={COLLABORATORS[0]}
            backBackgroundColor="#9A808E" 
            folder="collaborators"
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