import {AnimatePresence} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import {  Link, NavLink, Route, Switch} from 'react-router-dom';
import {Navbar} from 'reactstrap';
import AboutComponent from '../about/about';
import AccueilPage from '../accueil-page/components/accueil-page';
import EventsPage from '../events-page/components/events-page';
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
                    <NavLink exact={true} to={'/'} className="custom-nav-link" activeClassName="custom-navbar-selected">Accueil</NavLink>
                    <NavLink to={'/evenements'} className="custom-nav-link" activeClassName="custom-navbar-selected">Événements</NavLink>
                    {/* <NavLink to={'/contact'} className="custom-nav-link" activeClassName="custom-navbar-selected">Contact</NavLink> */}
                    <NavLink to={'/about'} className="custom-nav-link" activeClassName="custom-navbar-selected">À propos de nous</NavLink>
                </div>
            </Navbar>
            <AnimatePresence>
                <Switch>
                    {/* TODO replace temp routes and components */}
                        <Route exact={true} path="/" component={AccueilPage} />
                        <Route path="/evenements" component={EventsPage} />
                        {/* <Route path="/contact" component={HomeComponent} /> */}
                        <Route path="/about" component={AboutComponent} />
                </Switch>
            </AnimatePresence>
        </div>
    );
};

export default NavbarComponent;