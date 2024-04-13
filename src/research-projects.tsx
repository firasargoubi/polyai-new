import i18n from '../i18n';
import METIS from '../images/project_metis.png';
import POLYCORTEX from '../images/project_polycortex.jpeg';
import Project from '../interfaces/project';
import PolyTri from '../images/Project_PolyTri.jpg';

const RESEARCH_PROJECTS: Project[] = [
    {
        titleI18nKey: 'ResearchProject.exoskeleton.title',
        descriptionI18nKey: 'ResearchProject.exoskeleton.description',
        image: METIS,
        members: [
            'Youcef Anis Dilmi', 'Michelle Sepkap', 'Sanmar Simon', 'Jeremy Thai',
        ],
        mentors: [
            'André Diler', 'Fabrice Simo Defo',
        ],
    },
    {
        titleI18nKey: 'ResearchProject.sleepCycle.title',
        descriptionI18nKey: 'ResearchProject.sleepCycle.description',
        image: POLYCORTEX,
        members: [
            'Ali Ameziane Hassani', 'Manuel Pellerin', 'Michelle Sepkap',
        ],
        mentors: [
            'Fabrice Charbonneau',
        ],
    },
    {
        titleI18nKey: 'ResearchProject.PolyTri.title',
        descriptionI18nKey: 'ResearchProject.PolyTri.description',
        image: PolyTri,
        members: [
            'Gaétan Butault', 'Paul Clas', 'Sidney Gharib',
        ],
        mentors: [
            'Paul Clas',
        ],
    }
];

export default RESEARCH_PROJECTS;
