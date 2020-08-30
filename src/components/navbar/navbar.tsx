import {AnimatePresence} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import {  Link, NavLink, Route, Switch} from 'react-router-dom';
import {Navbar} from 'reactstrap';
import AboutComponent from '../about/about';
import AccueilPage from '../accueil-page/components/accueil-page';
import EventsPage from '../events-page/components/events-page';
import ScrollToTop from '../scrollToTop/scrollToTop';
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
                    <NavLink to={'/about'} className="custom-nav-link" activeClassName="custom-navbar-selected">À Propos</NavLink>
                    <a
                        className="custom-nav-link"
                        href="https://docs.google.com/forms/d/e/1FAIpQLSf6giHap-r7tGXrn7yawK_Lh3DfWfkanLhagaqrJmvWJT8nPA/viewform?usp=pp_url"
                        target="_blank"
                        rel="noopener noreferrer"
                    >Rejoindre PolyAI</a>
                </div>
            </Navbar>
            <AnimatePresence>
                <ScrollToTop/>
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