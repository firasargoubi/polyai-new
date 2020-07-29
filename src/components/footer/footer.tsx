import {Link} from 'react-router-dom';
import React, { FunctionComponent } from 'react';
import './footer.scss';
import logo from './../../images/logo_polyai.png';


const FooterComponent: FunctionComponent = () => {
    return (
            <div className='footer-wrapper'>
                <div className='copyright'>
                © 2020 POLYHX/POLYAI
                </div>

                <div>
                <   img src={logo} alt='PolyAi' className='footer-logo'></img>
                </div>

                <div className='social-media'>
                    facebook/discord/twitter
                </div>
            </div>

    );
};

export default FooterComponent;