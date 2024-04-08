import i18n from '../../../i18n';
import codeML from '../../../images/codeml.png';

export interface Event {
    id: number;
    date: Date;
    titleI18nKey: string;
    placeI18nKey: string;
    descriptionI18nKey: string;
    description2I18nKey: string;
    image: string;
    lien?: string;
    facebook?: string;
}

const eventsData: Event[] = [
    {
        id: 0,
        date: new Date('2024/06/08'),
        titleI18nKey: 'Event.codeml.title',
        placeI18nKey: 'Event.codeml.location',
        descriptionI18nKey: 'Event.codeml.description1',
        description2I18nKey: 'Event.codeml.description2',
        lien: 'https://codeml.ca/',
        image: codeML,
    },
    {
        id: 1,
        date: new Date('2020/09/28'),
        titleI18nKey: 'Event.aIWeek.titleI18nKey',
        placeI18nKey: 'Event.aIWeek.location',
        descriptionI18nKey: 'Event.aIWeek.description1',
        description2I18nKey: 'Event.aIWeek.description2I18nKey',
        image: '',
        facebook: 'https://www.facebook.com/events/3261913650585985/',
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
        month: 'Month.september',
        events: (): Event[] => {
            const septemberEvents = generator(eventsData, SEPTEMBER);
            return septemberEvents();
        },
    },

    {
        month: 'Month.october',
        events: (): Event[] => {
            const octoberEvents = generator(eventsData, OCTOBER);
            return octoberEvents();
        },
    },

    {
        month: 'Month.november',
        events: (): Event[] => {
            const novemberEvents = generator(eventsData, NOVEMBER);
            return novemberEvents();
        },
    },

    {
        month: 'Month.december',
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
