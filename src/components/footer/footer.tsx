import {Link} from 'react-router-dom';
import React, { FunctionComponent } from 'react';
import './footer.scss';

const FooterComponent: FunctionComponent = () => {
    return (
        <div>
            <div className='wrapper'>
     
                <div className='routes'>
                    <Link to={'/contact'} className="nav-link" >Contact</Link>
                    <Link to={'/about'} className="nav-link" >About</Link>
                    <Link to={'/about'} className="nav-link" >About</Link>
                    <Link to={'/about'} className="nav-link" >About</Link>
                    <Link to={'/about'} className="nav-link" >About</Link>
                    <Link to={'/about'} className="nav-link" >About</Link>
                </div>
            </div>
        </div>

    );
};

export default FooterComponent;