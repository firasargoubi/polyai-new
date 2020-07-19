import React, { FunctionComponent } from 'react';
import ExampleComponent from '../example-component/example-component';
import EventsPage from '../events/events-page';
import logo from './../../images/logo.svg';
import './app.scss';

const App: FunctionComponent = () => {
  return (
    <div className='app'>
      <header className='app-header'>
        <img src={logo} className='app-logo' alt='logo' />
        <p>
          Edit <code>src/components/app/app.tsx</code> and save to reload. 
        </p>
        <ExampleComponent title='yoooooooo example title right heere' function={() => {console.log('allo');}} />
        <a
          className='app-link'
          href='https://reactjs.org'
          target='_blank'
          rel='noopener noreferrer'
        >
          Learn React
        </a>
        <EventsPage/>
      </header>
    </div>
  );
};

export default App;
