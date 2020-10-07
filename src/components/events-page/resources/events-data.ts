import i18n from '../../../i18n';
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
        title: i18n.t('Event.codeml.title'),
        place: i18n.t('Event.codeml.location'),
        description: i18n.t('Event.codeml.description1'),
        description2: i18n.t('Event.codeml.description2'),
        facebook: 'https://www.facebook.com/events/3261913650585985/',
        image: codeML,
    },
    {
        id: 1,
        date: new Date('2020/09/28'),
        title: i18n.t('Event.aIWeek.title'),
        place: i18n.t('Event.aIWeek.location'),
        description: i18n.t('Event.aIWeek.description1'),
        description2: i18n.t('Event.aIWeek.description2'),
        image: '',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 4,
        date: new Date('2020/09/28'),
        title: i18n.t('Event.introKaggle.title'),
        place: i18n.t('Event.introKaggle.location'),
        description: i18n.t('Event.introKaggle.description1'),
        description2: i18n.t('Event.introKaggle.description2'),
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/6315996314023/WN_tXwGoifZTAO1GQ7wRpfhHg',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 5,
        date: new Date('2020/09/29'),
        title: i18n.t('Event.introNeuralNetwork.title'),
        place: i18n.t('Event.introNeuralNetwork.location'),
        description: i18n.t('Event.introNeuralNetwork.description1'),
        description2: i18n.t('Event.introNeuralNetwork.description2'),
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/3115996319880/WN_TSm1vnQuQ5iRaxexmgLLmw',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 6,
        date: new Date('2020/09/30'),
        title: i18n.t('Event.internshipFair.title'),
        place: i18n.t('Event.internshipFair.location'),
        description: i18n.t('Event.internshipFair.description1'),
        description2: i18n.t('Event.internshipFair.description2'),
        image: '',
        lien: 'https://ivado.ca/evenement/foire-aux-stages-et-emplois-ivado-en-intelligence-numerique/',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 7,
        date: new Date('2020/10/1'),
        title: i18n.t('Event.ivadoConference.title'),
        place: i18n.t('Event.ivadoConference.location'),
        description: i18n.t('Event.ivadoConference.description1'),
        description2: i18n.t('Event.ivadoConference.description2'),
        image: '',
        lien: 'https://www.eventbrite.ca/e/billets-octobre-numerique-ivado-digital-october-ivado-110803975674',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 8,
        date: new Date('2020/10/1'),
        title: i18n.t('Event.ivadoNetworking.title'),
        place: i18n.t('Event.ivadoNetworking.location'),
        description: i18n.t('Event.ivadoNetworking.description1'),
        description2: i18n.t('Event.ivadoNetworking.description2'),
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/2515996343195/WN_qEd14UuATvyqg5zrPzPI9g',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 9,
        date: new Date('2020/10/2'),
        title: i18n.t('Event.researchDay.title'),
        place: i18n.t('Event.researchDay.location'),
        description: i18n.t('Event.researchDay.description1'),
        description2: i18n.t('Event.researchDay.description2'),
        image: '',
        lien: 'https://us02web.zoom.us/webinar/register/4215996347259/WN_3BAgt_15SzqPGO11p4E_Cw',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
    },
    {
        id: 2,
        date: new Date('2020/10/8'),
        title: i18n.t('Event.dataScienceInterview.title'),
        place: i18n.t('Event.dataScienceInterview.location'),
        description: i18n.t('Event.dataScienceInterview.description1'),
        description2: i18n.t('Event.dataScienceInterview.description2'),
        image: '',
    },
    {
        id: 3,
        date: new Date('2020/09/03'),
        title: i18n.t('Event.dataScienceInterview.title'),
        place: i18n.t('Event.dataScienceInterview.location'),
        description: i18n.t('Event.dataScienceInterview.description1'),
        description2: i18n.t('Event.dataScienceInterview.description2'),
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
        month: i18n.t('Month.september'),
        events: (): Event[] => {
            const septemberEvents = generator(eventsData, SEPTEMBER);
            return septemberEvents();
        },
    },

    {
        month: i18n.t('Month.october'),
        events: (): Event[] => {
            const octoberEvents = generator(eventsData, OCTOBER);
            return octoberEvents();
        },
    },

    {
        month: i18n.t('Month.november'),
        events: (): Event[] => {
            const novemberEvents = generator(eventsData, NOVEMBER);
            return novemberEvents();
        },
    },

    {
        month: i18n.t('Month.december'),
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
