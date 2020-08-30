import codeML from '../../../images/codeml.png';

export interface Event {
    id: number;
    date: Date;
    title: string;
    place: string;
    description: string;
    description2: string;
    image: string;
}

const eventsData: Event[] = [
    {
        id: 0,
        date: new Date('2020/11/21'),
        title: 'CodeML',
        place: 'TBA',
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
            un événement différent par jour en plus d’un défi kaggle créé par les membres pour vous amuser pendant la semaine! 
            Les meilleurs auront la chance de gagner des prix! Que se soit pour trouver un stage ou un emploi, en apprendre plus 
            sur l’intelligence ou apprendre ce qui se passe en recherche, nous avons quelque chose pour vous!
            `,
        description2:
            'Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle',
        image: '',
    },
    {
        id: 2,
        date: new Date('2020/10/8'),
        title: 'Comment réussir une entrevue pour le rôle de Data Scientist',
        place: 'Zoom',
        description:
            `Est-ce que vous êtes interessé à travailler dans le domaine de l'intelligence artificielle, mais vous vous interrogé sur 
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
    },
    // {
    //     id: 4,
    //     date: new Date('2020/10/30'),
    //     title: 'Workshop #1',
    //     place: 'Auditorium',
    //     description:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     description2:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     image: '',
    // },
    // {
    //     id: 5,
    //     date: new Date('2020/10/27'),
    //     title: 'Journée d\'informations pour recrutement - spécialisé PolyAI',
    //     place: 'Auditorium',
    //     description:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     description2:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     image: '',
    // },
    // {
    //     id: 6,
    //     date: new Date('2020/12/09'),
    //     title: 'Workshop #1',
    //     place: 'Auditorium',
    //     description:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     description2:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     image: '',
    // },
    // {
    //     id: 7,
    //     date: new Date('2020/12/08'),
    //     title: 'Workshop #1',
    //     place: 'Auditorium',
    //     description:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     description2:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     image: '',
    // },
    // {
    //     id: 8,
    //     date: new Date('2020/12/05'),
    //     title: 'Workshop #1',
    //     place: 'Auditorium',
    //     description:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     description2:
    //         'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
    //     image: '',
    // },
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
