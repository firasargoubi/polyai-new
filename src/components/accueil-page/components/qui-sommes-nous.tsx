import React, { FunctionComponent } from 'react';
import backgroundImage from '../../../images/qui-sommes-nous-background.jpeg';
import '../styles/qui-sommes-nous.scss';

interface AccueilQuiSommesNousProps {
    property: string;
}

const AccueilQuiSommesNous: FunctionComponent<AccueilQuiSommesNousProps> = (
    props,
) => {
    return (
        <section className="section-qui-sommes-nous">
                            <img className="qui-sommes-nous-image"src={backgroundImage} alt="computer" />
            <div className="text-grid">
                <div>notre <span style={{color: '#ef485d'}}>mission</span></div>
                <div />
                <div/>
                <div>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a
                    type specimen book. It has survived not only five centuries,
                    but also the leap into electronic typesetting, remaining
                    essentially unchanged. It was popularised in the 1960s with
                    the release of Letraset sheets containing Lorem Ipsum
                    passages, and more recently with desktop publishing software
                    like Aldus PageMaker including versions of Lorem Ipsum.
                </div>

            </div>
        </section>
    );
};

export default AccueilQuiSommesNous;
