import React, { FunctionComponent } from 'react';
import { Col, Container, Form, FormGroup, FormText, Input, Label, Row } from 'reactstrap';
import './faq.scss';

const Faq: FunctionComponent = () => (

    <Container data-testid="faq-test" className="container-faq">
        <Row className="header-faq">
            <h1> FAQ </h1>
        </Row>
        <FormGroup>
            <Input type="select" name="selectQ1" id="question1">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
        <FormGroup>
            <Input type="select" name="selectQ2" id="question2">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
        <FormGroup>
            <Input type="select" name="selectQ3" id="question3">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
        <FormGroup>
            <Input type="select" name="selectQ4" id="question4">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
        <FormGroup>
            <Input type="select" name="selectQ5" id="question5">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
        <FormGroup>
            <Input type="select" name="selectQ5" id="question5">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
    </Container>
);

export default Faq;