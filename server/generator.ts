import {
    UserInput,
    ResolvedUserInput,
    Schedule,
    Week,
    Day,
    Run
} from "@/types/schedule";

// map # sessions to the days sessions will occur on
const SESSIONS_TO_ACTIVE_DAYS: Record<number, number[]> = {
    1: [0],                     // Mon
    2: [0, 4],                  // Mon, Fri
    3: [0, 2, 5],               // Mon, Wed, Sat
    4: [0, 1, 4, 5],            // Mon, Tue, Fri, Sat
    5: [0, 1, 2, 4, 5],         // Mon, Tue, Wed, Fri, Sat
    6: [0, 1, 2, 3, 4, 5],      // Mon - Sat
    7: [0, 1, 2, 3, 4, 5, 6]    // every day
}

// Accepts UserInputs and returns Schedule
export function generateSchedule(input: UserInput): Schedule {
    // validate user base and target mileage inputs
    const resolvedInput = resolveInputDefaults(input);

    const weeks = getWeeks(resolvedInput.baseMileage,
        resolvedInput.targetMileage,
        resolvedInput.weeks,
        resolvedInput.sessions
    );

    const schedule: Schedule = {
        scheduleId: crypto.randomUUID(),
        creationDate: new Date(),
        weeks
    };

    return schedule;
}

function resolveInputDefaults(input: UserInput): ResolvedUserInput {
    let base = input.baseMileage;
    let target = input.targetMileage;
    // check if user input base mileage, default to 5
    if (base === undefined) {
        base = 5;
    }

    // check if user input target mileage
    // default to 5 mile increase every 3 weeks up to 10 weeks
    if (target === undefined) {
        // number of weeks dedicated to base build
        const baseBuildWeeks = (Math.min(input.weeks, 10));

        // increase mileage every 4th week
        const numofIncreases = Math.floor( baseBuildWeeks / 4);

        // increase mileage by # sessions per week
        target = base + (input.sessions * numofIncreases);
    }

    const resolvedInput: ResolvedUserInput = {
        baseMileage: base,
        targetMileage: target,
        weeks: input.weeks,
        raceDistanceInMeters: input.raceDistanceInMeters,
        raceUnit: input.raceUnit,
        raceTimeInSeconds: input.raceTimeInSeconds,
        sessions: input.sessions
    };

    return resolvedInput;
}

export function getWeeks(base: number,
    target: number,
    numOfWeeks: number,
    weeklySessions: number): Week[]
{
    // calculate progression of mileage across weeks
    const perWeekMileage = calculateWeeklyMileage(base,
        target, numOfWeeks, weeklySessions);

    // Generate week objects from weekly mileage
    const weeks = perWeekMileage.map((mileage, i) => {
        const days = getDays(mileage, weeklySessions);

        const week: Week = {
            weekNumber: i + 1,
            weeklyMileage: mileage,
            days
        }
        return week;
    });

    return weeks;
}

export function calculateWeeklyMileage(base: number,
    target: number,
    numOfWeeks: number,
    weeklySessions: number): number[]
{
    const weeklyMileage: number[] = new Array(numOfWeeks).fill(0);
    
    // create weeks with mileage applied
    for (let i = 0; i < numOfWeeks; ++i) {
        // mileage increase every 4th week until target mileage
        const mileageIncrease = Math.floor(i / 4) * weeklySessions;

        // increase by # weekly sessions
        const currMileage = Math.min(
            Number(base) + (mileageIncrease),
            target
        );
        weeklyMileage[i] = currMileage;
    }

    return weeklyMileage;
}

export function getDays(mileage: number, sessions: number): Day[] {
    const daysOfWeek = ['Monday', 'Tuesday',
        'Wednesday', 'Thursday', 'Friday',
        'Saturday', 'Sunday'] as const;

    // calculate mileage per day
    const perDayMileage = distributeDailyRuns(mileage, sessions);

    // generate Day objects based on mileage
    const days = perDayMileage.map((currMileage, i) => {
        const run = createRun(currMileage);
        const day: Day = {
            dayOfWeek: daysOfWeek[i],
            runList: [run],
            totalDistance: currMileage
        };
        return day;
    });

    return days;
}

export function distributeDailyRuns(mileage: number, sessions: number): number[]
{
    // get map of session ct to active running days
    const daysActive = SESSIONS_TO_ACTIVE_DAYS[sessions];

    // Mon - Sun
    const dailyMileage = [0, 0, 0, 0, 0, 0, 0];

    if (sessions === 1) {
        dailyMileage[daysActive[0]] = mileage;
    }

    // divide mileage evenly for 1 or 2 days
    else if (sessions === 2) {
        dailyMileage[daysActive[1]] = Math.round(mileage / 2);
        dailyMileage[daysActive[0]] = mileage - dailyMileage[daysActive[1]];
    }
    // Long run is 40% if 3 days
    else if (sessions === 3) {
        dailyMileage[daysActive[1]] = Math.round(.3 * mileage);
        dailyMileage[daysActive[2]] = Math.round(.4 * mileage);
        dailyMileage[daysActive[0]] = mileage - (
            dailyMileage[daysActive[1]] +
            dailyMileage[daysActive[2]]
        );
    }
    
    else {
        // distribute mileage across quality sessions first
        let remaining = mileage;
        let easyDays = sessions;
        daysActive.forEach((dayIndex: number) => {
            // long run = ~25% if 4+ days
            if (dayIndex === 5) {
                dailyMileage[dayIndex] = Math.round(.25 * mileage);
                remaining -= dailyMileage[dayIndex];
                --easyDays;
            }

            // quality sessions = 20%
            else if (dayIndex === 1 || dayIndex === 3) {
                dailyMileage[dayIndex] = Math.round(.2 * mileage);
                remaining -= dailyMileage[dayIndex];
                --easyDays;
            }
        });

        // then distribute remaining mileage among easy sessions
        const easyMileage = Math.round((remaining / easyDays));
        let alotted = 0;
        daysActive.forEach((dayIndex: number) => {
            if (dayIndex != 1 &&
                dayIndex != 3 &&
                dayIndex != 5) {
                    // alot leftover mileage to last active day
                    if (alotted === easyDays - 1) {
                        dailyMileage[dayIndex] = remaining;
                    }
                    else {
                        dailyMileage[dayIndex] = easyMileage;
                    }
                    
                    remaining -= dailyMileage[dayIndex];
                    ++alotted;
            }
        });
    }

    return dailyMileage;
}

function createRun(distance: number): Run
{
    const run: Run = {
        runId: crypto.randomUUID(),
        distance,
        unit: 'mi',
        type: 'easy'
    };

    return run;
}