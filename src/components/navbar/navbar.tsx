import React, { FunctionComponent } from 'react';
import {  Link, NavLink, Route, Switch} from 'react-router-dom';
import {Navbar} from 'reactstrap';
import AboutComponent from '../about/about';
import ExampleComponent from '../example-component/example-component';
import HomeComponent from '../home/home';
import logo from './../../images/logo_polyai.png';
import {AnimatePresence} from 'framer-motion'
import './navbar.scss';

const NavbarComponent: FunctionComponent = () => {
    return (
        <div>
            <Navbar className='wrapper' fixed='top' >
                <div className='brand'>
                <Link to={'/'} > 
                    <img src={logo} alt='PolyAi' className='logo'/>
                </Link>
                </div>

                <div className='routes'>
                    <NavLink exact={true} to={'/'} className='nav-link' activeClassName='selected'>Home</NavLink>
                    <NavLink to={'/contact'} className='nav-link' activeClassName='selected'>Contact</NavLink>
                    <NavLink to={'/about'} className='nav-link' activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className='nav-link' activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className='nav-link' activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className='nav-link' activeClassName='selected'>About</NavLink>
                </div>
            </Navbar>
            <AnimatePresence>
                <Switch>
                        <Route exact={true} path='/' component={HomeComponent} />
                        <Route path='/contact' component={ExampleComponent} />
                        <Route path='/about' component={AboutComponent} />
                </Switch>
            </AnimatePresence>

        </div>

    );
};

export default NavbarComponent;