import React, { FunctionComponent } from 'react';
import '../styles/partenaires.scss';
import IVADO_LOGO from './../../../images/ivado_logo.png';
import POLYMTL_LOGO from './../../../images/Polytechnique_logo.png';
import LOGO_TEMPLATE from './../../../images/your_logo_here.png';

const IMG_ALT_TXT = 'Could not load image';

interface AccueilPartenairesProps {
    property: string;
}

const AccueilPartenaires: FunctionComponent<AccueilPartenairesProps> = (props) => {
    return (
        <div>
        <h3 className="home-partners-title">NOS PARTENAIRES</h3>
        <hr className="some-bullshit"/>

        <div className="home-partners-wrapper">
            <div>
                <img className="home-events-image" src={POLYMTL_LOGO} alt={IMG_ALT_TXT}/>
            </div>

            <div>
                <img className="home-events-image" src={IVADO_LOGO} alt={IMG_ALT_TXT}/>
            </div>

            <div>
                <img className="home-events-image" src={LOGO_TEMPLATE} alt={IMG_ALT_TXT}/>
            </div>

        </div>
        </div>
    );
};

export default AccueilPartenaires;
