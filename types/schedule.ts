export type UserInput = {
  baseMileage?: number;
  targetMileage?: number;
  weeks: number;
  raceDistanceInMeters?: number;
  raceUnit: 'mi' | 'km';
  raceTimeInSeconds?: number;
  sessions: number;
};

export type ResolvedUserInput = UserInput & {
  baseMileage: number;
  targetMileage: number;
};

export type Run = {
    runId: string;
    distance: number;
    unit: 'mi' | 'km';
    type: 'easy' | 'threshold' | 'interval' | 'repetition' | 'long';
}

// Day: Day of the week name/index, list of Run objects, total daily distance.
export type Day = {
    dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
    runList: Run[];
    totalDistance: number;
}

// Week: Week number, total target mileage, list of Day objects.
export type Week = {
    weekNumber: number;
    weeklyMileage: number;
    days: Day[];
}

// Schedule: Unique ID, creation date, user inputs used, list of Week objects.
export type Schedule = {
    scheduleId: string;
    creationDate: Date;
    weeks: Week[];
}