import React, { FunctionComponent } from 'react';
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import Presentation from '../presentation/presentation';
import DownPage from '../downPage/downPage';
import Mission from '../mission/mission';
import Team from '../team/team';
import Collaborators from '../collaborators/collaborators';
import Faq from '../faq/faq';
import './app.scss';

library.add(fab);

const App: FunctionComponent = () => {
  return (
    <div data-testid='app-test' className='app'>
    <Presentation/>
     <br/>
    <Mission/>
    <br/>
    <Team/>
    <br/>
    <Collaborators/>
    <br/>
    <Faq />
    <br/>
    <DownPage/>
    </div>
  );
};

export default App;
