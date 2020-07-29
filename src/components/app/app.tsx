import React, { FunctionComponent } from 'react';
import NavbarComponent from '../navbar/navbar';
import './app.scss';
//import 'bootstrap/dist/css/bootstrap.min.css';

const App: FunctionComponent = () => {
  return (
    <div className='app'>
      <header className='app-header'>
          <NavbarComponent></NavbarComponent>
      </header>
    </div>
  );
};

export default App;
