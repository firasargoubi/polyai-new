import React, { FunctionComponent } from 'react';
import { ReactComponent as LogoSvg} from './../../images/logo_polyai_blanc.svg';
import './footer.scss';

const FooterComponent: FunctionComponent = () => {
    return (
            <div className='footer-wrapper'>
                <div className='copyright'>
                © 2020 POLYHX/POLYAI
                </div>

                <div>
                <LogoSvg/>
                </div>

                <div className='social-media'>
                    facebook/discord/twitter
                </div>
            </div>

    );
};

export default FooterComponent;