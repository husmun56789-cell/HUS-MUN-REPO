export type ScheduleItem = { time: string; event: string; isBreak?: boolean };

export type ScheduleDay = { day: string; date: string; dress: string; items: ScheduleItem[] };

// Conference itinerary, as provided by the HUSMUN Secretariat.
export const schedule: ScheduleDay[] = [
  {
    day: 'Day 1',
    date: '18th December',
    dress: 'Cultural Attire',
    items: [
      { time: '8:00 – 8:30 AM', event: 'Registration and Seating of Delegates' },
      { time: '8:30 – 9:15 AM', event: 'Opening Ceremony' },
      { time: '9:15 – 9:35 AM', event: 'Quick Refreshment Break', isBreak: true },
      { time: '9:35 AM – 1:40 PM', event: 'Committee Session I' },
      { time: '1:40 – 2:10 PM', event: 'Lunch Break', isBreak: true },
      { time: '2:10 – 3:45 PM', event: 'Committee Session II' },
      { time: '3:45 – 4:00 PM', event: 'Wrap-up and Announcements' },
    ],
  },
  {
    day: 'Day 2',
    date: '19th December',
    dress: 'Western Business Attire',
    items: [
      { time: '8:00 – 8:15 AM', event: 'Delegates Assemble and Announcements' },
      { time: '8:15 – 9:45 AM', event: 'Committee Session III' },
      { time: '9:45 – 10:00 AM', event: 'Refreshment Break', isBreak: true },
      { time: '10:00 – 11:30 AM', event: 'Committee Session IV' },
      { time: '11:30 AM – 1:00 PM', event: 'Committee Session V' },
      { time: '1:00 – 1:45 PM', event: 'Lunch Break', isBreak: true },
      { time: '1:45 – 2:00 PM', event: 'Transition and Seating' },
      { time: '2:00 – 3:00 PM', event: 'Closing Ceremony and Awards Distribution' },
    ],
  },
];
