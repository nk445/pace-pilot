import { UserInput } from "@/types/schedule";
import {
    calculateWeeklyMileage,
    getWeeks,
    distributeDailyRuns,
    getDays,
    generateSchedule
} from '../server/generator';

describe('calculateWeeklyMileage', () => {
    test('returns array with appropriate mileage progression from user inputs',
        () => {
            const base = 10;
            const target = 20;
            const numWeeks = 12;
            const numWeeklySessions = 4;

            const perWeekMileage = calculateWeeklyMileage(base,
                target, numWeeks, numWeeklySessions);

            expect(perWeekMileage).toEqual([
                10, 10, 10, 10, 14,
                14, 14, 14, 18, 18,
                18, 18
            ]); 
        }
    );
});

describe('getWeeks', () => {
    test('returns array with Week objects from weekly progression',
        () => {
            const base = 30;
            const target = 30;
            const numWeeks = 1;
            const numWeeklySessions = 6;

            const weeks = getWeeks(base,
                target, numWeeks, numWeeklySessions);
            
            expect(weeks).toEqual([
                { weekNumber: 1, weeklyMileage: 30, days: [
                    { dayOfWeek: 'Monday', runList: [], totalDistance: 3 },
                    { dayOfWeek: 'Tuesday', runList: [], totalDistance: 6 },
                    { dayOfWeek: 'Wednesday', runList: [], totalDistance: 3 },
                    { dayOfWeek: 'Thursday', runList: [], totalDistance: 6 },
                    { dayOfWeek: 'Friday', runList: [], totalDistance: 4 },
                    { dayOfWeek: 'Saturday', runList: [], totalDistance: 8 },
                    { dayOfWeek: 'Sunday', runList: [], totalDistance: 0 }
                ] },
            ]); 
        }
    );
});

describe('distributeDailyRuns', () => {
    test('returns array with correctly placed runs with appropriate distances',
        () => {

            // test with 3 days
            let mileage = 15;
            let sessions = 3;
            let weekOfRuns = distributeDailyRuns(mileage, sessions);
            expect(weekOfRuns).toEqual([4, 0, 5, 0, 0, 6, 0]);

            // test with 6 days, more mileage
            mileage = 41;
            sessions = 6;
            weekOfRuns = distributeDailyRuns(mileage, sessions);
            expect(weekOfRuns).toEqual([5, 8, 5, 8, 5, 10, 0]);
        }
    );
});

describe('getDays', () => {
    test('returns array with Day objects from daily mileage targets',
        () => {
            // test with 3 days
            let mileage = 15;
            let sessions = 3;
            let days = getDays(mileage, sessions);
            expect(days).toEqual([
                { dayOfWeek: 'Monday', runList: [], totalDistance: 4 },
                { dayOfWeek: 'Tuesday', runList: [], totalDistance: 0 },
                { dayOfWeek: 'Wednesday', runList: [], totalDistance: 5 },
                { dayOfWeek: 'Thursday', runList: [], totalDistance: 0 },
                { dayOfWeek: 'Friday', runList: [], totalDistance: 0 },
                { dayOfWeek: 'Saturday', runList: [], totalDistance: 6 },
                { dayOfWeek: 'Sunday', runList: [], totalDistance: 0 }
            ]);
        }
    );
});

describe('generateSchedule', () => {
    test('returns schedule with weeks, days, runs nested',
        () => {
            const userInput: UserInput = {
                baseMileage: 18,
                weeks: 2,
                sessions: 4,
                raceUnit: 'mi'
            };

            const schedule = generateSchedule(userInput);

            // console.log(schedule);
            expect(schedule.weeks).toEqual([
                { weekNumber: 1, weeklyMileage: 18, days: [
                    { dayOfWeek: 'Monday', runList: [], totalDistance: 5 },
                    { dayOfWeek: 'Tuesday', runList: [], totalDistance: 4 },
                    { dayOfWeek: 'Wednesday', runList: [], totalDistance: 0 },
                    { dayOfWeek: 'Thursday', runList: [], totalDistance: 0 },
                    { dayOfWeek: 'Friday', runList: [], totalDistance: 4 },
                    { dayOfWeek: 'Saturday', runList: [], totalDistance: 5 },
                    { dayOfWeek: 'Sunday', runList: [], totalDistance: 0 }
                ] },
                { weekNumber: 2, weeklyMileage: 18, days: [
                    { dayOfWeek: 'Monday', runList: [], totalDistance: 5 },
                    { dayOfWeek: 'Tuesday', runList: [], totalDistance: 4 },
                    { dayOfWeek: 'Wednesday', runList: [], totalDistance: 0 },
                    { dayOfWeek: 'Thursday', runList: [], totalDistance: 0 },
                    { dayOfWeek: 'Friday', runList: [], totalDistance: 4 },
                    { dayOfWeek: 'Saturday', runList: [], totalDistance: 5 },
                    { dayOfWeek: 'Sunday', runList: [], totalDistance: 0 }
                ] },
            ]); 
        }
    );
});