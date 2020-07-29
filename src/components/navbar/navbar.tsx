import {  Switch, Route, Link, NavLink} from 'react-router-dom';
import React, { FunctionComponent } from 'react';
import logo from './../../images/logo_polyai.png';
import ExampleComponent from '../example-component/example-component';
import HomeComponent from '../home/home';
import AboutComponent from '../about/about';
import {Navbar} from 'reactstrap';

import './navbar.scss';

// interface HomeComponentProps {
//     title: string;
//     function: () => void;
// }

//placeholder home component
const NavbarComponent: FunctionComponent = () => {
    return (
        <div>
            <Navbar className='wrapper' fixed='top' >
                <div className='brand'>
                <Link to={'/'} > 
                    <img src={logo} alt='PolyAi' className='logo'></img>
                </Link>
                </div>

                <div className='routes'>
                    <NavLink to={'/contact'} className="nav-link" activeClassName='selected'>Contact</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                </div>
            </Navbar>
            <Switch>
                <Route exact path='/' component={HomeComponent} />
                <Route path='/contact' component={ExampleComponent} />
                <Route path='/about' component={AboutComponent} />
            </Switch>

        </div>

    );
};

export default NavbarComponent;