import {AnimatePresence} from 'framer-motion';
import React, { FunctionComponent } from 'react';
import {  Link, NavLink, Route, Switch} from 'react-router-dom';
import {Navbar} from 'reactstrap';
import AboutComponent from '../about/about';
import EventsPage from '../events-page/components/events-page';
import ExampleComponent from '../example-component/example-component';
import AccueilPage from '../accueil-page/components/accueil-page';
import { ReactComponent as LogoSvg} from './../../images/logo_polyai_blanc.svg';
import './navbar.scss';

const NavbarComponent: FunctionComponent = () => {
    return (
        <div>
            <Navbar className="wrapper" fixed="top" >
                <div className="brand">
                <Link to={'/'} > 
                    <LogoSvg/>
                </Link>
                </div>

                <div className="routes">
                    <NavLink exact={true} to={'/'} className="nav-link" activeClassName="selected">Home</NavLink>
                    <NavLink to={'/evenements'} className="nav-link" activeClassName="selected">Événements</NavLink>
                    <NavLink to={'/contact'} className="nav-link" activeClassName="selected">Contact</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName="selected">About</NavLink>
                </div>
            </Navbar>
            <AnimatePresence>
                <Switch>
                    {/* TODO replace temp routes and components */}
                        <Route exact={true} path="/" component={AccueilPage} />
                        <Route path="/evenements" component={EventsPage} />
                        <Route path="/contact" component={ExampleComponent} />
                        <Route path="/about" component={AboutComponent} />
                </Switch>
            </AnimatePresence>

        </div>

    );
};

export default NavbarComponent;