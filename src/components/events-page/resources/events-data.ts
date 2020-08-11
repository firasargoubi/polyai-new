import codeML from '../../../images/codeML.jpeg';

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
        date: new Date('2020/09/05'),
        title: 'Compétition informatique CodeML',
        place: 'Auditorium',
        description:
            'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.',
        description2:
            'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.',
        image: codeML,
    },
    {
        id: 1,
        date: new Date('2020/09/15'),
        title: 'Conférence IVADO',
        place: 'Auditorium',
        description:
            'Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle',
        description2:
            'Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle, Conférence sur l\'intelligence artificielle',
        image: '',
    },
    {
        id: 2,
        date: new Date('2020/10/15'),
        title: 'Introduction à l\'intelligence artificielle',
        place: 'Auditorium',
        description:
            'Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle',
        description2:
            'Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle, Présentation sur l\'intelligence artificielle',
        image: '',
    },
    {
        id: 3,
        date: new Date('2020/10/12'),
        title: 'Recherche en IA à Polytechnique Montréal',
        place: 'Auditorium',
        description:
            'Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly',
        description2:
            'Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly',
        image: '',
    },
    {
        id: 4,
        date: new Date('2020/10/30'),
        title: 'Workshop #1',
        place: 'Auditorium',
        description:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        description2:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        image: '',
    },
    {
        id: 5,
        date: new Date('2020/10/27'),
        title: 'Journée d\'informations pour recrutement - spécialisé PolyAI',
        place: 'Auditorium',
        description:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        description2:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        image: '',
    },
    {
        id: 6,
        date: new Date('2020/12/09'),
        title: 'Workshop #1',
        place: 'Auditorium',
        description:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        description2:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        image: '',
    },
    {
        id: 7,
        date: new Date('2020/12/08'),
        title: 'Workshop #1',
        place: 'Auditorium',
        description:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        description2:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        image: '',
    },
    {
        id: 8,
        date: new Date('2020/12/05'),
        title: 'Workshop #1',
        place: 'Auditorium',
        description:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        description2:
            'Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla',
        image: '',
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
