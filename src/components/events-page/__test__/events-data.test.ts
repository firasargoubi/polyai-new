import {
    dateHasPassed,
    dateSort,
    Event,
    formatDate,
    generator,
    isToday
} from '../resources/events-data';

describe('dateSort', () => {
    test('Difference in ms between two dates is one day, param1 < param2', () => {
        const ONE_DAY_MS = 86400000;
        const event1: Event = {
            id: 0,
            date: new Date('2020/12/09'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        };
        const event2: Event = {
            id: 0,
            date: new Date('2020/12/10'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        };

        expect(dateSort(event1, event2)).toBe(-ONE_DAY_MS);
    });
});

describe('dateHasPassed', () => {
    test('The date is today', () => {
        const date: Date = new Date();
        expect(dateHasPassed(date)).toBeFalsy();
    });
    test('The date has not passed yet', () => {
        const date: Date = new Date();
        date.setDate(date.getDate() + 1);
        expect(dateHasPassed(date)).toBeFalsy();
    });
    test('The date has passed', () => {
        const date: Date = new Date();
        date.setDate(date.getDate() - 1);
        expect(dateHasPassed(date)).toBeTruthy();
    });
});

describe('isToday', () => {
    test('Today is today', () => {
        const today = new Date();
        expect(isToday(today)).toBe(true);
    });
});

// This function is used for testing the generator function
const isSorted = (array: Event[], length: number): boolean => {
    // Array has one or no element or the
    // rest are already checked and approved.
    if (length === 1 || length === 0) return true;

    // Unsorted pair found (Equal values allowed)
    if (array[length - 1].date.getDate() < array[length - 2].date.getDate())
        return false;

    // Last pair was sorted
    // Keep on checking
    return isSorted(array, length - 1);
};

describe('isSorted', () => {
    test('The array is not sorted', () => {
        const unsortedData: Event[] = [
            {
                id: 0,
                date: new Date('2020/09/05'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 1,
                date: new Date('2020/09/10'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 2,
                date: new Date('2020/09/15'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 3,
                date: new Date('2020/09/10'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 4,
                date: new Date('2020/09/5'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
        ];
        expect(isSorted(unsortedData, unsortedData.length)).toBeFalsy();
    });
    test('The array is sorted', () => {
        const sortedData: Event[] = [
            {
                id: 0,
                date: new Date('2020/09/05'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 1,
                date: new Date('2020/09/10'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 2,
                date: new Date('2020/09/15'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 3,
                date: new Date('2020/09/20'),
                titleI18nKey: '',
                placeI18nKey: '',
                descriptionI18nKey: '',
                description2I18nKey: '',
                image: '',
            },
            {
                id: 4,
                date: new Date('2020/09/25'),
                titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
                image: '',
            },
        ];
        expect(isSorted(sortedData, sortedData.length)).toBeTruthy();
    });
});

describe('generator', () => {
    const mixedData: Event[] = [
        {
            id: 0,
            date: new Date('2020/09/05'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        },
        {
            id: 1,
            date: new Date('2020/10/10'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        },
        {
            id: 2,
            date: new Date('2020/10/05'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        },
        {
            id: 3,
            date: new Date('2020/09/10'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        },
        {
            id: 4,
            date: new Date('2020/12/10'),
            titleI18nKey: '',
            placeI18nKey: '',
            descriptionI18nKey: '',
            description2I18nKey: '',
            image: '',
        },
    ];

    const septemberEvents: () => Event[] = generator(mixedData, 8);

    septemberEvents().forEach((element) => {
        test('The event is in september', () => {
            expect(element.date.getMonth()).toBe(8);
        });
    });

    const octoberEvents: () => Event[] = generator(mixedData, 9);
    const octoberEvenstLength: number = octoberEvents().length;

    test('The returned array is sorted', () => {
        expect(isSorted(octoberEvents(), octoberEvenstLength)).toBeTruthy();
    });
});