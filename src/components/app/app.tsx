import React, { FunctionComponent } from 'react';
import NavbarComponent from '../navbar/navbar';
import FooterComponent from '../footer/footer';
import './app.scss';
import { BrowserRouter} from 'react-router-dom';

//import 'bootstrap/dist/css/bootstrap.min.css';

const App: FunctionComponent = () => {
  return (
      <BrowserRouter>
              <NavbarComponent></NavbarComponent>
              <FooterComponent></FooterComponent>  
      </BrowserRouter>
  );
};

export default App;
