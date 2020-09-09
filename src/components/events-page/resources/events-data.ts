import codeML from '../../../images/codeml.png';

export interface Event {
    id: number;
    date: Date;
    title: string;
    place: string;
    description: string;
    description2: string;
    image: string;
    lien?: string;
    facebook?: string;
}

const eventsData: Event[] = [
    {
        id: 0,
        date: new Date('2020/11/21'),
        title: 'CodeML',
        place: 'En ligne',
        description:
            `CodeML est un hackathon unique en son genre. Étendu sur
            48 heures, il consiste en une série de défis sur l’apprentissage machine de difficulté croissante. Cet
            événement est l’occasion parfaite pour les participants de se familiariser avec
            différents aspects des méthodes d’apprentissage machine!`,
        description2:
            `Pour les nouveaux du domaine, cette compétition vous permettra d'en apprendre beaucoup! Pour les vétérans,
            nous vous avons aussi concocté des défis costaud pour vous amuser! Plusieurs prix à gagner!
            `,
        image: codeML,
    },
    {
        id: 1,
        date: new Date('2020/09/28'),
        title: 'Semaine de l\'IA',
        place: 'Zoom',
        description:
            `La semaine de l’IA est un nouvel événement ayant l’objectif de promouvoir 
            le domaine de l’intelligence artificielle au sein du campus de l’Université de Montréal! Nous vous réservons 
            un événement différent par jour en plus d’un défi kaggle créé par les membres pour vous amuser pendant la semaine et créer votre propre modèle! 
            Les meilleurs auront la chance de gagner des prix! Que se soit pour trouver un stage ou un emploi, en apprendre plus 
            sur l’intelligence ou apprendre ce qui se passe en recherche, nous avons quelque chose pour vous!
            `,
        description2:
            'Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle',
        image: '',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 4,
        date: new Date('2020/09/28'),
        title: 'Tutoriel Kaggle - Défi de machine learning sur Titatic',
        place: 'Zoom',
        description:
            `Voulez-vous apprendre comment utiliser la plateforme Kaggle pour effectuer une compétition en vue de notre défi Kaggle de la semaine? Nous vous avons préparé
            ce tutoriel guidé de machine learning pour vous accompagner à comprendre le fonctionnement de la plateforme tout en résolvant un défi de machine learning
            concernant le Titanic!
            `,
        description2:
            'Tutoriel sur comment utiliser Kaggle sur un défi de machine learning concernant le film Titanic.',
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/6315996314023/WN_tXwGoifZTAO1GQ7wRpfhHg',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 5,
        date: new Date('2020/09/29'),
        title: 'Introduction aux réseaux de neurones',
        place: 'Zoom',
        description:
            `Aviez-vous toujours voulu savoir qu’est-ce qu’un réseau neuronal et comment cela fonctionne? Inquiétez-vous pas, ce webinar, présenté par Mounir Boukadoum, 
            professeur en intelligence artificielle et directeur du RESMIQ, expliquera de manière intuitive quelle est le mécanisme derrière! 
            `,
        description2:
            'Présentation sur le fonctionnement des réseaux neuronaux.',
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/3115996319880/WN_TSm1vnQuQ5iRaxexmgLLmw',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 6,
        date: new Date('2020/09/30'),
        title: ' Foire aux stages et emplois IVADO en intelligence numérique',
        place: 'Virtuellement',
        description:
            `Êtes-vous à la recherche d’un stage dans le domaine de la science des données ou d’un emploi, cet événement est fait pour vous! Venez réseauter avec plus de 20 compagnies
            `,
        description2:
            'Foire aux stages IVADO',
        image: '',
        lien: 'https://ivado.ca/evenement/foire-aux-stages-et-emplois-ivado-en-intelligence-numerique/',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 7,
        date: new Date('2020/10/1'),
        title: 'Grande conférence d\'ouverture de Octobre Numérique IVADO',
        place: 'Zoom',
        description:
            `La semaine de l’IA est fier de vous présenter cette conférence, dont l’un des conférenciers sera Yoshua Bengio, qui marquera aussi le début d’Octobre Numérique! 
            Ceci s’agit d’une belle initiative d’Ivado où, chaque jeudi, il y aura une présentation sur des projets étudiants de la communauté Ivado. 
            `,
        description2:
            'Foire aux stages IVADO',
        image: '',
        lien: 'https://www.eventbrite.ca/e/billets-octobre-numerique-ivado-digital-october-ivado-110803975674',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 8,
        date: new Date('2020/10/1'),
        title: 'Événement de réseautage - Grande conférence d\'ouverture de Octobre Numérique IVADO',
        place: 'Zoom',
        description:
            `Après la conférence, nous invitons les participants à un événement de réseautage sous le format de "speed dating". 
            `,
        description2:
            'Foire aux stages IVADO',
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/2515996343195/WN_qEd14UuATvyqg5zrPzPI9g',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 9,
        date: new Date('2020/10/2'),
        title: 'Journée des chercheurs - Découvre ce qui se passe en recherche!',
        place: 'Zoom',
        description:
            `Êtes-vous curieux de savoir ce qui se passe en recherche dans le domaine de l’intelligence artificielle et, aussi, ce qui se passe à Polytechnique?
            Nous vous avons cherché 6 chercheurs provenant de plusieurs universités pour vous exposer ce qui se passe en ce moment! Il y aura présentation de projets
            dans le domaine de la vision par ordinateur jusqu'au traitement du langage naturel!
            `,
        description2:
            'Foire aux stages IVADO',
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/4215996347259/WN_3BAgt_15SzqPGO11p4E_Cw',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 2,
        date: new Date('2020/10/8'),
        title: 'Comment réussir une entrevue pour le rôle de Data Scientist',
        place: 'Zoom',
        description:
            `Est-ce que vous êtes interessé à travailler dans le domaine de l'intelligence artificielle, mais vous vous interrogez sur 
            le format de l'entrevue? Sinon, est-ce que vous êtes en période de recherche d'emploi et vous êtes inquiets par rapport
            à ce que peut ressembler votre entrevue? N'allez-pas plus loin! Vin Vashishta, une des meilleurs voix sur LinkedIn
            dans le domaine de l'IA, travaillant dans le domaine depuis plus de 9 ans et donnant des entrevues régulièrement, 
            offrira des conseils pour bien vous préparer et offrira une pratique d'entrevue en live!`,        
        description2:
            'Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle',
        image: '',
    },
    {
        id: 3,
        date: new Date('2020/09/03'),
        title: 'Séance de recrutement',
        place: 'Zoom',
        description:
            `Venez nous rencontrer et en apprendre plus sur notre organisation! Si vous êtes interessé à vous impliquer, cette séance vous permettra
            de connaître tous les volets et de savoir comment tu peux t'impliquer! On recherche des personnes de tous les génies!`,
        description2:
            'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.',
        image: '',
        lien: 'https://www.facebook.com/events/3566711263359664/',
    },
];

export const dateSort = (a: Event, b: Event): number => {
    return a.date.getTime() - b.date.getTime();
};

const ONE_DAY_MS = 86400000;

export const dateHasPassed = (date: Date): boolean => {
    const currentDate: Date = new Date();
    if (date.getTime() > currentDate.getTime() - ONE_DAY_MS) {
        return false;
    } else {
        return true;
    }
};

export const isToday = (date: Date): boolean => {
    const today: Date = new Date();
    return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
    );
};

export const generator = (events: Event[], month: number): (() => Event[]) => {
    return (): Event[] => {
        const eventsByMonth: Event[] = events.filter((event) => {
            return (
                event.date.getMonth() === month && !dateHasPassed(event.date)
            );
        });
        eventsByMonth.sort(dateSort);
        return eventsByMonth;
    };
};

const SEPTEMBER = 8;
const OCTOBER = 9;
const NOVEMBER = 10;
const DECEMBER = 11;

export interface MonthBlock {
    month: string;
    events: () => Event[];
}

export const autumnEvents = [
    {
        month: 'Septembre',
        events: (): Event[] => {
            const septemberEvents = generator(eventsData, SEPTEMBER);
            return septemberEvents();
        },
    },

    {
        month: 'Octobre',
        events: (): Event[] => {
            const octoberEvents = generator(eventsData, OCTOBER);
            return octoberEvents();
        },
    },

    {
        month: 'Novembre',
        events: (): Event[] => {
            const novemberEvents = generator(eventsData, NOVEMBER);
            return novemberEvents();
        },
    },

    {
        month: 'Décembre',
        events: (): Event[] => {
            const decemberEvents = generator(eventsData, DECEMBER);
            return decemberEvents();
        },
    },
];

export const formatDate = (date: Date): string => {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    return new Intl.DateTimeFormat('fr', options).format(date);
};

export default eventsData;
