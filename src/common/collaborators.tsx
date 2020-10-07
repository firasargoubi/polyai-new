import i18n from '../i18n';
import Member from '../interfaces/member';

const COLLABORATORS: Member[] = [
    {
        imageName: 'levistheriault.jpg',
        name: 'Lévis Thériault',
        poste: i18n.t('Collaborator.levisTheriault.position'),
        texte: i18n.t('Collaborator.levisTheriault.text'),
        linkedin: 'https://www.linkedin.com/in/l%C3%A9vis-th%C3%A9riault-7bbaab1/',
    },
];

export default COLLABORATORS;