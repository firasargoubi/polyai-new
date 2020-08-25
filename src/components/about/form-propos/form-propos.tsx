import React, { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';
import { Button, Col, Container, Form, FormGroup, FormText, Input, Label, Row} from 'reactstrap';
import './form-propos.scss';

interface FormInputs {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
}

const FormPropos: FunctionComponent = () => {

 const { register, handleSubmit, errors } = useForm<FormInputs>();
 const onSubmit = (data: any) => {
    console.log(data);
};

return (
    <Form data-testid="formpropos-test" onSubmit={handleSubmit(onSubmit)}>
        <Row form={true}>
            <Col md={{ size: 5 }}>
                <FormGroup>
                    <Label for="firstName">Prénom</Label>
                        <Input name="firstName" id="firstName" innerRef={register({ required: true })} className={errors.firstName ? 'error-required' : ''}/>
                    
                </FormGroup>
            </Col>
            <Col className="input-lastName" md={{ size: 5, offset: 2 }}>
                <FormGroup>
                    <Label for="lastName">Nom</Label>
                        <Input name="lastName" id="lastName" innerRef={register({ required: true })} className={errors.lastName ? 'error-required' : ''}/>
                </FormGroup>
            </Col>
        </Row>
        <FormGroup>
            <Label for="Email">Adresse courriel</Label>
            <Input type="email" name="email" id="Email" className={errors.email ? 'error-required' : ''}
                    innerRef={register({
                        required: true,
                        pattern: /^[a-z0-9][\-_\.\+\!\#\$\%\&\'\*\/\=\?\^\`\{\|]{0,1}([a-z0-9][\-_\.\+\!\#\$\%\&\'\*\/\=\?\^\`\{\|]{0,1})*[a-z0-9]@[a-z0-9][-\.]{0,1}([a-z][-\.]{0,1})*[a-z0-9]\.[a-z0-9]{1,}([\.\-]{0,1}[a-z]){0,}[a-z0-9]{0,}$/i,
                    })} />

        </FormGroup>
        <FormGroup>
            <Label className="a-propos-label" for="subject">Sujet</Label>
                <Input type="select" name="subject" id="subject"
                    innerRef={register({ required: true })}>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </Input>
        </FormGroup>
        <FormGroup>
            <Label for="message" className="label-message">Message</Label>
                <Input 
                    type="textarea" 
                    name="message" 
                    id="message" 
                    rows={5} 
                    cols={5} 
                    innerRef={register({ required: true })} 
                    className={errors.message ? 'error-required' : ''} />
                {(errors.firstName && errors.firstName.type === 'required' || errors.lastName && errors.lastName.type === 'required'
                    || errors.email && errors.email.type === 'required' || errors.subject && errors.subject.type === 'required'
                    || errors.message && errors.message.type === 'required')
                    && <p className="error-message"> Veuillez remplir tous les champs</p>}
        </FormGroup>
        <Button className="btn-a-propos-submit" data-testid="submit-test" md={{}}>Submit</Button>
    </Form>
);
  
};
export default FormPropos;