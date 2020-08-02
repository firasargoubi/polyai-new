import React, { FunctionComponent } from 'react';
import { BrowserRouter} from 'react-router-dom';
import FooterComponent from '../footer/footer';
import NavbarComponent from '../navbar/navbar';
import './app.scss';

// import 'bootstrap/dist/css/bootstrap.min.css';

const App: FunctionComponent = () => {
  return (
      <BrowserRouter>
              <NavbarComponent/>
              <FooterComponent/>  
      </BrowserRouter>
  );
};

export default App;
