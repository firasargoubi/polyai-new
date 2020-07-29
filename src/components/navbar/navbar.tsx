import { BrowserRouter as Router, Switch, Route, Link, NavLink} from 'react-router-dom';
import React, { FunctionComponent } from 'react';
import ExampleComponent from '../example-component/example-component';
import HomeComponent from '../home/home';
import AboutComponent from '../about/about';
import logo from './../../images/logo_polyai.png';
import './navbar.scss';

// interface HomeComponentProps {
//     title: string;
//     function: () => void;
// }

//placeholder home component
const NavbarComponent: FunctionComponent = () => {
    return (
        <Router>
            <div className='wrapper'>
                <Link to={'/'} > 
                    <img src={logo} alt='PolyAi' className='brand'></img>
                </Link>

                <div className='routes'>
                    <NavLink to={'/contact'} className="nav-link" activeClassName='selected'>Contact</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                    <NavLink to={'/about'} className="nav-link" activeClassName='selected'>About</NavLink>
                </div>
            </div>

            <Switch>
                <Route exact path='/' component={HomeComponent} />
                <Route path='/contact' component={ExampleComponent} />
                <Route path='/about' component={AboutComponent} />
            </Switch>

        </Router>

    );
};

export default NavbarComponent;