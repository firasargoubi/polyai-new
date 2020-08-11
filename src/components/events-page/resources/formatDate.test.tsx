
// This test doesn't pass. The function returns the correct string when used in events-calendar.tsx line(60) but not in the test.

import { formatDate } from './events-data';

describe('formatDate', () => {
    test('date is in french string format', () => {
        const date: Date = new Date('2020/08/11');
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        };

        expect(formatDate(date)).toBe('Mardi 11 août 2020');
        
    });
});