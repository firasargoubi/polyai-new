import { BrowserRouter as Router, Switch, Route, Link} from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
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
        <div>
          <Navbar className='navbar border border-dark-10' fixed='top' bg='light' variant='dark'>        
                <Nav className ='navbar-nav'>
                    <Link to={'/'} className="nav-link"> 
                        <img src={logo} alt='PolyAi' className='logo'></img>
                    </Link>
                    <Link to={'/contact'} className="nav-link">Contact</Link>
                    <Link to={'/about'} className="nav-link">About</Link>
                </Nav>
          </Navbar>
          <Switch>
              <Route exact path='/' component={HomeComponent} />
              <Route path='/contact' component={ExampleComponent} />
              <Route path='/about' component={AboutComponent} />
          </Switch>
        </div>
      </Router>
    );
};

export default NavbarComponent;