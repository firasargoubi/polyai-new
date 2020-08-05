import { dateCondition, dateSort } from './events-data';

  describe('dateSort', () => {
    test('difference in ms between two dates, param1 < param2', () => {
        const event1 = {
            id: 0,
            date: new Date('2020/12/09'),
            title: '',
            place: '',
            description: '',
            description2: '',
            image: '',
          };
        const event2 = {
            id: 0,
            date: new Date('2020/12/10'),
            title: '',
            place: '',
            description: '',
            description2: '',
            image: '',
          };

      expect(dateSort(event1, event2)).toBe(-86400000);
    });
    test('difference in ms between two dates, param2 < param1', () => {
        const event1 = {
            id: 0,
            date: new Date('2020/12/09'),
            title: '',
            place: '',
            description: '',
            description2: '',
            image: '',
          };
        const event2 = {
            id: 0,
            date: new Date('2020/12/10'),
            title: '',
            place: '',
            description: '',
            description2: '',
            image: '',
          };

      expect(dateSort(event2, event1)).toBe(86400000);
    });
  });

  describe('dateCondition', () => {
    test('The date is not in the current month', () => {
      const date = new Date(); 
      expect(dateCondition(date)).toBe(true);
    });
    test('The date has not passed yet but is in the same month', () => {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      expect(dateCondition(date)).toBe(true);
    });
    test('The date is in the same month and has passed', () => {
        const date = new Date();
        date.setDate(date.getDate() - 1);
        expect(dateCondition(date)).toBe(false);
      });
  });