import {AnimatePresence} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import {  Link, NavLink, Route, Switch} from 'react-router-dom';
import {Navbar} from 'reactstrap';
import AboutComponent from '../about/about';
import EventsPage from '../events-page/components/events-page';
// import ExampleComponent from '../example-component/example-component';
import HomeComponent from '../home/home';
import { ReactComponent as LogoSvg} from './../../images/logo_polyai_blanc.svg';
import './navbar.scss';

const NavbarComponent: FunctionComponent = () => {
    return (
        <div>
            <Navbar className="custom-nav-wrapper" fixed="top" >
                <div className="custom-navbar-brand">
                    <Link to={'/'} > 
                        <LogoSvg/>
                    </Link>
                </div>

                <div className="custom-navbar-routes">
                    <NavLink exact={true} to={'/'} className="custom-nav-link" activeClassName="custom-navbar-selected">Home</NavLink>
                    <NavLink to={'/evenements'} className="custom-nav-link" activeClassName="custom-navbar-selected">Événements</NavLink>
                    <NavLink to={'/contact'} className="custom-nav-link" activeClassName="custom-navbar-selected">Contact</NavLink>
                    <NavLink to={'/about'} className="custom-nav-link" activeClassName="custom-navbar-selected">About</NavLink>
                </div>
            </Navbar>
            <AnimatePresence>
                <Switch>
                    {/* TODO replace temp routes and components */}
                        <Route exact={true} path="/" component={HomeComponent} />
                        <Route path="/evenements" component={EventsPage} />
                        <Route path="/contact" component={HomeComponent} />
                        <Route path="/about" component={AboutComponent} />
                </Switch>
            </AnimatePresence>
        </div>
    );
};

export default NavbarComponent;