import DATACENTER from '../images/server.jpeg';
import Project from '../interfaces/project';

import i18n from '../i18n';

const DEV_PROJECTS: Project[] = [
    {
        title: i18n.t('DevProject.dataCenter.title'),
        description: i18n.t('DevProject.dataCenter.description'),
        image: DATACENTER,
    },
];

export default DEV_PROJECTS;